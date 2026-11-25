"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  ChevronRight,
  Hash,
  HelpCircle,
  Loader2,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  X,
  AlertCircle,
} from "lucide-react";
import { formatPhoneNumber } from "@/lib/utils";

export interface AvailableNumber {
  id: string;
  number: string;
  monthly_cost?: number;
  status?: string;
  country?: string;
}

interface NumberSelectionProps {
  selectedNumbers: string[];
  onChange: (numbers: string[]) => void;
  availableNumbers: AvailableNumber[];
  maxNumbers: number;
  deviceName: string;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  hasErrorHighlight?: boolean;
}

export default function NumberSelection({
  selectedNumbers,
  onChange,
  availableNumbers,
  maxNumbers,
  deviceName,
  loading = false,
  error = null,
  onRetry,
  hasErrorHighlight = false,
}: NumberSelectionProps) {
  // Line index being edited in the picker: 0 for Line 1, 1 for Line 2, or null when closed
  const [activeSlot, setActiveSlot] = useState<number | null>(null);

  const line1 = selectedNumbers[0] || null;
  const line2 = selectedNumbers[1] || null;

  const handleSelectForSlot = (slot: number, num: string) => {
    const updated = [...selectedNumbers];
    updated[slot] = num;
    // Remove duplicates or empties
    const cleaned = updated.filter(Boolean);
    onChange(cleaned);
    setActiveSlot(null);
  };

  const handleRemoveSlot = (slot: number) => {
    const updated = selectedNumbers.filter((_, i) => i !== slot);
    onChange(updated);
  };

  const handleAutoPick = (slot: number) => {
    // Pick first available number not already used by another slot
    const otherNumber = selectedNumbers[slot === 0 ? 1 : 0];
    const candidate = availableNumbers.find(
      (n) => n.number !== otherNumber && n.id !== otherNumber
    );
    if (candidate) {
      handleSelectForSlot(slot, candidate.number);
    }
  };

  return (
    <div className="flex flex-col gap-6 rounded-[20px] border-[0.3px] border-[rgba(79,79,79,0.8)] bg-surface-raised p-6 sm:p-9">
      {/* Section Header */}
      <div className="flex flex-col gap-1.5" style={{ fontFamily: "Arial", letterSpacing: "-0.16px" }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-fg" style={{ fontSize: "24px", lineHeight: "1.3" }}>
              Assigned Phone Numbers
            </span>
            <span className="inline-flex items-center rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
              {maxNumbers === 1 ? "1 Line" : `Up to ${maxNumbers} Lines`}
            </span>
          </div>

          {availableNumbers.length > 0 && !line1 && (
            <button
              type="button"
              onClick={() => handleAutoPick(0)}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent transition-colors hover:bg-accent/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Auto-assign Line 1
            </button>
          )}
        </div>

        <p className="text-fg/70" style={{ fontSize: "15px", lineHeight: "22px" }}>
          {maxNumbers > 1
            ? `${deviceName} supports up to 2 direct lines. Line 1 is your primary business number, and Line 2 is optional for a dedicated direct extension.`
            : `${deviceName} includes 1 dedicated Nigerian business line. Choose your number below.`}
        </p>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="flex items-center justify-center gap-3 rounded-[14px] border border-line bg-surface-elevated/40 p-8 text-fg/60">
          <Loader2 className="h-5 w-5 animate-spin text-accent" />
          <span className="text-sm">Loading available phone numbers...</span>
        </div>
      ) : error ? (
        <div className="flex flex-col items-start gap-3 rounded-[14px] border border-red-500/30 bg-red-500/10 p-5 text-sm text-red-200">
          <div className="flex items-center gap-2 font-medium">
            <AlertCircle className="h-4 w-4 text-red-400" />
            <span>Could not load numbers from the inventory</span>
          </div>
          <p className="text-xs text-red-300/80">{error}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-[8px] bg-red-500/20 px-3 py-1.5 text-xs font-semibold text-red-100 transition-colors hover:bg-red-500/30"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Try again
            </button>
          )}
        </div>
      ) : availableNumbers.length === 0 ? (
        <div className="rounded-[14px] border border-line bg-surface-elevated/40 p-6 text-center text-sm text-fg/60">
          No numbers available in the pool right now. Please check back shortly or continue to enter one at checkout.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Slot 1: Line 1 (Required) */}
          <div
            className={`transition-all rounded-[16px] border ${
              hasErrorHighlight && !line1
                ? "border-accent bg-accent/5 ring-2 ring-accent/20"
                : line1
                ? "border-line bg-surface-elevated/60"
                : "border-dashed border-fg/20 bg-surface-elevated/20 hover:border-fg/40"
            } p-5 sm:p-6`}
          >
            {line1 ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF9C4B]/20 text-accent">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-[6px] bg-[#FF9C4B]/20 px-2 py-0.5 text-xs font-semibold text-accent">
                        Line 1 · Primary
                      </span>
                      <span className="flex items-center gap-1 text-[12px] text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Selected
                      </span>
                    </div>
                    <span
                      className="font-mono text-xl font-bold tracking-tight text-fg sm:text-2xl"
                      style={{ fontFamily: "monospace, Arial" }}
                    >
                      {formatPhoneNumber(line1)}
                    </span>
                    <span className="text-xs text-fg/60">
                      🇳🇬 Nigeria Direct Dial · Ready to provision
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 sm:pt-0">
                  <button
                    type="button"
                    onClick={() => setActiveSlot(0)}
                    className="inline-flex h-[42px] items-center gap-1.5 rounded-[100px] border border-line bg-surface-raised px-4 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                  >
                    <Pencil className="h-4 w-4" />
                    Change
                  </button>
                  {maxNumbers > 1 && line2 && (
                    <button
                      type="button"
                      aria-label="Remove Line 1"
                      onClick={() => handleRemoveSlot(0)}
                      className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-line bg-surface-raised text-fg/60 transition-colors hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-raised text-fg/40">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-fg">
                        Line 1 — Primary Business Number
                      </span>
                      <span className="text-xs text-accent font-medium">* Required</span>
                    </div>
                    <span className="text-xs text-fg/60 sm:text-sm">
                      Select your phone number from the available inventory.
                    </span>
                  </div>
                </div>

                <div className="flex w-full items-center gap-2 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setActiveSlot(0)}
                    className="flex h-[48px] w-full items-center justify-center gap-2 rounded-[100px] bg-fg px-6 text-sm font-medium text-surface transition-colors hover:bg-accent hover:text-white sm:w-auto"
                  >
                    <Plus className="h-4 w-4" />
                    Choose Number
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Slot 2: Line 2 (Optional, for 2-line deskphones) */}
          {maxNumbers > 1 && (
            <div
              className={`transition-all rounded-[16px] border ${
                line2
                  ? "border-line bg-surface-elevated/60"
                  : "border-dashed border-fg/20 bg-surface-elevated/10 hover:border-fg/30"
              } p-5 sm:p-6`}
            >
              {line2 ? (
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-[6px] bg-accent/20 px-2 py-0.5 text-xs font-semibold text-accent">
                          Line 2 · Secondary
                        </span>
                        <span className="flex items-center gap-1 text-[12px] text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Selected
                        </span>
                      </div>
                      <span
                        className="font-mono text-xl font-bold tracking-tight text-fg sm:text-2xl"
                        style={{ fontFamily: "monospace, Arial" }}
                      >
                        {formatPhoneNumber(line2)}
                      </span>
                      <span className="text-xs text-fg/60">
                        🇳🇬 Nigeria Direct Dial · Secondary Extension
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 sm:pt-0">
                    <button
                      type="button"
                      onClick={() => setActiveSlot(1)}
                      className="inline-flex h-[42px] items-center gap-1.5 rounded-[100px] border border-line bg-surface-raised px-4 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                    >
                      <Pencil className="h-4 w-4" />
                      Change
                    </button>
                    <button
                      type="button"
                      aria-label="Remove Line 2"
                      onClick={() => handleRemoveSlot(1)}
                      className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-line bg-surface-raised text-fg/60 transition-colors hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-raised text-fg/30">
                      <Hash className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-fg/80">
                          Line 2 — Second Number
                        </span>
                        <span className="rounded-full bg-surface-raised px-2 py-0.5 text-[11px] text-fg/50 font-medium">
                          Optional
                        </span>
                      </div>
                      <span className="text-xs text-fg/50 sm:text-sm">
                        Add a 2nd dedicated line for support, executives, or a separate department.
                      </span>
                    </div>
                  </div>

                  <div className="flex w-full items-center gap-2 sm:w-auto">
                    <button
                      type="button"
                      onClick={() => setActiveSlot(1)}
                      disabled={!line1}
                      className="flex h-[44px] w-full items-center justify-center gap-2 rounded-[100px] border border-line bg-surface-raised px-5 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                    >
                      <Plus className="h-4 w-4" />
                      Add Line 2
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Number Picker Modal / Bottom Sheet */}
      {activeSlot !== null && (
        <NumberPickerModal
          slotIndex={activeSlot}
          otherSlotNumber={selectedNumbers[activeSlot === 0 ? 1 : 0] || null}
          currentNumber={selectedNumbers[activeSlot] || null}
          availableNumbers={availableNumbers}
          onSelect={(num) => handleSelectForSlot(activeSlot, num)}
          onClose={() => setActiveSlot(null)}
        />
      )}
    </div>
  );
}

// Modal component portaled to document.body
function NumberPickerModal({
  slotIndex,
  otherSlotNumber,
  currentNumber,
  availableNumbers,
  onSelect,
  onClose,
}: {
  slotIndex: number;
  otherSlotNumber: string | null;
  currentNumber: string | null;
  availableNumbers: AvailableNumber[];
  onSelect: (num: string) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "prefix208" | "patterns">("all");
  const [mounted, setMounted] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    // Focus search on mount
    const timer = setTimeout(() => searchInputRef.current?.focus(), 150);
    // Escape key listener
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  // Filter available numbers
  const filteredNumbers = useMemo(() => {
    return availableNumbers.filter((item) => {
      const cleanDigits = item.number.replace(/\D/g, "");
      const search = query.trim().replace(/\D/g, "");

      // Search match
      if (search && !cleanDigits.includes(search)) {
        return false;
      }

      // Filter chips
      if (filterType === "prefix208") {
        return cleanDigits.includes("208");
      }
      if (filterType === "patterns") {
        // Pairs like 11, 22, 55, or repeating digits
        return /(\d)\1/.test(cleanDigits);
      }

      return true;
    });
  }, [availableNumbers, query, filterType]);

  const handleSurpriseMe = () => {
    // Pick an eligible number
    const eligible = availableNumbers.filter(
      (n) => n.number !== otherSlotNumber && n.id !== otherSlotNumber
    );
    if (eligible.length > 0) {
      const randomIndex = Math.floor(Math.random() * eligible.length);
      onSelect(eligible[randomIndex].number);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="number-picker-title"
      className="fixed inset-0 z-[100] flex flex-col justify-end sm:justify-center items-center bg-black/70 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex w-full max-w-[620px] flex-col rounded-t-[24px] sm:rounded-[24px] border border-line bg-surface-raised shadow-2xl overflow-hidden max-h-[88vh] sm:max-h-[80vh]">
        {/* Mobile drag bar */}
        <div className="flex sm:hidden w-full items-center justify-center pt-3 pb-1">
          <div className="h-1.5 w-12 rounded-full bg-fg/20" />
        </div>

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
          <div className="flex flex-col">
            <h2
              id="number-picker-title"
              className="text-lg sm:text-xl font-bold text-fg flex items-center gap-2"
            >
              <span>Choose Line {slotIndex + 1} Number</span>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
                {availableNumbers.length} available
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-fg/60">
              Select a direct Nigerian business number for your deskphone.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface-elevated text-fg/70 transition-colors hover:bg-fg hover:text-surface"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search & Actions Bar */}
        <div className="flex flex-col gap-3 border-b border-line bg-surface-elevated/40 p-4 sm:p-5">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 h-4 w-4 text-fg/40" />
            <input
              ref={searchInputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search digits (e.g. 5122, 208, 00)..."
              className="h-11 w-full rounded-[10px] border border-line bg-surface-raised pl-10 pr-10 text-sm text-fg placeholder:text-fg/40 outline-none transition-colors focus:border-accent/60"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 text-fg/40 hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Quick Filters + Surprise Me */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFilterType("all")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  filterType === "all"
                    ? "bg-fg text-surface"
                    : "border border-line bg-surface-raised text-fg/70 hover:bg-surface-elevated"
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setFilterType("prefix208")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  filterType === "prefix208"
                    ? "bg-fg text-surface"
                    : "border border-line bg-surface-raised text-fg/70 hover:bg-surface-elevated"
                }`}
              >
                Prefix 208
              </button>
              <button
                type="button"
                onClick={() => setFilterType("patterns")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  filterType === "patterns"
                    ? "bg-fg text-surface"
                    : "border border-line bg-surface-raised text-fg/70 hover:bg-surface-elevated"
                }`}
              >
                Repeating / Pairs
              </button>
            </div>

            <button
              type="button"
              onClick={handleSurpriseMe}
              className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent transition-colors hover:bg-accent/20"
            >
              <Sparkles className="h-3 w-3" />
              Surprise me
            </button>
          </div>
        </div>

        {/* Numbers Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {filteredNumbers.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-elevated text-fg/40">
                <Search className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-fg">No numbers matched your search</p>
              <p className="max-w-[280px] text-xs text-fg/60">
                {query
                  ? `No available numbers contain "${query}". Try searching for fewer digits or clear your filters.`
                  : "No numbers in this filter category."}
              </p>
              {(query || filterType !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilterType("all");
                  }}
                  className="rounded-[8px] bg-surface-elevated border border-line px-3 py-1.5 text-xs font-medium text-fg hover:bg-fg hover:text-surface"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {filteredNumbers.map((item) => {
                const isSelected =
                  currentNumber === item.number || currentNumber === item.id;
                const isAssignedToOther =
                  otherSlotNumber === item.number || otherSlotNumber === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isAssignedToOther}
                    onClick={() => onSelect(item.number)}
                    className={`group relative flex items-center justify-between rounded-[12px] border p-3.5 text-left transition-all ${
                      isSelected
                        ? "border-accent bg-accent/15 ring-1 ring-accent text-accent"
                        : isAssignedToOther
                        ? "border-line/40 bg-surface-elevated/20 opacity-40 cursor-not-allowed"
                        : "border-line bg-surface-elevated/60 hover:border-accent/60 hover:bg-surface-elevated text-fg"
                    }`}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-[15px] sm:text-[16px] font-semibold tracking-tight">
                        {formatPhoneNumber(item.number)}
                      </span>
                      <span className="text-[11px] text-fg/50 flex items-center gap-1.5">
                        <span>🇳🇬 Direct Line</span>
                        {isAssignedToOther && (
                          <span className="text-accent/80 font-medium">
                            · Assigned to Line {slotIndex === 0 ? "2" : "1"}
                          </span>
                        )}
                      </span>
                    </div>

                    {isSelected ? (
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                    ) : !isAssignedToOther ? (
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-accent">
                        <ChevronRight className="h-4 w-4" />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-line bg-surface-raised px-5 py-3.5 sm:px-6">
          <span className="text-xs text-fg/50">
            Showing {filteredNumbers.length} of {availableNumbers.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-[8px] border border-line bg-surface-elevated px-4 py-2 text-xs font-semibold text-fg transition-colors hover:bg-fg hover:text-surface"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
