"use client";

import { useState, useEffect } from "react";
import { X, Trash2, GripVertical, Upload } from "lucide-react";
import { useNotification } from "@/lib/notifications";
import { tokenStore } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface PhoneDevice {
  id: string;
  contact_uri: string;
  ip_address: string;
  port: number;
  nickname?: string;
}

interface DepartmentDevice {
  device_id: string;
  ring_order: number;
}

interface Department {
  id: string;
  dtmf_key: string;
  display_order?: number;
  name: string;
  enabled: boolean;
  devices?: DepartmentDevice[];
}

interface ConfigureDepartmentDialogProps {
  phoneId: string;
  department: Department;
  allDevices: PhoneDevice[];
  onClose: () => void;
  onSuccess: () => void;
}

export function ConfigureDepartmentDialog({
  phoneId,
  department,
  allDevices,
  onClose,
  onSuccess,
}: ConfigureDepartmentDialogProps) {
  const { addToast } = useNotification();
  const [name, setName] = useState(department.name);
  const [enabled, setEnabled] = useState(department.enabled);
  const [assignedDevices, setAssignedDevices] = useState<string[]>([]);
  const [ivrAudioFile, setIvrAudioFile] = useState<File | null>(null);
  const [ivrAudioPreview, setIvrAudioPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deptAudioUploaded, setDeptAudioUploaded] = useState(false);

  useEffect(() => {
    // Load assigned devices
    const loadDevices = async () => {
      try {
        const token = tokenStore.access;
        console.log("🔍 Loading devices for department:", department.id);
        
        const response = await fetch(
          `/api/phones/${phoneId}/departments/${department.id}/devices`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        console.log("📡 Load devices response:", response.status, response.ok);

        if (response.ok) {
          const result = await response.json();
          console.log("📋 Raw response:", result);
          
          // Unwrap the {success: true, data: [...]} envelope
          const devicesData = result.data || result.devices || result;
          console.log("📋 Devices data:", devicesData);
          
          // Extract device IDs - the response should have an 'id' field
          const deviceIds = Array.isArray(devicesData) 
            ? devicesData.map((d: any) => d.id) 
            : [];
          console.log("✅ Extracted device IDs:", deviceIds);
          
          setAssignedDevices(deviceIds);
        } else {
          const errorText = await response.text();
          console.error("❌ Failed to load devices:", response.status, errorText);
        }
      } catch (err) {
        console.error("💥 Exception loading devices:", err);
      }
    };

    loadDevices();
  }, [phoneId, department.id]);

  const handleToggleDevice = (deviceId: string) => {
    setAssignedDevices((prev) =>
      prev.includes(deviceId)
        ? prev.filter((id) => id !== deviceId)
        : [...prev, deviceId]
    );
  };

  const handleAudioFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type and size
    const validTypes = ["audio/mpeg", "audio/wav", "audio/ogg", "audio/webm", "audio/aac"];
    const maxSize = 15 * 1024 * 1024; // 15MB

    if (!validTypes.includes(file.type)) {
      setError("Please upload a valid audio file (MP3, WAV, OGG, WebM, or AAC)");
      return;
    }

    if (file.size > maxSize) {
      setError("Audio file must be smaller than 15MB");
      return;
    }

    setIvrAudioFile(file);
    setError(null);
    
    // Create preview URL
    const preview = URL.createObjectURL(file);
    setIvrAudioPreview(preview);
  };

  const removeAudioFile = () => {
    if (ivrAudioPreview) {
      URL.revokeObjectURL(ivrAudioPreview);
    }
    setIvrAudioFile(null);
    setIvrAudioPreview(null);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      setError("Department name is required");
      return;
    }

    try {
      setSaving(true);
      setError(null);

      const token = tokenStore.access;

      // Upload IVR audio if provided
      let audioFilename: string | null = null;
      if (ivrAudioFile) {
        try {
          setUploading(true);
          const formData = new FormData();
          formData.append("audio", ivrAudioFile);

          const uploadResponse = await fetch(
            `/api/phones/${phoneId}/ivr-audio/upload`,
            {
              method: "POST",
              headers: { Authorization: `Bearer ${token}` },
              body: formData,
            }
          );

          if (!uploadResponse.ok) {
            const errorText = await uploadResponse.text();
            throw new Error(`Failed to upload audio: ${errorText}`);
          }

          const uploadResult = await uploadResponse.json();
          audioFilename = uploadResult.filename || uploadResult.data?.filename;
          
          addToast({
            type: "success",
            title: "Audio Uploaded",
            message: "Department audio has been uploaded successfully",
            duration: 3000,
          });
          
          console.log("✅ Audio uploaded:", audioFilename);
          setDeptAudioUploaded(true);
          setIvrAudioFile(null);
        } catch (err) {
          const message = err instanceof Error ? err.message : "Failed to upload IVR audio";
          addToast({
            type: "error",
            title: "Upload Failed",
            message,
            duration: 5000,
          });
          throw err;
        } finally {
          setUploading(false);
        }
      }

      // Update department name and enabled status
      const updatePayload = {
        name: name.trim(),
        dtmf_key: department.dtmf_key,
        display_order: department.display_order ?? 0,
        enabled,
        ...(audioFilename && { ivr_menu_audio: audioFilename }),
      };
      console.log("🔧 Updating department:", {
        phoneId,
        departmentId: department.id,
        payload: updatePayload,
      });

      const updateResponse = await fetch(
        `/api/phones/${phoneId}/departments/${department.id}`,
        {
          method: "PUT",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatePayload),
        }
      );

      console.log("📡 Update response status:", updateResponse.status);
      
      if (!updateResponse.ok) {
        const errorText = await updateResponse.text();
        console.error("❌ Update failed:", {
          status: updateResponse.status,
          statusText: updateResponse.statusText,
          body: errorText,
        });
        throw new Error(`Failed to update department: ${errorText}`);
      }

      // Update device assignments
      // First, get current assignments
      const currentResponse = await fetch(
        `/api/phones/${phoneId}/departments/${department.id}/devices`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (currentResponse.ok) {
        const currentResult = await currentResponse.json();
        const currentDevicesData = currentResult.data || currentResult.devices || currentResult;
        const currentDeviceIds = Array.isArray(currentDevicesData)
          ? currentDevicesData.map((d: any) => d.id)
          : [];

        console.log("🔄 Current device IDs:", currentDeviceIds);
        console.log("🔄 New assigned device IDs:", assignedDevices);

        // Remove devices that are no longer assigned
        for (const deviceId of currentDeviceIds) {
          if (!assignedDevices.includes(deviceId)) {
            console.log("🗑️ Removing device:", deviceId);
            const deleteResponse = await fetch(
              `/api/phones/${phoneId}/departments/${department.id}/devices/${deviceId}`,
              {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
              }
            );
            console.log("📡 Delete response:", deleteResponse.status, deleteResponse.ok);
          }
        }

        // Add newly assigned devices
        for (const deviceId of assignedDevices) {
          if (!currentDeviceIds.includes(deviceId)) {
            const addPayload = {
              phone_device_id: deviceId,
              ring_order: assignedDevices.indexOf(deviceId) + 1,
            };
            console.log("➕ Adding device to department:", {
              phoneId,
              departmentId: department.id,
              payload: addPayload,
            });

            const addResponse = await fetch(
              `/api/phones/${phoneId}/departments/${department.id}/devices`,
              {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${token}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(addPayload),
              }
            );

            console.log("📡 Add device response:", {
              status: addResponse.status,
              ok: addResponse.ok,
            });

            if (!addResponse.ok) {
              const errorText = await addResponse.text();
              console.error("❌ Failed to add device:", errorText);
            }
          }
        }
      }

      onSuccess();
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save changes";
      setError(message);
      addToast({
        type: "error",
        title: "Save Failed",
        message,
        duration: 5000,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete the "${department.name}" department?`)) {
      return;
    }

    try {
      setDeleting(true);
      setError(null);

      const token = tokenStore.access;
      const response = await fetch(
        `/api/phones/${phoneId}/departments/${department.id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete department");
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete department");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#161719]/70 backdrop-blur-sm p-4">
      <div className="toon-card w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-line bg-[rgb(var(--toon-card))]">
          <div>
            <h2 className="toon-title text-xl">
              Configure Department
            </h2>
            <p className="text-sm text-fg-muted mt-1">
              Press {department.dtmf_key}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted hover:bg-fg/10 hover:text-fg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {error && (
            <div className="p-3 rounded-xl border-2 border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Department Name */}
          <div>
            <label className="block text-sm font-medium text-fg mb-2">
              Department Name
            </label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Sales, Support"
              disabled={saving || deleting || uploading}
              maxLength={50}
            />
          </div>

          {/* Enabled Toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl border-2 border-line bg-surface-raised">
            <div>
              <p className="font-medium text-fg">Enable this department</p>
              <p className="text-sm text-fg-muted mt-1">
                Callers can select this option in the IVR menu
              </p>
            </div>
            <button
              onClick={() => setEnabled(!enabled)}
              disabled={saving || deleting || uploading}
              className={`relative inline-flex h-6 w-11 items-center rounded-full outline outline-2 outline-[#161719] dark:outline-white/30 transition-colors ${
                enabled ? "bg-[#0C513F]" : "bg-line-strong"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  enabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* IVR Menu Audio Upload */}
          <div>
            <label className="block text-sm font-medium text-fg mb-3">
              Custom Department Audio
            </label>
            <p className="text-sm text-fg-muted mb-4">
              Upload optional audio specific to this department
            </p>

            {deptAudioUploaded && !ivrAudioFile ? (
              <div className="p-4 rounded-2xl border-2 border-[#0C513F]/40 bg-[#0C513F]/10 dark:border-[#34D399]/40">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-fg">✓ Audio Uploaded</p>
                    <p className="text-sm text-fg-muted">Your custom audio is active</p>
                  </div>
                  <button
                    onClick={() => {
                      setDeptAudioUploaded(false);
                      removeAudioFile();
                    }}
                    disabled={saving || uploading}
                    className="p-2 hover:bg-fg/10 rounded transition-colors text-fg-muted hover:text-fg"
                    title="Replace audio"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : ivrAudioFile ? (
              <div className="p-4 rounded-2xl border-2 border-[#0C513F]/40 bg-[#0C513F]/10 dark:border-[#34D399]/40">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-fg">{ivrAudioFile.name}</p>
                    <p className="text-sm text-fg-muted">
                      {(ivrAudioFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    onClick={removeAudioFile}
                    disabled={saving || uploading}
                    className="p-2 hover:bg-fg/10 rounded transition-colors"
                  >
                    <X className="h-4 w-4 text-fg-muted" />
                  </button>
                </div>
                {ivrAudioPreview && (
                  <div className="mt-3 pt-3 border-t border-line">
                    <audio
                      src={ivrAudioPreview}
                      controls
                      className="w-full h-8"
                    />
                  </div>
                )}
              </div>
            ) : (
              <label className="block p-4 rounded-2xl border-2 border-dashed border-line-strong hover:border-[#FF9C4B] hover:bg-fg/5 cursor-pointer transition-colors">
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleAudioFileSelect}
                  disabled={saving || uploading}
                  className="hidden"
                />
                <div className="flex items-center justify-center gap-2">
                  <Upload className="h-4 w-4 text-fg-muted" />
                  <div className="text-sm">
                    <p className="font-medium text-fg">
                      Click to upload audio
                    </p>
                    <p className="text-fg-muted">
                      MP3, WAV, OGG, WebM, AAC (max 15MB)
                    </p>
                  </div>
                </div>
              </label>
            )}
          </div>

          {/* Device Assignment */}
          <div>
            <label className="block text-sm font-medium text-fg mb-3">
              Assign Devices
            </label>
            <p className="text-sm text-fg-muted mb-4">
              Select which phones should ring when callers press {department.dtmf_key}
            </p>

            {allDevices.length === 0 ? (
              <div className="p-8 text-center rounded-2xl border-2 border-line bg-surface-raised">
                <p className="text-fg-muted">
                  No devices found. Sync devices first.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {allDevices.map((device) => {
                  const isAssigned = assignedDevices.includes(device.id);
                  return (
                    <label
                      key={device.id}
                      className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-colors ${
                        isAssigned
                          ? "bg-[#FF9C4B]/10 border-[#FF9C4B]/30"
                          : "bg-surface border-line hover:bg-fg/5"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isAssigned}
                        onChange={() => handleToggleDevice(device.id)}
                        disabled={saving || deleting || uploading}
                        className="h-4 w-4 rounded border-line text-[#FF9C4B] focus:ring-[#FF9C4B]"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-fg">
                          {device.nickname || `Device ${device.ip_address}`}
                        </p>
                        <p className="text-sm text-fg-muted">
                          {device.ip_address}:{device.port}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            )}

            {assignedDevices.length === 0 && allDevices.length > 0 && (
              <p className="mt-3 text-sm text-fg-muted">
                💡 If no devices are assigned, all devices will ring (fallback behavior)
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-line">
            <Button
              type="button"
              variant="outline"
              onClick={handleDelete}
              disabled={saving || deleting || uploading}
              className="text-red-700 dark:text-red-400 hover:bg-red-500/10 hover:border-red-500/30"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              {deleting ? "Deleting..." : "Delete"}
            </Button>
            <div className="flex-1" />
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={saving || deleting || uploading}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={saving || deleting || uploading || !name.trim()}
            >
              {uploading ? "Uploading..." : saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
