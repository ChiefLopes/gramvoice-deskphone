"use client";

import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Play,
  Loader2,
  Check,
  AlertCircle,
  Type,
  Upload,
  Music,
} from "lucide-react";
import { api, tokenStore } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/input";
import { ErrorState, Skeleton } from "@/components/ui/states";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { QueueMessage } from "@/lib/types";

const MAX_LEN = 500;
const VOICES = [
  { value: "en-US-female-medium", label: "Female" },
  { value: "en-US-male-medium", label: "Male" },
];
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

const sourceBadge: Record<QueueMessage["source"], { label: string; tone: "gray" | "green" }> = {
  default: { label: "Default message", tone: "gray" },
  tts: { label: "Custom message", tone: "green" },
  upload: { label: "Custom recording", tone: "green" },
};

/**
 * Lets a customer set what a caller hears when this line is already busy —
 * queued instead of getting nothing, hearing this message + hold music until
 * either the line frees up or a timeout drops them into voicemail.
 *
 * Two ways in: type a message (converted to speech) or upload their own
 * audio — a voice recording, a music clip. Whichever was saved last is what
 * plays; saving one clears the other on the server, so there is never
 * ambiguity about which is live.
 */
export function QueueMessageCard({ phoneId }: { phoneId: string }) {
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: ["queue-message", phoneId],
    queryFn: () => api.get<QueueMessage>(`/api/phones/${phoneId}/queue-message`),
  });

  const [tab, setTab] = useState<"type" | "upload">("type");
  const [tabTouched, setTabTouched] = useState(false);
  const [text, setText] = useState("");
  const [voice, setVoice] = useState(VOICES[0].value);
  const [dirty, setDirty] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const player = useAuthedAudio(`/api/phones/${phoneId}/queue-message/audio`);

  // Seed the editable fields once the current settings load, and default to
  // whichever tab matches what's actually live — without fighting the
  // customer's own tab click, or clobbering mid-typing on a background
  // refetch.
  useEffect(() => {
    if (!query.data) return;
    if (!dirty) {
      // Defensive fallback, not just tidiness: an upload-save response once
      // shipped without a "text" key at all, which set this to `undefined`
      // and crashed the whole page the next time anything read .length off
      // it. Whatever the API sends, this component always gets a string.
      setText(query.data.text ?? "");
      setVoice(query.data.voice);
    }
    if (!tabTouched) {
      setTab(query.data.source === "upload" ? "upload" : "type");
    }
  }, [query.data, dirty, tabTouched]);

  const save = useMutation({
    mutationFn: () =>
      api.put<QueueMessage>(`/api/phones/${phoneId}/queue-message`, {
        text,
        voice,
      }),
    onSuccess: (data) => {
      setDirty(false);
      qc.setQueryData(["queue-message", phoneId], data);
      player.invalidate();
    },
  });

  const upload = useMutation({
    mutationFn: () => {
      const form = new FormData();
      form.append("file", file!);
      return api.upload<QueueMessage>(`/api/phones/${phoneId}/queue-message/upload`, form);
    },
    onSuccess: (data) => {
      setFile(null);
      qc.setQueryData(["queue-message", phoneId], data);
      player.invalidate();
    },
  });

  function onPickFile(f: File | null) {
    setUploadError(null);
    if (f && f.size > MAX_UPLOAD_BYTES) {
      setUploadError("That file is too large (max 15MB)");
      setFile(null);
      return;
    }
    setFile(f);
  }

  if (query.isLoading) {
    return (
      <section className="rounded-[16px] bg-[#161719] p-8">
        <Skeleton className="h-32 w-full" />
      </section>
    );
  }
  if (query.isError) {
    return (
      <section className="rounded-[16px] bg-[#161719] p-8">
        <ErrorState
          message={query.error instanceof Error ? query.error.message : undefined}
        />
      </section>
    );
  }

  const remaining = MAX_LEN - text.length;
  const badge = query.data ? sourceBadge[query.data.source] : null;

  return (
    <section className="rounded-[16px] bg-[#161719] p-5 sm:p-8" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      <div>
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-[18px] font-bold text-white">Call Queue Message</h2>
            <p className="text-[12px] text-neutral-400">Heard by a caller while this line is busy</p>
          </div>
          {badge && <Badge tone={badge.tone}>{badge.label}</Badge>}
        </div>

        {query.data?.source === "upload" && query.data.upload_filename && (
          <p className="mb-3 flex items-center gap-1.5 text-[12px] text-neutral-400">
            <Music className="h-3.5 w-3.5" />
            Currently playing: <span className="font-semibold text-white">{query.data.upload_filename}</span>
          </p>
        )}

        <div className="mb-4 flex gap-1 border-b border-white/10">
          <TabButton
            active={tab === "type"}
            onClick={() => {
              setTab("type");
              setTabTouched(true);
            }}
          >
            <Type className="h-3.5 w-3.5" /> Type a message
          </TabButton>
          <TabButton
            active={tab === "upload"}
            onClick={() => {
              setTab("upload");
              setTabTouched(true);
            }}
          >
            <Upload className="h-3.5 w-3.5" /> Upload audio
          </TabButton>
        </div>

        {tab === "type" ? (
          <>
            <Label htmlFor="queue-message">Message</Label>
            <textarea
              id="queue-message"
              value={text}
              onChange={(e) => {
                setText(e.target.value.slice(0, MAX_LEN));
                setDirty(true);
              }}
              rows={3}
              placeholder="Thank you for calling. Please hold, we'll be with you shortly."
              className="flex w-full rounded-xl border border-neutral-700 bg-neutral-800/50 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 transition-[border-color,box-shadow] duration-150"
            />
            <p
              className={cn(
                "mt-1 text-right text-xs",
                remaining < 0 ? "text-red-400" : "text-neutral-600"
              )}
            >
              {remaining} characters left
            </p>

            <div className="mt-3">
              <Label>Voice</Label>
              <div className="flex gap-2">
                {VOICES.map((v) => (
                  <button
                    key={v.value}
                    type="button"
                    onClick={() => {
                      setVoice(v.value);
                      setDirty(true);
                    }}
                    className={cn(
                      "rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors",
                      voice === v.value
                        ? "border-brand bg-brand-soft text-brand"
                        : "border-neutral-800 text-neutral-400 hover:border-neutral-700"
                    )}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            {save.isError && (
              <div className="mt-3">
                <ErrorState
                  message={save.error instanceof Error ? save.error.message : undefined}
                />
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button
                className="h-9 rounded-full bg-[#FF9C4B] px-4 text-[12px] font-semibold text-white hover:bg-[#FF9C4B]/90"
                onClick={() => save.mutate()}
                disabled={!text.trim() || text.length > MAX_LEN || save.isPending}
              >
                {save.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Saving…
                  </>
                ) : save.isSuccess && !dirty ? (
                  <>
                    <Check className="h-4 w-4" /> Saved
                  </>
                ) : (
                  "Save message"
                )}
              </Button>
              <PreviewButton player={player} />
            </div>
          </>
        ) : (
          <>
            <Label htmlFor="queue-upload">Audio file</Label>
            <label
              htmlFor="queue-upload"
              className={cn(
                "flex min-h-[160px] cursor-pointer flex-col items-center justify-center gap-2 rounded-[12px] border border-dashed px-4 py-8 text-center transition-colors",
                file
                  ? "border-[#FF9C4B]/60 bg-[#FF9C4B]/5"
                  : "border-white/20 bg-transparent hover:border-white/40"
              )}
            >
              <Upload className={cn("h-5 w-5", file ? "text-brand" : "text-neutral-500")} />
              {file ? (
                <span className="max-w-full truncate text-sm font-medium text-neutral-200">
                  {file.name}
                </span>
              ) : (
                <>
                  <span className="text-sm font-medium text-neutral-300">
                    Tap to choose a file
                  </span>
                  <span className="text-xs text-neutral-500">
                    A voice recording or music clip - MP3, WAV, M4A - max 15MB
                  </span>
                </>
              )}
              <input
                id="queue-upload"
                type="file"
                accept="audio/*"
                className="sr-only"
                onChange={(e) => onPickFile(e.target.files?.[0] ?? null)}
              />
            </label>

            {uploadError && (
              <p className="mt-2 text-xs text-red-400">{uploadError}</p>
            )}
            {upload.isError && (
              <div className="mt-3">
                <ErrorState
                  message={upload.error instanceof Error ? upload.error.message : undefined}
                />
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button
                className="h-9 rounded-full bg-[#FF9C4B] px-4 text-[12px] font-semibold text-white hover:bg-[#FF9C4B]/90"
                onClick={() => upload.mutate()}
                disabled={!file || upload.isPending}
              >
                {upload.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Uploading…
                  </>
                ) : upload.isSuccess && !file ? (
                  <>
                    <Check className="h-4 w-4" /> Saved
                  </>
                ) : (
                  "Save recording"
                )}
              </Button>
              <PreviewButton player={player} />
            </div>
          </>
        )}

        <p className="mt-6 rounded-[12px] border border-white/10 p-4 text-[12px] leading-5 text-neutral-400">
          If someone calls while you&apos;re already on a call, they&apos;ll hear this
          message and hold music instead of getting nothing. If the line
          doesn&apos;t free up within a minute, they&apos;re sent to voicemail.
        </p>
      </div>
    </section>
  );
}

function PreviewButton({ player }: { player: ReturnType<typeof useAuthedAudio> }) {
  return (
    <Button variant="outline" className="h-9 rounded-[10px] border-white/10 bg-transparent px-4 text-[12px] text-white hover:bg-white/5" onClick={player.toggle} disabled={player.status === "loading"}>
      {player.status === "loading" ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : player.status === "error" ? (
        <AlertCircle className="h-4 w-4 text-red-400" />
      ) : (
        <Play className={cn("h-4 w-4", player.playing && "text-brand")} />
      )}
      {player.playing ? "Playing…" : "Preview current message"}
    </Button>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 border-b-2 px-1 pb-2.5 text-[12px] font-medium transition-colors",
        active
          ? "border-[#FF9C4B] text-[#FF9C4B]"
          : "border-transparent text-neutral-400 hover:text-neutral-200"
      )}
    >
      {children}
    </button>
  );
}

/**
 * Plays audio from an authenticated endpoint. Cached for the lifetime of the
 * component so replaying doesn't re-fetch — but invalidate() drops that
 * cache after a save, so the next preview is always the audio that was just
 * saved, never a stale blob from before it.
 */
function useAuthedAudio(path: string) {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);

  const release = () => {
    audioRef.current?.pause();
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    audioRef.current = null;
    urlRef.current = null;
    setPlaying(false);
  };

  useEffect(() => release, []);

  const toggle = async () => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.pause();
      } else {
        void audioRef.current.play();
      }
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch(path, {
        headers: tokenStore.access
          ? { Authorization: `Bearer ${tokenStore.access}` }
          : {},
      });
      if (!res.ok) throw new Error();
      const url = URL.createObjectURL(await res.blob());
      urlRef.current = url;
      const audio = new Audio(url);
      audio.onplay = () => setPlaying(true);
      audio.onpause = () => setPlaying(false);
      audio.onended = () => setPlaying(false);
      audioRef.current = audio;
      setStatus("idle");
      void audio.play();
    } catch {
      setStatus("error");
    }
  };

  return { status, playing, toggle, invalidate: release };
}
