"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Delete,
  Headphones,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Radio,
  Volume2,
} from "lucide-react";

type CallState = "idle" | "connecting" | "active";

const KEYPAD: { digit: string; letters: string }[] = [
  { digit: "1", letters: "" },
  { digit: "2", letters: "ABC" },
  { digit: "3", letters: "DEF" },
  { digit: "4", letters: "GHI" },
  { digit: "5", letters: "JKL" },
  { digit: "6", letters: "MNO" },
  { digit: "7", letters: "PQRS" },
  { digit: "8", letters: "TUV" },
  { digit: "9", letters: "WXYZ" },
  { digit: "*", letters: "" },
  { digit: "0", letters: "+" },
  { digit: "#", letters: "" },
];

const QUICK_ROUTES = [
  { label: "Lagos HQ", number: "+234 1 888 0420" },
  { label: "Sales", number: "+234 1 888 0101" },
  { label: "Support", number: "+234 1 888 0102" },
];

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function HeroDeskphone({
  dark = false,
  onCallActiveChange,
}: {
  dark?: boolean;
  onCallActiveChange?: (active: boolean) => void;
}) {
  const [dialValue, setDialValue] = useState("+234 1 888 0420");
  const [callState, setCallState] = useState<CallState>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(true);
  const [handsetHovered, setHandsetHovered] = useState(false);
  const [lastPressed, setLastPressed] = useState<string | null>(null);

  const connectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    onCallActiveChange?.(callState !== "idle");
  }, [callState, onCallActiveChange]);

  useEffect(() => {
    if (callState !== "active") return;
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [callState]);

  useEffect(() => {
    return () => {
      if (connectTimerRef.current) clearTimeout(connectTimerRef.current);
    };
  }, []);

  const flashKey = (label: string) => {
    setLastPressed(label);
    setTimeout(() => {
      setLastPressed((cur) => (cur === label ? null : cur));
    }, 220);
  };

  const handleDigit = (digit: string) => {
    flashKey(digit);
    if (callState !== "idle") return;
    setDialValue((prev) => (prev.length >= 17 ? prev : prev + digit));
  };

  const handleBackspace = () => {
    if (callState !== "idle") return;
    setDialValue((prev) => prev.slice(0, -1));
  };

  const startCall = () => {
    if (!dialValue.trim()) return;
    if (connectTimerRef.current) clearTimeout(connectTimerRef.current);
    setElapsed(0);
    setMuted(false);
    setCallState("connecting");
    connectTimerRef.current = setTimeout(() => {
      setCallState("active");
    }, 1100);
  };

  const endCall = () => {
    if (connectTimerRef.current) clearTimeout(connectTimerRef.current);
    setCallState("idle");
    setElapsed(0);
    setMuted(false);
  };

  const activeRoute = QUICK_ROUTES.find((r) => r.number === dialValue);
  const handsetLifted = handsetHovered || callState !== "idle";

  return (
    <div className="relative mx-auto w-full max-w-[440px] select-none">
      {/* Grounded 2.5D Desk Shadow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-4 left-6 right-6 h-10 rounded-full blur-2xl ${
          dark ? "bg-black/80" : "bg-[#26172E]/25"
        }`}
      />

      {/* 2.5D Hardware Deskphone Chassis */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        className={`relative rounded-[28px] border-2 p-4 sm:p-5 ${
          dark
            ? "border-white/15 bg-[#16181F] shadow-[0_24px_0_#0A0B0E,0_36px_70px_rgba(0,0,0,0.75)]"
            : "border-[#161719] bg-[#FFFFFF] shadow-[0_14px_0_#26172E,0_30px_60px_rgba(38,23,46,0.22)]"
        }`}>
        {/* Top Hardware Bezel Strip */}
        <div className="mb-3.5 flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF9C4B]" />
            <span
              className={`font-display text-xs font-extrabold tracking-tight ${
                dark ? "text-white" : "text-[#161719]"
              }`}>
              GRAMVOICE
            </span>
            <span className="rounded-md bg-[#0C513F] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
              PRO-1
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold">
            <span
              className={`h-2 w-2 rounded-full ${
                callState === "active"
                  ? "animate-pulse bg-[#34D399]"
                  : "bg-[#047857]"
              }`}
            />
            <span className={dark ? "text-white/70" : "text-[#047857]"}>
              {callState === "active" ? "HD VOICE" : "SIP READY"}
            </span>
          </div>
        </div>

        {/* Main Hardware Body: Left Handset + Right Screen & Keypad */}
        <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
          {/* Left: Playable Lifted Handset */}
          <div className="relative col-span-4 flex flex-col items-center justify-between">
            {/* Ring-wave pulses when handset is lifted or connecting */}
            <AnimatePresence>
              {handsetLifted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={{ opacity: [0.65, 0], scale: [0.85, 1.35] }}
                  exit={{ opacity: 0 }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.4,
                    ease: "easeOut",
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-1/2 h-14 w-14 -translate-x-1/2 rounded-full border-2 border-[#FF9C4B]"
                />
              )}
            </AnimatePresence>

            {/* Handset Cradle */}
            <div
              className={`relative flex h-full w-full flex-col items-center justify-center rounded-2xl p-2 ${
                dark ? "bg-[#0B0C10]" : "bg-[#FAF6F3]"
              }`}>
              {/* Sculpted Orange Handset */}
              <motion.button
                type="button"
                aria-label={
                  callState === "idle"
                    ? "Lift handset to test call"
                    : "Place handset down to end call"
                }
                onHoverStart={() => setHandsetHovered(true)}
                onHoverEnd={() => setHandsetHovered(false)}
                onClick={() => (callState === "idle" ? startCall() : endCall())}
                animate={
                  handsetLifted
                    ? { y: -12, rotate: -6, scale: 1.04 }
                    : { y: 0, rotate: 0, scale: 1 }
                }
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="relative flex h-[220px] w-full max-w-[82px] cursor-pointer flex-col items-center justify-between rounded-[26px] border-2 border-[#161719] bg-gradient-to-b from-[#FFAD66] via-[#FF9C4B] to-[#E88A3F] p-2.5 shadow-[0_10px_20px_rgba(209,120,51,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C513F]">
                {/* Earpiece grille */}
                <div className="flex flex-col items-center gap-1 pt-1">
                  <span className="h-1 w-7 rounded-full bg-[#161719]/25" />
                  <span className="h-1 w-5 rounded-full bg-[#161719]/25" />
                </div>

                {/* Vertical Brand Stamp */}
                <span className="origin-center -rotate-90 whitespace-nowrap font-display text-[11px] font-extrabold tracking-widest text-[#161719]/45">
                  DESKPHONE
                </span>

                {/* Mic grille */}
                <div className="flex flex-col items-center gap-1 pb-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#161719]/35" />
                  <span className="h-1 w-6 rounded-full bg-[#161719]/25" />
                </div>
              </motion.button>

              <span
                className={`mt-2 text-center font-mono text-[10px] font-semibold ${
                  dark ? "text-white/55" : "text-[#67676A]"
                }`}>
                {handsetLifted ? "Handset lifted" : "Hover or tap"}
              </span>
            </div>
          </div>

          {/* Right: Smart LCD Screen + Physical Keypad */}
          <div className="col-span-8 flex flex-col gap-3">
            {/* Smart Mini-Display LCD */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#161719] bg-[#111216] p-3 text-white shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)]">
              <div className="mb-1 flex items-center justify-between text-[10px]">
                <span className="inline-flex items-center gap-1 font-mono text-[#34D399]">
                  <Radio className="h-3 w-3" />
                  {callState === "idle"
                    ? activeRoute
                      ? activeRoute.label
                      : "Line 1"
                    : callState === "connecting"
                      ? "Connecting to Lagos HQ..."
                      : muted
                        ? "Mic Muted"
                        : "Crystal HD Voice Active"}
                </span>
                <span className="font-mono tabular-nums text-[#FF9C4B]">
                  {callState === "active"
                    ? formatTimer(elapsed)
                    : callState === "connecting"
                      ? "Dialing"
                      : "Ready"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-1.5">
                <span className="truncate font-mono text-base font-semibold tracking-tight text-white sm:text-lg">
                  {dialValue || "Enter number"}
                </span>
                {callState === "idle" && dialValue.length > 0 && (
                  <button
                    type="button"
                    aria-label="Backspace digit"
                    onClick={handleBackspace}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white active:scale-90">
                    <Delete className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Live Audio Visualizer */}
              <div className="mt-2.5 flex h-5 items-end justify-between border-t border-white/10 pt-2">
                <div className="flex items-end gap-1" aria-hidden="true">
                  {[8, 14, 10, 16, 9, 15, 11, 13, 8].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={
                        callState === "active" && !muted
                          ? { height: [4, h, 6, h - 2, 4] }
                          : { height: 4 }
                      }
                      transition={
                        callState === "active" && !muted
                          ? {
                              repeat: Infinity,
                              duration: 0.75,
                              delay: i * 0.08,
                              ease: "easeInOut",
                            }
                          : { duration: 0.2 }
                      }
                      className={`w-1 rounded-full ${
                        callState === "active" && !muted
                          ? "bg-[#FF9C4B]"
                          : "bg-white/20"
                      }`}
                      style={{ height: 4 }}
                    />
                  ))}
                </div>
                <span className="font-mono text-[9px] text-white/50">
                  {speaker ? "SPK" : "HND"} • G.722
                </span>
              </div>
            </div>

            {/* Quick Route Chips */}
            <div className="flex flex-wrap gap-1.5">
              {QUICK_ROUTES.map((route) => {
                const selected = dialValue === route.number;
                return (
                  <button
                    key={route.label}
                    type="button"
                    disabled={callState !== "idle"}
                    onClick={() => setDialValue(route.number)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all active:scale-95 disabled:opacity-50 ${
                      selected
                        ? "bg-[#0C513F] text-white"
                        : dark
                          ? "bg-white/10 text-white/80 hover:bg-white/15"
                          : "bg-[#FAF6F3] text-[#161719] ring-1 ring-[#E4DFDA] hover:bg-[#FF9C4B]/15"
                    }`}>
                    {route.label}
                  </button>
                );
              })}
            </div>

            {/* Physical 3x4 Tactile Keypad */}
            <div className="grid grid-cols-3 gap-1.5">
              {KEYPAD.map(({ digit, letters }) => {
                const pressed = lastPressed === digit;
                return (
                  <motion.button
                    key={digit}
                    type="button"
                    whileTap={{ y: 2, scale: 0.96 }}
                    onClick={() => handleDigit(digit)}
                    className={`flex h-9 flex-col items-center justify-center rounded-xl border text-center transition-colors ${
                      pressed
                        ? "border-[#FF9C4B] bg-[#FF9C4B] text-[#161719]"
                        : dark
                          ? "border-white/10 bg-[#22252E] text-white shadow-[0_2px_0_#090A0D] hover:bg-[#2B2F3A]"
                          : "border-[#E4DFDA] bg-[#FAF6F3] text-[#161719] shadow-[0_2px_0_#D0CAC4] hover:bg-white"
                    }`}>
                    <span className="font-mono text-xs font-bold leading-none">
                      {digit}
                    </span>
                    {letters && (
                      <span className="mt-0.5 text-[7px] font-semibold tracking-wider opacity-55">
                        {letters}
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Bottom Hardware Controls: Mute, Call/End, Speaker */}
            <div className="grid grid-cols-4 gap-1.5 pt-0.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute microphone" : "Mute microphone"}
                className={`flex h-10 items-center justify-center rounded-xl border transition-colors ${
                  muted
                    ? "border-[#26172E] bg-[#26172E] text-white"
                    : dark
                      ? "border-white/10 bg-[#22252E] text-white/80 hover:bg-[#2B2F3A]"
                      : "border-[#E4DFDA] bg-[#FAF6F3] text-[#161719] hover:bg-white"
                }`}>
                {muted ? (
                  <MicOff className="h-4 w-4" />
                ) : (
                  <Mic className="h-4 w-4" />
                )}
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => (callState === "idle" ? startCall() : endCall())}
                className={`col-span-2 flex h-10 items-center justify-center gap-1.5 rounded-xl border-2 border-[#161719] text-xs font-extrabold transition-colors ${
                  callState === "idle"
                    ? "bg-[#0C513F] text-white hover:bg-[#093e30]"
                    : "bg-[#EF4444] text-white hover:bg-[#dc2626]"
                }`}>
                {callState === "idle" ? (
                  <>
                    <Phone className="h-3.5 w-3.5" />
                    Call
                  </>
                ) : (
                  <>
                    <PhoneOff className="h-3.5 w-3.5" />
                    End
                  </>
                )}
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setSpeaker((s) => !s)}
                aria-label={
                  speaker ? "Switch to handset" : "Switch to speakerphone"
                }
                className={`flex h-10 items-center justify-center rounded-xl border transition-colors ${
                  speaker
                    ? "border-[#FF9C4B] bg-[#FF9C4B]/20 text-[#A85F28] dark:text-[#FF9C4B]"
                    : dark
                      ? "border-white/10 bg-[#22252E] text-white/80 hover:bg-[#2B2F3A]"
                      : "border-[#E4DFDA] bg-[#FAF6F3] text-[#161719] hover:bg-white"
                }`}>
                {speaker ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <Headphones className="h-4 w-4" />
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
