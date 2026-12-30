"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Clock, X } from "lucide-react";
import { api } from "@/lib/api";
import { formatDistanceToNow } from "date-fns";

interface AwayModeToggleProps {
  phoneId: string;
  extension?: string;
}

interface AwayStatus {
  away_mode: boolean;
  away_since: string | null;
  away_audio: string | null;
  out_of_office_audio: string | null;
}

export default function AwayModeToggle({ phoneId, extension }: AwayModeToggleProps) {
  const qc = useQueryClient();

  // Fetch away status
  const { data: status, isLoading } = useQuery({
    queryKey: ["away-status", phoneId],
    queryFn: () => api.get<AwayStatus>(`/api/phones/${phoneId}/away-status`),
    refetchInterval: 30000, // Refresh every 30s
  });

  // Toggle away mode
  const toggleMutation = useMutation({
    mutationFn: (awayMode: boolean) =>
      api.post(`/api/phones/${phoneId}/away-mode`, { away_mode: awayMode }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["away-status", phoneId] });
      qc.invalidateQueries({ queryKey: ["phones"] });
    },
  });

  const handleToggle = () => {
    toggleMutation.mutate(!status?.away_mode);
  };

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-sm text-fg-muted">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Loading...</span>
      </div>
    );
  }

  const isAway = status?.away_mode || false;
  const hasAudio = status?.away_audio || status?.out_of_office_audio;
  const awaySince = status?.away_since;

  return (
    <div className="flex items-center gap-3">
      {/* Status indicator */}
      <div className="flex items-center gap-2">
        <div
          className={`h-2 w-2 rounded-full ${
            isAway ? "bg-yellow-500 animate-pulse" : "bg-green-500"
          }`}
        />
        <span className="text-sm font-medium text-fg">
          {isAway ? "Away" : "Available"}
        </span>
      </div>

      {/* Away since timestamp */}
      {isAway && awaySince && (
        <span className="text-xs text-fg-muted">
          {formatDistanceToNow(new Date(awaySince), { addSuffix: true })}
        </span>
      )}

      {/* Toggle button */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={toggleMutation.isPending || !hasAudio}
        title={!hasAudio ? "Upload an out-of-office message first" : undefined}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full outline outline-2 outline-[#161719] dark:outline-white/30 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#FF9C4B] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
          isAway ? "bg-yellow-500" : "bg-line-strong"
        }`}
      >
        {toggleMutation.isPending ? (
          <Loader2 className="absolute inset-0 m-auto h-3 w-3 animate-spin text-white" />
        ) : (
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform duration-200 ease-in-out ${
              isAway ? "translate-x-6" : "translate-x-1"
            }`}
          />
        )}
      </button>

      {/* No audio warning */}
      {!hasAudio && (
        <span className="text-xs font-semibold text-accent">
          Upload message in office hours settings
        </span>
      )}
    </div>
  );
}
