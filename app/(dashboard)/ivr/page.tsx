"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GitBranch, Plus, RefreshCw, Settings as SettingsIcon, Phone, Edit2, Save, X, Upload } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useNotification } from "@/lib/notifications";
import { tokenStore } from "@/lib/api";
import { Loader3D } from "@/components/ui/loader-3d";
import { Button } from "@/components/ui/button";

// Dialogs load the first time they are opened.
const AddDepartmentDialog = dynamic(() => import("@/components/ivr/add-department-dialog").then((mod) => mod.AddDepartmentDialog));
const ConfigureDepartmentDialog = dynamic(() => import("@/components/ivr/configure-department-dialog").then((mod) => mod.ConfigureDepartmentDialog));

interface PhoneDevice {
  id: string;
  phone_id: string;
  contact_uri: string;
  ip_address: string;
  port: number;
  nickname?: string;
  last_registered: string;
  status: string;
  created_at: string;
}

interface Department {
  id: string;
  phone_id: string;
  dtmf_key: string;
  name: string;
  enabled: boolean;
  ring_order: number;
  device_count?: number;
}

interface Phone {
  id: string;
  sip_extension: string;
  did_number: string;
  ivr_enabled?: boolean | null;
  ivr_menu_audio?: string | null;
}

export default function IVRPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { addToast } = useNotification();
  const [loading, setLoading] = useState(true);
  const [phones, setPhones] = useState<Phone[]>([]);
  const [selectedPhone, setSelectedPhone] = useState<Phone | null>(null);
  const [devices, setDevices] = useState<PhoneDevice[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [editingNickname, setEditingNickname] = useState<string | null>(null);
  const [nicknameValue, setNicknameValue] = useState("");
  const [showAddDepartment, setShowAddDepartment] = useState(false);
  const [configuringDepartment, setConfiguringDepartment] = useState<Department | null>(null);
  const [ivrMenuAudioFile, setIvrMenuAudioFile] = useState<File | null>(null);
  const [ivrMenuAudioPreview, setIvrMenuAudioPreview] = useState<string | null>(null);
  const [uploadingIvrAudio, setUploadingIvrAudio] = useState(false);
  const [ivrAudioUploaded, setIvrAudioUploaded] = useState(false);

  useEffect(() => {
    console.log("👤 Current user:", user);
    console.log("🔐 IVR feature enabled:", user?.ivr_feature_enabled);
    
    if (!user?.ivr_feature_enabled) {
      console.warn("⚠️ User does not have IVR feature enabled, redirecting to dashboard");
      router.replace("/dashboard");
      return;
    }
    
    console.log("✅ User has IVR access, loading phones...");
    loadPhones();
  }, [user, router]);

  const loadPhones = async () => {
    try {
      setLoading(true);
      const token = tokenStore.access;
      console.log("🔑 Token from tokenStore:", token ? `${token.substring(0, 20)}...` : "NULL");
      
      console.log("📞 Fetching phones from /api/phones...");
      const response = await fetch("/api/phones", {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      console.log("📡 Response status:", response.status, response.statusText);
      console.log("📡 Response headers:", Object.fromEntries(response.headers.entries()));
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Failed to load phones:", response.status, errorText);
        throw new Error(`Failed to load phones: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("📦 Raw API response:", data);
      
      // Backend returns array directly wrapped in { success: true, data: [...] }
      const phonesArray = data.success ? data.data : data;
      console.log("📱 Parsed phones array:", phonesArray);
      console.log("📊 Number of phones:", phonesArray?.length || 0);
      
      setPhones(phonesArray || []);
      
      if (phonesArray?.length > 0) {
        console.log("✅ Setting selected phone:", phonesArray[0]);
        setSelectedPhone(phonesArray[0]);
        await loadPhoneData(phonesArray[0].id);
      } else {
        console.warn("⚠️ No phones found in response");
      }
    } catch (error) {
      console.error("💥 Error in loadPhones:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadPhoneData = async (phoneId: string) => {
    console.log("🔄 Loading data for phone:", phoneId);
    try {
      const token = tokenStore.access;
      
      // Load devices
      console.log("📱 Fetching devices from /api/phones/" + phoneId + "/devices");
      const devicesRes = await fetch(`/api/phones/${phoneId}/devices`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("📡 Devices response status:", devicesRes.status);
      
      if (devicesRes.ok) {
        const devicesData = await devicesRes.json();
        console.log("📦 Raw devices response:", devicesData);
        const devicesArray = devicesData.success ? devicesData.data : devicesData;
        console.log("📱 Parsed devices:", devicesArray);
        setDevices(devicesArray || []);
      } else {
        console.error("❌ Failed to load devices:", devicesRes.status, await devicesRes.text());
      }
      
      // Load departments
      console.log("🏢 Fetching departments from /api/phones/" + phoneId + "/departments");
      const deptsRes = await fetch(`/api/phones/${phoneId}/departments`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("📡 Departments response status:", deptsRes.status);
      
      if (deptsRes.ok) {
        const deptsData = await deptsRes.json();
        console.log("📦 Raw departments response:", deptsData);
        const deptsArray = deptsData.success ? deptsData.data : deptsData;
        console.log("🏢 Parsed departments:", deptsArray);
        setDepartments(deptsArray || []);
      } else {
        console.error("❌ Failed to load departments:", deptsRes.status, await deptsRes.text());
      }
    } catch (error) {
      console.error("💥 Error in loadPhoneData:", error);
    }
  };

  const syncDevices = async () => {
    if (!selectedPhone) return;
    
    try {
      setSyncing(true);
      const token = tokenStore.access;
      const response = await fetch(`/api/phones/${selectedPhone.id}/devices/sync`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      
      if (!response.ok) throw new Error("Failed to sync devices");
      
      const data = await response.json();
      // Backend returns SyncDevicesResponse with devices array
      const result = data.success ? data.data : data;
      setDevices(result.devices || []);
    } catch (error) {
      console.error("Failed to sync devices:", error);
      addToast({
        type: "error",
        title: "Sync Failed",
        message: "Failed to sync devices. Please try again.",
        duration: 5000,
      });
    } finally {
      setSyncing(false);
    }
  };

  const saveNickname = async (deviceId: string) => {
    if (!selectedPhone) return;
    
    try {
      const token = tokenStore.access;
      const response = await fetch(`/api/phones/${selectedPhone.id}/devices/${deviceId}/nickname`, {
        method: "PATCH",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nickname: nicknameValue }),
      });
      
      if (!response.ok) throw new Error("Failed to update nickname");
      
      setDevices(devices.map(d => 
        d.id === deviceId ? { ...d, nickname: nicknameValue } : d
      ));
      setEditingNickname(null);
    } catch (error) {
      console.error("Failed to save nickname:", error);
      addToast({
        type: "error",
        title: "Failed to Save",
        message: "Failed to save nickname. Please try again.",
        duration: 5000,
      });
    }
  };

  const toggleIVR = async () => {
    if (!selectedPhone) return;
    
    try {
      const token = tokenStore.access;
      const response = await fetch(`/api/phones/${selectedPhone.id}/ivr`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ enabled: !selectedPhone.ivr_enabled }),
      });
      
      if (!response.ok) throw new Error("Failed to toggle IVR");
      
      setSelectedPhone({ ...selectedPhone, ivr_enabled: !selectedPhone.ivr_enabled });
      setPhones(phones.map(p => 
        p.id === selectedPhone.id ? { ...p, ivr_enabled: !selectedPhone.ivr_enabled } : p
      ));
    } catch (error) {
      console.error("Failed to toggle IVR:", error);
      addToast({
        type: "error",
        title: "Failed to Update",
        message: "Failed to update IVR setting. Please try again.",
        duration: 5000,
      });
    }
  };

  const handleIvrMenuAudioSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ["audio/mpeg", "audio/wav", "audio/ogg", "audio/webm", "audio/aac"];
    const maxSize = 15 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      addToast({
        type: "error",
        title: "Invalid File Type",
        message: "Please upload a valid audio file (MP3, WAV, OGG, WebM, or AAC)",
        duration: 5000,
      });
      return;
    }

    if (file.size > maxSize) {
      addToast({
        type: "error",
        title: "File Too Large",
        message: "Audio file must be smaller than 15MB",
        duration: 5000,
      });
      return;
    }

    setIvrMenuAudioFile(file);
    const preview = URL.createObjectURL(file);
    setIvrMenuAudioPreview(preview);
  };

  const removeIvrMenuAudio = () => {
    if (ivrMenuAudioPreview) {
      URL.revokeObjectURL(ivrMenuAudioPreview);
    }
    setIvrMenuAudioFile(null);
    setIvrMenuAudioPreview(null);
  };

  const uploadIvrMenuAudio = async () => {
    if (!selectedPhone || !ivrMenuAudioFile) return;

    try {
      setUploadingIvrAudio(true);
      const token = tokenStore.access;
      const formData = new FormData();
      formData.append("audio", ivrMenuAudioFile);

      const response = await fetch(`/api/phones/${selectedPhone.id}/ivr-menu-audio/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to upload audio: ${errorText}`);
      }

      addToast({
        type: "success",
        title: "Audio Uploaded Successfully",
        message: "Your IVR menu audio has been uploaded and is now active",
        duration: 5000,
      });

      setIvrAudioUploaded(true);
      // Keep the file shown but clear the file input
      setIvrMenuAudioFile(null);
    } catch (error) {
      console.error("Failed to upload IVR menu audio:", error);
      addToast({
        type: "error",
        title: "Upload Failed",
        message: error instanceof Error ? error.message : "Failed to upload audio. Please try again.",
        duration: 5000,
      });
    } finally {
      setUploadingIvrAudio(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader3D className="text-2xl" />
      </div>
    );
  }

  if (phones.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <span className="toon-icon mb-5 h-16 w-16 -rotate-3 rounded-2xl shadow-[0_4px_0_#161719]"><GitBranch className="h-8 w-8" /></span>
        <h2 className="toon-title text-xl mb-2">No Phone Numbers Yet</h2>
        <p className="text-fg-muted mb-6 max-w-md">
          You need to purchase a phone number before you can configure IVR routing.
        </p>
        <Button onClick={() => router.push("/store")}>
          <Plus className="h-4 w-4 mr-2" />
          Buy Number
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="toon-title text-3xl leading-tight sm:text-4xl">IVR & Call Routing</h1>
          <p className="text-sm text-fg-muted mt-1">
            Configure Interactive Voice Response menus and department routing
          </p>
        </div>
      </div>

      {/* Phone Selector */}
      <div className="toon-card p-5 sm:p-6">
        <label className="block text-sm font-medium text-fg mb-2">
          Select Phone Number
        </label>
        <select
          value={selectedPhone?.id || ""}
          onChange={(e) => {
            const phone = phones.find(p => p.id === e.target.value);
            if (phone) {
              setSelectedPhone(phone);
              loadPhoneData(phone.id);
            }
          }}
          className="toon-input max-w-md "
        >
          {phones.map((phone) => (
            <option key={phone.id} value={phone.id}>
              {phone.did_number} (Ext. {phone.sip_extension})
            </option>
          ))}
        </select>
      </div>

      {selectedPhone && (
        <>
          {/* IVR Toggle */}
          <div className="toon-card p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="toon-title text-lg flex items-center gap-2">
                  <GitBranch className="h-5 w-5" />
                  IVR Status
                </h3>
                <p className="text-sm text-fg-muted mt-1">
                  {selectedPhone.ivr_enabled
                    ? "Callers will hear an IVR menu and choose departments"
                    : "All devices ring simultaneously (traditional mode)"}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={!!selectedPhone.ivr_enabled}
                aria-label="IVR menu"
                onClick={toggleIVR}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full outline outline-2 outline-[#161719] dark:outline-white/30 transition-colors ${
                  selectedPhone.ivr_enabled ? "bg-[#0C513F]" : "bg-line-strong"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    selectedPhone.ivr_enabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* IVR Menu Audio Upload - Only show if IVR is enabled */}
          {selectedPhone.ivr_enabled && (
            <div className="toon-card p-5 sm:p-6">
              <h3 className="toon-title text-lg flex items-center gap-2 mb-2">
                <Upload className="h-5 w-5" />
                IVR Menu Audio
              </h3>
              <p className="text-sm text-fg-muted mb-4">
                Upload custom audio that plays when callers reach the IVR menu (e.g., "Press 1 for Sales, Press 2 for Support")
              </p>

              {ivrAudioUploaded && !ivrMenuAudioFile ? (
                <div className="p-4 rounded-2xl border-2 border-[#0C513F]/40 bg-[#0C513F]/10 dark:border-[#34D399]/40">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-fg">✓ Audio Uploaded</p>
                      <p className="text-sm text-fg-muted">Your custom IVR menu audio is active</p>
                    </div>
                    <button
                      onClick={() => {
                        setIvrAudioUploaded(false);
                        removeIvrMenuAudio();
                      }}
                      disabled={uploadingIvrAudio}
                      className="p-2 hover:bg-fg/10 rounded transition-colors text-fg-muted hover:text-fg"
                      title="Replace audio"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 pt-3 border-t border-line">
                    <audio
                      src={`/api/phones/${selectedPhone.id}/ivr-menu-audio`}
                      controls
                      className="w-full h-8"
                    />
                  </div>
                </div>
              ) : ivrMenuAudioFile ? (
                <div className="p-4 rounded-2xl border-2 border-[#0C513F]/40 bg-[#0C513F]/10 dark:border-[#34D399]/40">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-fg">{ivrMenuAudioFile.name}</p>
                      <p className="text-sm text-fg-muted">
                        {(ivrMenuAudioFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      onClick={removeIvrMenuAudio}
                      disabled={uploadingIvrAudio}
                      className="p-2 hover:bg-fg/10 rounded transition-colors"
                    >
                      <X className="h-4 w-4 text-fg-muted" />
                    </button>
                  </div>
                  {ivrMenuAudioPreview && (
                    <div className="mt-3 pt-3 border-t border-line">
                      <audio
                        src={ivrMenuAudioPreview}
                        controls
                        className="w-full h-8"
                      />
                    </div>
                  )}
                  <div className="mt-4 flex gap-3">
                    <Button
                      onClick={uploadIvrMenuAudio}
                      disabled={uploadingIvrAudio}
                      size="sm"
                    >
                      {uploadingIvrAudio ? "Uploading..." : "Upload Audio"}
                    </Button>
                    <Button
                      onClick={removeIvrMenuAudio}
                      disabled={uploadingIvrAudio}
                      variant="outline"
                      size="sm"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <label className="block p-4 rounded-2xl border-2 border-dashed border-line-strong hover:border-[#FF9C4B] hover:bg-fg/5 cursor-pointer transition-colors">
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={handleIvrMenuAudioSelect}
                    disabled={uploadingIvrAudio}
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
          )}

          {/* Devices Section */}
          <div className="toon-card p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="toon-title text-lg flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Physical Devices ({devices.length})
                </h3>
                <p className="text-sm text-fg-muted mt-1">
                  Devices registered to extension {selectedPhone.sip_extension}
                </p>
              </div>
              <Button
                onClick={syncDevices}
                disabled={syncing}
                variant="outline"
                size="sm"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? "animate-spin" : ""}`} />
                {syncing ? "Syncing..." : "Sync Devices"}
              </Button>
            </div>

            {devices.length === 0 ? (
              <div className="text-center py-8 text-fg-muted">
                <Phone className="h-12 w-12 mx-auto mb-3 opacity-40" />
                <p>No devices found. Click "Sync Devices" to discover connected phones.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {devices.map((device) => (
                  <div
                    key={device.id}
                    className="flex items-center justify-between p-4 rounded-2xl border-2 border-line bg-surface-raised"
                  >
                    <div className="flex-1">
                      {editingNickname === device.id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={nicknameValue}
                            onChange={(e) => setNicknameValue(e.target.value)}
                            className="toon-input h-9 w-auto px-3"
                            placeholder="Enter nickname"
                            autoFocus
                          />
                          <button
                            type="button"
                            aria-label="Save name"
                            onClick={() => saveNickname(device.id)}
                            className="p-1 text-[#34b778] hover:bg-[#34b778]/10 rounded"
                          >
                            <Save className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            aria-label="Cancel rename"
                            onClick={() => {
                              setEditingNickname(null);
                              setNicknameValue("");
                            }}
                            className="p-1 text-fg-muted hover:bg-fg/10 rounded"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-fg">
                            {device.nickname || `Device ${device.ip_address}`}
                          </p>
                          <button
                            type="button"
                            aria-label="Rename device"
                            onClick={() => {
                              setEditingNickname(device.id);
                              setNicknameValue(device.nickname || "");
                            }}
                            className="p-1 text-fg-muted hover:text-fg hover:bg-fg/10 rounded"
                          >
                            <Edit2 className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                      <p className="text-sm text-fg-muted mt-1">
                        {device.ip_address}:{device.port} • {device.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Departments Section */}
          {selectedPhone.ivr_enabled && (
            <div className="toon-card p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="toon-title text-lg flex items-center gap-2">
                    <SettingsIcon className="h-5 w-5" />
                    Departments ({departments.length})
                  </h3>
                  <p className="text-sm text-fg-muted mt-1">
                    Configure IVR menu options and device assignments
                  </p>
                </div>
                <Button size="sm" onClick={() => setShowAddDepartment(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Department
                </Button>
              </div>

              {departments.length === 0 ? (
                <div className="text-center py-8 text-fg-muted">
                  <SettingsIcon className="h-12 w-12 mx-auto mb-3 opacity-40" />
                  <p>No departments configured. Add a department to get started.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {departments.map((dept) => (
                    <div
                      key={dept.id}
                      className="flex items-center justify-between p-4 rounded-2xl border-2 border-line bg-surface-raised"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#161719] bg-[#FF9C4B] text-[#161719] font-display font-extrabold">
                          {dept.dtmf_key}
                        </div>
                        <div>
                          <p className="font-medium text-fg">{dept.name}</p>
                          <p className="text-sm text-fg-muted">
                            {dept.device_count || 0} device(s) assigned
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => setConfiguringDepartment(dept)}>
                        Configure
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Dialogs */}
      {showAddDepartment && selectedPhone && (
        <AddDepartmentDialog
          phoneId={selectedPhone.id}
          existingKeys={departments.map((d) => d.dtmf_key)}
          onClose={() => setShowAddDepartment(false)}
          onSuccess={() => {
            loadPhoneData(selectedPhone.id);
          }}
        />
      )}

      {configuringDepartment && selectedPhone && (
        <ConfigureDepartmentDialog
          phoneId={selectedPhone.id}
          department={configuringDepartment}
          allDevices={devices}
          onClose={() => setConfiguringDepartment(null)}
          onSuccess={() => {
            loadPhoneData(selectedPhone.id);
          }}
        />
      )}
    </div>
  );
}
