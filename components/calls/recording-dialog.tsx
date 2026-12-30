"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Loader2,
  Pause,
  Play,
  PhoneIncoming,
  PhoneOutgoing,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
  X,
  AlertCircle,
} from "lucide-react";
import { tokenStore } from "@/lib/api";
import { Waveform } from "@/components/ui/waveform";
import { cn, formatClock, formatDate } from "@/lib/utils";
import type { CallLog } from "@/lib/types";

const VOLUME_KEY = "deskphone.player.volume";

/**
 * Full-screen call recording player: transport controls, a seekable
 * waveform, volume, and prev/next to move through the list without closing
 * and reopening. One <audio> element is reused across recordings so a track
 * change is a src swap, not a remount.
 */
export function RecordingDialog({
  calls,
  index,
  onIndexChange,
  onClose,
}: {
  /** Already filtered to calls that have a recording. */
  calls: CallLog[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const call = calls[index];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(() => {
    if (typeof window === "undefined") return 1;
    const saved = Number(localStorage.getItem(VOLUME_KEY));
    // A saved 0 would start every future session muted with no way back in —
    // only ever restore a real (audible) level.
    return Number.isFinite(saved) && saved > 0 && saved <= 1 ? saved : 1;
  });
  // The level to restore to on unmute. Tracks the last audible volume, never 0.
  const lastVolumeRef = useRef(volume || 1);
  const muted = volume === 0;

  const hasPrev = index > 0;
  const hasNext = index < calls.length - 1;

  const goPrev = useCallback(() => hasPrev && onIndexChange(index - 1), [hasPrev, index, onIndexChange]);
  const goNext = useCallback(() => hasNext && onIndexChange(index + 1), [hasNext, index, onIndexChange]);

  // Load the recording whenever the active call changes.
  useEffect(() => {
    if (!call) return;
    let cancelled = false;
    setStatus("loading");
    setErrorMsg(null);
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }

    fetch(`/api/calls/${call.id}/recording`, {
      headers: tokenStore.access ? { Authorization: `Bearer ${tokenStore.access}` } : {},
    })
      .then(async (res) => {
        if (cancelled) return;
        if (!res.ok) {
          const msg =
            res.status === 410
              ? "This recording is no longer available"
              : res.status === 404
                ? "This call was not recorded"
                : "Could not load the recording";
          setStatus("error");
          setErrorMsg(msg);
          return;
        }
        const url = URL.createObjectURL(await res.blob());
        if (cancelled) {
          URL.revokeObjectURL(url);
          return;
        }
        urlRef.current = url;
        if (audioRef.current) {
          audioRef.current.src = url;
          audioRef.current.volume = volume;
          void audioRef.current.play();
        }
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) {
          setStatus("error");
          setErrorMsg("Could not load the recording");
        }
      });

    return () => {
      cancelled = true;
    };
    // volume intentionally excluded — applied via a separate effect so it
    // does not reload the audio on every slider tick.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [call?.id]);

  // Release the last object URL on unmount.
  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
    if (volume > 0) {
      lastVolumeRef.current = volume;
      // Only ever persist an audible level — a stored 0 is what caused mute
      // to get stuck permanently on reopen.
      localStorage.setItem(VOLUME_KEY, String(volume));
    }
  }, [volume]);

  // Keyboard: space to toggle, arrows to seek/skip track, escape to close.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key === " ") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "ArrowLeft") {
        if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5);
      } else if (e.key === "ArrowRight") {
        if (audioRef.current) audioRef.current.currentTime = Math.min(duration, audioRef.current.currentTime + 5);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setVolume((v) => Math.min(1, v + 0.1));
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setVolume((v) => Math.max(0, v - 0.1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, onClose]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio || status !== "ready") return;
    if (audio.paused) void audio.play();
    else audio.pause();
  }

  function seekTo(fraction: number) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    audio.currentTime = fraction * duration;
  }

  function toggleMute() {
    // Restore to the last audible level, not whatever "before mute" state
    // happened to be captured — that value was lost every time the dialog
    // remounted, which is what let volume settle at 0 with no way back.
    setVolume(muted ? lastVolumeRef.current || 1 : 0);
  }

  if (!call) return null;

  const counterparty = call.direction === "inbound" ? call.caller_number : call.callee_number;
  const progress = duration > 0 ? currentTime / duration : 0;
  const VolumeIcon = muted ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Call recording player"
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#161719]/70 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          if (hasNext) goNext();
        }}
      />

      <div className="animate-scale-in max-h-[90vh] w-full max-w-md overflow-y-auto overflow-x-hidden toon-card rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line/70 px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              {playing && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              )}
              <span className={cn("relative inline-flex h-2 w-2 rounded-full", playing ? "bg-brand" : "bg-fg-muted")} />
            </span>
            <span className="text-sm font-semibold text-fg">Call Recording</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-accent">
              {call.direction === "inbound" ? (
                <PhoneIncoming className="h-3 w-3" />
              ) : (
                <PhoneOutgoing className="h-3 w-3" />
              )}
              {call.direction === "inbound" ? "Inbound" : "Outbound"}
            </span>
            <button
              onClick={onClose}
              aria-label="Close"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-surface-elevated hover:text-fg/80"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Caller */}
        <div key={call.id} className="animate-fade-in flex items-center gap-3 px-5 pt-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-accent">
            {call.direction === "inbound" ? (
              <PhoneIncoming className="h-5 w-5" />
            ) : (
              <PhoneOutgoing className="h-5 w-5" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold text-fg">
              {counterparty || "Unknown"}
            </p>
            <p className="truncate text-xs text-fg-muted">
              via {call.line_number} · {formatDate(call.start_time)}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="px-5 py-6">
          {status === "error" ? (
            <div className="flex flex-col items-center gap-2 py-6 text-center">
              <AlertCircle className="h-6 w-6 text-red-700 dark:text-red-400" />
              <p className="text-sm text-fg-muted">{errorMsg}</p>
            </div>
          ) : (
            <>
              <Waveform
                seed={call.id}
                progress={status === "ready" ? progress : 0}
                playing={playing}
                onSeek={status === "ready" ? seekTo : undefined}
              />
              <div className="mt-2 flex justify-between font-mono text-xs text-fg-muted">
                <span>{formatClock(currentTime)}</span>
                <span>{status === "ready" ? formatClock(duration) : "--:--"}</span>
              </div>
            </>
          )}

          {/* Transport */}
          <div className="mt-6 flex items-center justify-center gap-5">
            <button
              onClick={goPrev}
              disabled={!hasPrev}
              aria-label="Previous recording"
              className="flex h-9 w-9 items-center justify-center rounded-full text-fg-muted transition-colors hover:text-brand disabled:pointer-events-none disabled:opacity-30"
            >
              <SkipBack className="h-5 w-5" />
            </button>

            <button
              onClick={togglePlay}
              disabled={status !== "ready"}
              aria-label={playing ? "Pause" : "Play"}
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#161719] bg-brand text-[#161719] shadow-[0_4px_0_#161719] transition-transform active:translate-y-[2px] active:shadow-[0_2px_0_#161719] disabled:pointer-events-none disabled:opacity-50"
            >
              {status === "loading" ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : playing ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="ml-0.5 h-6 w-6" />
              )}
            </button>

            <button
              onClick={goNext}
              disabled={!hasNext}
              aria-label="Next recording"
              className="flex h-9 w-9 items-center justify-center rounded-full text-fg-muted transition-colors hover:text-brand disabled:pointer-events-none disabled:opacity-30"
            >
              <SkipForward className="h-5 w-5" />
            </button>
          </div>

          {/* Volume */}
          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={toggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
              className="text-fg-muted transition-colors hover:text-brand"
            >
              <VolumeIcon className="h-4 w-4" />
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => {
                setVolume(Number(e.target.value));
              }}
              aria-label="Volume"
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface-elevated accent-[#FF9C4B]"
            />
          </div>

          {calls.length > 1 && (
            <p className="mt-4 text-center text-xs text-fg-muted">
              Recording {index + 1} of {calls.length}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
