"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { tokenStore } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AddDepartmentDialogProps {
  phoneId: string;
  existingKeys: string[];
  onClose: () => void;
  onSuccess: () => void;
}

const AVAILABLE_KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "*", "#"];

export function AddDepartmentDialog({
  phoneId,
  existingKeys,
  onClose,
  onSuccess,
}: AddDepartmentDialogProps) {
  const [dtmfKey, setDtmfKey] = useState("");
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const availableKeys = AVAILABLE_KEYS.filter((key) => !existingKeys.includes(key));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!dtmfKey) {
      setError("Please select a DTMF key");
      return;
    }
    
    if (!name.trim()) {
      setError("Please enter a department name");
      return;
    }

    try {
      setSaving(true);
      setError(null);
      
      const token = tokenStore.access;
      const response = await fetch(`/api/phones/${phoneId}/departments`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          dtmf_key: dtmfKey,
          name: name.trim(),
          enabled: true,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to create department");
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create department");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-surface-elevated rounded-2xl border border-line shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-line">
          <h2 className="text-xl font-semibold text-fg">Add Department</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted hover:bg-fg/10 hover:text-fg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-fg mb-2">
              DTMF Key (What callers press)
            </label>
            <select
              value={dtmfKey}
              onChange={(e) => setDtmfKey(e.target.value)}
              className="w-full px-4 py-2 bg-surface border border-line rounded-lg text-fg focus:outline-none focus:ring-2 focus:ring-[#FF9C4B]"
              disabled={saving}
            >
              <option value="">Select a key...</option>
              {availableKeys.map((key) => (
                <option key={key} value={key}>
                  Press {key}
                </option>
              ))}
            </select>
            {availableKeys.length === 0 && (
              <p className="mt-2 text-sm text-fg-muted">
                All DTMF keys are assigned. Delete a department to free up a key.
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-fg mb-2">
              Department Name
            </label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Sales, Support, Reception"
              disabled={saving}
              maxLength={50}
            />
            <p className="mt-1 text-xs text-fg-muted">
              This name will be used in your IVR menu audio
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={saving}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving || !dtmfKey || !name.trim()}
              className="flex-1"
            >
              {saving ? "Creating..." : "Create Department"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
