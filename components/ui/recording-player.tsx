"use client";

import { useRef, useState } from "react";
import { Loader2, Play, Pause, AlertCircle } from "lucide-react";
import { tokenStore } from "@/lib/api";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "ready" | "error";

/**
 * Plays a call recording.
 *
 * The audio sits behind an authenticated endpoint, so it cannot be handed to
 * <audio src> directly — the browser would not send the bearer token. It is
 * fetched once, turned into an object URL, and reused for replays.
 */
export function RecordingPlayer({ callId }: { callId: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);

  const toggle = async () => {
    if (audioRef.current && urlRef.current) {
      if (playing) {
        audioRef.current.pause();
      } else {
        void audioRef.current.play();
      }
      return;
    }

    setStatus("loading");
    setError(null);
    try {
      const res = await fetch(`/api/calls/${callId}/recording`, {
        headers: tokenStore.access
          ? { Authorization: `Bearer ${tokenStore.access}` }
          : {},
      });
      if (!res.ok) {
        // 410 means retention removed it, which deserves its own wording.
        const msg =
          res.status === 410
            ? "Recording no longer available"
            : res.status === 404
              ? "This call was not recorded"
              : "Could not load the recording";
        setStatus("error");
        setError(msg);
        return;
      }
      const url = URL.createObjectURL(await res.blob());
      urlRef.current = url;

      const audio = new Audio(url);
      audio.onplay = () => setPlaying(true);
      audio.onpause = () => setPlaying(false);
      audio.onended = () => setPlaying(false);
      audioRef.current = audio;

      setStatus("ready");
      void audio.play();
    } catch {
      setStatus("error");
      setError("Could not load the recording");
    }
  };

  if (status === "error") {
    return (
      <span
        title={error ?? undefined}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600"
      >
        <AlertCircle className="h-4 w-4" />
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pause recording" : "Play recording"}
      title={playing ? "Pause recording" : "Play recording"}
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
        playing
          ? "border-brand/50 bg-brand/10 text-brand"
          : "border-neutral-800 text-neutral-400 hover:border-brand/50 hover:text-brand"
      )}
    >
      {status === "loading" ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : playing ? (
        <Pause className="h-4 w-4" />
      ) : (
        <Play className="h-4 w-4" />
      )}
    </button>
  );
}
