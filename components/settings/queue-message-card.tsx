"use client";

import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PhoneForwarded, Play, Loader2, Check, AlertCircle } from "lucide-react";
import { api, tokenStore } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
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

/**
 * Lets a customer set what a caller hears when this line is already busy —
 * queued instead of getting nothing, hearing this message + hold music until
 * either the line frees up or a timeout drops them into voicemail.
 */
export function QueueMessageCard({ phoneId }: { phoneId: string }) {
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: ["queue-message", phoneId],
    queryFn: () => api.get<QueueMessage>(`/api/phones/${phoneId}/queue-message`),
  });

  const [text, setText] = useState("");
  const [voice, setVoice] = useState(VOICES[0].value);
  const [dirty, setDirty] = useState(false);

  // Seed the editable fields once the current settings load, without
  // clobbering what the customer is mid-typing on a background refetch.
  useEffect(() => {
    if (query.data && !dirty) {
      setText(query.data.text);
      setVoice(query.data.voice);
    }
  }, [query.data, dirty]);

  const save = useMutation({
    mutationFn: () =>
      api.put<QueueMessage>(`/api/phones/${phoneId}/queue-message`, {
        text,
        voice,
      }),
    onSuccess: (data) => {
      setDirty(false);
      qc.setQueryData(["queue-message", phoneId], data);
    },
  });

  const player = useAuthedAudio(`/api/phones/${phoneId}/queue-message/audio`);

  if (query.isLoading) {
    return (
      <Card className="mt-5">
        <CardContent className="p-5">
          <Skeleton className="h-32 w-full" />
        </CardContent>
      </Card>
    );
  }
  if (query.isError) {
    return (
      <Card className="mt-5">
        <CardContent className="p-5">
          <ErrorState
            message={query.error instanceof Error ? query.error.message : undefined}
          />
        </CardContent>
      </Card>
    );
  }

  const remaining = MAX_LEN - text.length;

  return (
    <Card className="mt-5">
      <CardContent className="p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand/20 bg-brand-soft text-brand">
              <PhoneForwarded className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-neutral-100">
                Call Queue Message
              </h2>
              <p className="text-xs text-neutral-500">
                Heard by a caller while this line is busy
              </p>
            </div>
          </div>
          {query.data && (
            <Badge tone={query.data.is_customized ? "green" : "gray"}>
              {query.data.is_customized ? "Customized" : "Default message"}
            </Badge>
          )}
        </div>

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
              message={
                save.error instanceof Error ? save.error.message : undefined
              }
            />
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button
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

          <Button variant="outline" onClick={player.toggle} disabled={player.status === "loading"}>
            {player.status === "loading" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : player.status === "error" ? (
              <AlertCircle className="h-4 w-4 text-red-400" />
            ) : (
              <Play className={cn("h-4 w-4", player.playing && "text-brand")} />
            )}
            {player.playing ? "Playing…" : "Preview current message"}
          </Button>
        </div>

        <p className="mt-4 rounded-xl border border-neutral-800 bg-neutral-900/40 p-3 text-xs text-neutral-500">
          If someone calls while you&apos;re already on a call, they&apos;ll hear this
          message and hold music instead of getting nothing. If the line
          doesn&apos;t free up within a minute, they&apos;re sent to voicemail.
        </p>
      </CardContent>
    </Card>
  );
}

/**
 * Plays audio from an authenticated endpoint. Fetched once per play (not
 * cached across renders) so a just-saved message is always what gets heard,
 * never a stale blob from before the last save.
 */
function useAuthedAudio(path: string) {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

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

  return { status, playing, toggle };
}
