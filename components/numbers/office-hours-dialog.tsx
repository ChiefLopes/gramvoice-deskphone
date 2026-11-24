"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  X,
  Clock,
  Calendar,
  Upload,
  Loader2,
  AlertCircle,
  Trash2,
  Plus,
} from "lucide-react";
import { api } from "@/lib/api";
import type { OfficeHours, Holiday } from "@/lib/types";

const DAYS = [
  { key: "monday", label: "Monday" },
  { key: "tuesday", label: "Tuesday" },
  { key: "wednesday", label: "Wednesday" },
  { key: "thursday", label: "Thursday" },
  { key: "friday", label: "Friday" },
  { key: "saturday", label: "Saturday" },
  { key: "sunday", label: "Sunday" },
] as const;

const TIMEZONES = [
  "Africa/Lagos",
  "Africa/Accra",
  "Africa/Nairobi",
  "Africa/Johannesburg",
  "UTC",
];

export default function OfficeHoursDialog({
  phoneId,
  onClose,
}: {
  phoneId: string;
  onClose: () => void;
}) {
  const qc = useQueryClient();
  const closeRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  console.log("OfficeHoursDialog phoneId:", phoneId);

  if (!phoneId || phoneId === "undefined") {
    return (
      <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4">
        <div className="rounded-lg bg-surface-raised p-6 text-center">
          <p className="text-red-500">Error: Invalid phone ID</p>
          <button onClick={onClose} className="mt-4 rounded bg-accent px-4 py-2 text-white">
            Close
          </button>
        </div>
      </div>
    );
  }

  const [config, setConfig] = useState<Partial<OfficeHours>>({
    timezone: "Africa/Lagos",
    enabled: false,
  });
  const [newHoliday, setNewHoliday] = useState({ date: "", description: "" });

  // Fetch current config
  const officeHours = useQuery({
    queryKey: ["office-hours", phoneId],
    queryFn: () =>
      api.get<OfficeHours>(`/api/phones/${phoneId}/office-hours`).catch(() => null),
  });

  // Fetch holidays
  const holidays = useQuery({
    queryKey: ["holidays", phoneId],
    queryFn: () => api.get<Holiday[]>(`/api/phones/${phoneId}/holidays`),
  });

  // Initialize config when data loads
  useEffect(() => {
    if (officeHours.data) {
      setConfig(officeHours.data);
    }
  }, [officeHours.data]);

  // Save office hours
  const saveMutation = useMutation({
    mutationFn: (data: Partial<OfficeHours>) =>
      api.put(`/api/phones/${phoneId}/office-hours`, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["office-hours", phoneId] });
    },
  });

  // Upload audio
  const uploadMutation = useMutation({
    mutationFn: (file: File) => {
      console.log("Uploading file for phoneId:", phoneId);
      const formData = new FormData();
      formData.append("file", file);
      const url = `/api/phones/${phoneId}/out-of-office/upload`;
      console.log("Upload URL:", url);
      return api.upload<{ audio_filename: string; original_filename?: string }>(url, formData);
    },
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ["office-hours", phoneId] });
      if (data?.audio_filename) {
        setConfig((prev) => ({
          ...prev,
          out_of_office_audio: data.audio_filename,
        }));
      }
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
    onError: (error: any) => {
      console.error("Upload failed:", error);
    },
  });

  // Add holiday
  const addHolidayMutation = useMutation({
    mutationFn: (data: { holiday_date: string; description?: string }) =>
      api.post(`/api/phones/${phoneId}/holidays`, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays", phoneId] });
      setNewHoliday({ date: "", description: "" });
    },
  });

  // Delete holiday
  const deleteHolidayMutation = useMutation({
    mutationFn: (holidayId: string) => api.delete(`/api/holidays/${holidayId}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["holidays", phoneId] });
    },
  });

  const updateTime = (day: string, type: "start" | "end", value: string) => {
    setConfig((prev) => ({
      ...prev,
      [`${day}_${type}`]: value || null,
    }));
  };

  const handleSave = () => {
    saveMutation.mutate(config);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadMutation.mutate(file);
    }
  };

  const handleAddHoliday = () => {
    if (newHoliday.date) {
      addHolidayMutation.mutate({
        holiday_date: newHoliday.date,
        description: newHoliday.description || undefined,
      });
    }
  };

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const hasAudio = config.out_of_office_audio;
  const showWarning = config.enabled && !hasAudio;

  return createPortal(
    <div
      className="animate-fade-in fixed inset-0 z-40 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="animate-scale-in flex max-h-[92vh] w-full max-w-[800px] flex-col overflow-y-auto rounded-t-[16px] bg-surface-raised font-[Arial,Helvetica,sans-serif] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:rounded-[16px]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-6 sm:px-8">
          <div>
            <h2 className="font-sans text-[24px] font-semibold leading-8 tracking-[-0.24px] text-fg">
              Office Hours
            </h2>
            <p className="mt-1 text-[12px] leading-4 text-fg-muted">
              Configure when your line is available to receive calls
            </p>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close"
            className="mt-1 text-fg-muted transition-colors hover:text-fg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {officeHours.isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-fg-muted" />
          </div>
        ) : (
          <div className="space-y-6 px-5 py-6 sm:px-8">
            {/* Warning */}
            {showWarning && (
              <div className="flex gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4">
                <AlertCircle className="h-5 w-5 shrink-0 text-yellow-500" />
                <div>
                  <p className="text-sm font-medium text-yellow-500">
                    Upload out-of-office message
                  </p>
                  <p className="mt-1 text-xs text-yellow-500/80">
                    Office hours are enabled but no audio message has been uploaded.
                    Callers won't hear anything when calling outside office hours.
                  </p>
                </div>
              </div>
            )}

            {/* Enable Toggle */}
            <div className="flex items-center justify-between gap-6 rounded-lg border border-line bg-surface p-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-fg">
                  Enable Office Hours
                </label>
                <p className="mt-0.5 text-xs text-fg-muted">
                  Route calls based on your business hours
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={config.enabled}
                onClick={() => setConfig((prev) => ({ ...prev, enabled: !prev.enabled }))}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#FF9C4B] focus:ring-offset-2 focus:ring-offset-surface-raised ${
                  config.enabled ? "bg-[#FF9C4B]" : "bg-gray-600"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition-transform duration-200 ease-in-out ${
                    config.enabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Timezone */}
            <div>
              <label className="block text-sm font-medium text-fg">Timezone</label>
              <select
                value={config.timezone}
                onChange={(e) => setConfig((prev) => ({ ...prev, timezone: e.target.value }))}
                className="mt-2 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-fg focus:border-[#FF9C4B] focus:outline-none focus:ring-1 focus:ring-[#FF9C4B]"
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            </div>

            {/* Weekly Schedule */}
            <div>
              <label className="block text-sm font-medium text-fg">
                <Clock className="mb-2 inline h-4 w-4" /> Weekly Schedule
              </label>
              <div className="mt-2 space-y-2">
                {DAYS.map(({ key, label }) => (
                  <div
                    key={key}
                    className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-3 sm:flex-row sm:items-center"
                  >
                    <span className="w-24 text-sm font-medium text-fg">{label}</span>
                    <div className="flex flex-1 items-center gap-2">
                      <input
                        type="time"
                        value={config[`${key}_start` as keyof OfficeHours] as string || ""}
                        onChange={(e) => updateTime(key, "start", e.target.value)}
                        className="flex-1 rounded border border-line bg-surface-raised px-2 py-1.5 text-sm text-fg focus:border-[#FF9C4B] focus:outline-none focus:ring-1 focus:ring-[#FF9C4B]"
                      />
                      <span className="text-fg-muted">to</span>
                      <input
                        type="time"
                        value={config[`${key}_end` as keyof OfficeHours] as string || ""}
                        onChange={(e) => updateTime(key, "end", e.target.value)}
                        className="flex-1 rounded border border-line bg-surface-raised px-2 py-1.5 text-sm text-fg focus:border-[#FF9C4B] focus:outline-none focus:ring-1 focus:ring-[#FF9C4B]"
                      />
                      <button
                        onClick={() => {
                          setConfig((prev) => ({
                            ...prev,
                            [`${key}_start`]: null,
                            [`${key}_end`]: null,
                          }));
                        }}
                        className="text-xs text-fg-muted hover:text-fg"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Out of Office Audio */}
            <div>
              <label className="block text-sm font-medium text-fg">
                <Upload className="mb-2 inline h-4 w-4" /> Out of Office Message
              </label>
              <p className="mt-1 text-xs text-fg-muted">
                Upload audio file (MP3, WAV, M4A) - max 15MB
              </p>
              <div className="mt-2 flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadMutation.isPending}
                  className="flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm text-fg transition-colors hover:bg-surface-raised disabled:opacity-50"
                >
                  {uploadMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" /> Choose File
                    </>
                  )}
                </button>
                {hasAudio && (
                  <span className="text-xs text-green-500">
                    ✓ {config.out_of_office_audio}
                  </span>
                )}
              </div>
              {uploadMutation.isError && (
                <p className="mt-2 text-xs text-red-500">
                  {uploadMutation.error instanceof Error
                    ? uploadMutation.error.message
                    : "Upload failed. Please try again with a valid audio file."}
                </p>
              )}
            </div>

            {/* Holidays */}
            <div>
              <label className="block text-sm font-medium text-fg">
                <Calendar className="mb-2 inline h-4 w-4" /> Holidays
              </label>
              <p className="mt-1 text-xs text-fg-muted">
                Add special dates when your office is closed
              </p>

              {/* Add Holiday Form */}
              <div className="mt-3 flex flex-col gap-2 rounded-lg border border-line bg-surface p-3 sm:flex-row">
                <input
                  type="date"
                  value={newHoliday.date}
                  onChange={(e) =>
                    setNewHoliday((prev) => ({ ...prev, date: e.target.value }))
                  }
                  className="flex-1 rounded border border-line bg-surface-raised px-2 py-1.5 text-sm text-fg focus:border-[#FF9C4B] focus:outline-none focus:ring-1 focus:ring-[#FF9C4B]"
                />
                <input
                  type="text"
                  placeholder="Description (optional)"
                  value={newHoliday.description}
                  onChange={(e) =>
                    setNewHoliday((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="flex-1 rounded border border-line bg-surface-raised px-2 py-1.5 text-sm text-fg placeholder:text-fg-muted focus:border-[#FF9C4B] focus:outline-none focus:ring-1 focus:ring-[#FF9C4B]"
                />
                <button
                  onClick={handleAddHoliday}
                  disabled={!newHoliday.date || addHolidayMutation.isPending}
                  className="flex items-center justify-center gap-1 rounded-lg bg-[#FF9C4B] px-4 py-1.5 text-sm text-white transition-colors hover:bg-fg hover:text-surface disabled:opacity-50"
                >
                  {addHolidayMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Plus className="h-4 w-4" /> Add
                    </>
                  )}
                </button>
              </div>

              {/* Holiday List */}
              {holidays.data && holidays.data.length > 0 && (
                <div className="mt-3 space-y-2">
                  {holidays.data.map((holiday) => (
                    <div
                      key={holiday.id}
                      className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2"
                    >
                      <div>
                        <p className="text-sm font-medium text-fg">
                          {new Date(holiday.holiday_date).toLocaleDateString("en-NG", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                        {holiday.description && (
                          <p className="text-xs text-fg-muted">{holiday.description}</p>
                        )}
                      </div>
                      <button
                        onClick={() => deleteHolidayMutation.mutate(holiday.id)}
                        disabled={deleteHolidayMutation.isPending}
                        className="text-fg-muted transition-colors hover:text-red-500 disabled:opacity-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-line px-5 py-4 sm:px-8">
          <button
            onClick={onClose}
            className="rounded-lg border border-line px-4 py-2 text-sm text-fg transition-colors hover:bg-surface"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saveMutation.isPending || officeHours.isLoading}
            className="flex items-center gap-2 rounded-lg bg-[#FF9C4B] px-6 py-2 text-sm text-white transition-colors hover:bg-fg hover:text-surface disabled:opacity-50"
          >
            {saveMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>

        {saveMutation.isSuccess && (
          <div className="animate-fade-in absolute bottom-20 left-1/2 -translate-x-1/2 rounded-lg bg-green-500 px-4 py-2 text-sm text-white shadow-lg">
            ✓ Office hours updated successfully
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
