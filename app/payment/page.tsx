"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, Lock, CheckCircle, Play, X } from "lucide-react";
import { BrutalCard, BrutalCardHeader, BrutalCardBody } from "@/components/ui/brutal-card";
import { BrutalButton } from "@/components/ui/brutal-button";
import { BrutalInput, BrutalTextarea } from "@/components/ui/brutal-input";
import { PinInput } from "@/components/ui/pin-input";

type State = "prompt" | "quote" | "processing" | "security" | "success";

const STEPS = [
  "Locking Naira Rate...",
  "Converting ₦35,000 to $20.00 USD...",
  "Instantiating Secure Virtual Agent Card...",
  "Provisioning card credentials...",
  "Finalising secure handshake...",
];

export default function PaymentWizard() {
  const [state, setState] = useState<State>("prompt");
  const [prompt, setPrompt] = useState("");
  const [url, setUrl] = useState("");
  const [pin, setPin] = useState("");
  const [stepIndex, setStepIndex] = useState(0);
  const [processingDone, setProcessingDone] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const goToQuote = useCallback(() => {
    setState("quote");
  }, []);

  const abort = useCallback(() => {
    setState("prompt");
    setPrompt("");
    setUrl("");
    setPin("");
    setStepIndex(0);
    setProcessingDone(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
  }, []);

  const startProcessing = useCallback(() => {
    setState("processing");
    setStepIndex(0);
    setProcessingDone(false);
    intervalRef.current = window.setInterval(() => {
      setStepIndex((i) => {
        if (i >= STEPS.length - 1) {
          setProcessingDone(true);
          if (intervalRef.current) clearInterval(intervalRef.current);
          intervalRef.current = null;
          return i;
        }
        return i + 1;
      });
    }, 900);
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const approveDebit = useCallback(() => {
    setState("success");
  }, []);

  const returnToMerchant = useCallback(() => {
    window.location.href = "https://example.com/dashboard";
    abort();
  }, [abort]);

  const isDisabled = state === "processing" || state === "security" || state === "success";

  return (
    <div className="min-h-screen w-full font-sans selection:bg-cleva-ochre selection:text-cleva-black">
      {state === "prompt" && (
        <div className="bg-cleva-canvas min-h-screen w-full flex items-center justify-center px-6">
          <BrutalCard className="w-full max-w-3xl shadow-brutal-lg">
            <BrutalCardHeader className="bg-cleva-canvas text-cleva-black border-b-0 -mx-4 -mt-4 mb-6 p-0">
              <h2 className="text-3xl font-black text-cleva-black uppercase tracking-wider mb-1">
                Cleva AI Payment
              </h2>
              <p className="text-sm font-black text-cleva-black/70 uppercase tracking-wider">
                Prompt-to-payment engine
              </p>
            </BrutalCardHeader>
            <BrutalCardBody className="p-6 pt-0">
              <p className="text-base font-black text-cleva-black mb-6 uppercase tracking-wider">
                Tell Cleva what to pay
              </p>

              <div className="space-y-4">
                <label className="block text-xs font-black text-cleva-black uppercase tracking-wider mb-1.5">
                  Payment Prompt
                </label>
                <BrutalTextarea
                  rows={4}
                  placeholder="e.g. Pay for my OpenAI subscription"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  disabled={isDisabled}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-black text-cleva-black uppercase tracking-wider mb-1.5">
                  Checkout URL (optional)
                </label>
                <BrutalInput
                  placeholder="Paste the foreign checkout URL here..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={isDisabled}
                />
              </div>

              <div className="mt-8 flex items-center gap-4">
                <BrutalButton
                  variant="ochre"
                  size="lg"
                  onClick={goToQuote}
                  disabled={!prompt.trim() || isDisabled}
                  aria-label="Analyse payment link"
                >
                  <Play className="h-5 w-5 shrink-0" /> ANALYSE PAYMENT LINK
                </BrutalButton>
              </div>
            </BrutalCardBody>
          </BrutalCard>
        </div>
      )}

      {state === "quote" && (
        <div className="bg-cleva-canvas min-h-screen w-full flex items-center justify-center px-6">
          <BrutalCard className="w-full max-w-lg shadow-brutal-lg">
            <BrutalCardHeader>
              <h2 className="text-xl font-black text-white uppercase tracking-wider">
                AI Quote Generation
              </h2>
            </BrutalCardHeader>
            <BrutalCardBody className="p-6 pt-0 space-y-4">
              <div className="border-brutal p-4 bg-white rounded-none">
                <span className="text-xs font-black text-fg/50 block uppercase font-sans tracking-wider">
                  Merchant Cost
                </span>
                <span className="font-cleva-mono text-4xl font-black text-cleva-black">$20.00 USD</span>
              </div>

              <div className="border-brutal p-4 bg-[#1B3B6F]/5 rounded-none flex justify-between items-center">
                <span className="text-xs font-black text-cleva-black uppercase font-sans tracking-wider">
                  Cleva AI Exchange FX Rate
                </span>
                <span className="text-sm font-black bg-white px-2 py-1 border-brutal">
                  $1 = ₦1,750.00
                </span>
              </div>

              <div className="border-brutal p-4 bg-[#D58737]/10 rounded-none">
                <span className="text-xs text-gray-500 block uppercase font-sans font-black tracking-wider">
                  Total Naira Settlement
                </span>
                <span className="text-5xl font-black text-cleva-black">₦35,000.00</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <BrutalButton
                  variant="white"
                  size="lg"
                  onClick={abort}
                  disabled={isDisabled}
                >
                  ABORT TRANSACTION
                </BrutalButton>
                <BrutalButton
                  variant="ochre"
                  size="lg"
                  onClick={startProcessing}
                  disabled={isDisabled}
                >
                  CONFIRM &amp; CONVERT
                </BrutalButton>
              </div>
            </BrutalCardBody>
          </BrutalCard>
        </div>
      )}

      {state === "processing" && (
        <div className="bg-white min-h-screen w-full flex">
          <div className="w-[45%] border-r-brutal border-b-0 border-t-0 border-l-0 p-8 flex flex-col justify-between min-h-[70vh]">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="font-cleva-mono text-lg font-black text-cleva-black shrink-0">[✓]</span>
                <span className="font-cleva-mono text-lg font-black text-cleva-black">Locking Naira Rate...</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-cleva-mono text-lg font-black text-cleva-black shrink-0">[✓]</span>
                <span className="font-cleva-mono text-lg font-black text-cleva-black">
                  Converting ₦35,000 to $20.00 USD...
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-cleva-mono text-lg font-black text-cleva-black shrink-0">
                  {stepIndex >= 2 ? "[✓]" : "[...]"}
                </span>
                <span className="font-cleva-mono text-lg font-black text-cleva-black">
                  Instantiating Secure Virtual Agent Card...
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-cleva-mono text-lg font-black text-cleva-black shrink-0">
                  {stepIndex >= 3 ? "[✓]" : "[...]"}
                </span>
                <span className="font-cleva-mono text-lg font-black text-cleva-black">
                  Provisioning card credentials...
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-cleva-mono text-lg font-black text-cleva-black shrink-0">
                  {stepIndex >= 4 ? "[✓]" : "[...]"}
                </span>
                <span className="font-cleva-mono text-lg font-black text-cleva-black">
                  Finalising secure handshake...
                </span>
              </div>
            </div>
            <div>
              <BrutalButton
                variant="ochre"
                size="md"
                onClick={abort}
                disabled={!processingDone}
                className="w-full"
              >
                <X className="h-4 w-4 shrink-0 mr-2" /> CANCEL AUTOMATION
              </BrutalButton>
            </div>
          </div>

          <div className="w-[55%] bg-cleva-canvas flex items-center justify-center p-8 relative overflow-hidden">
            <div
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                processingDone ? "opacity-100" : "opacity-0"
              }`}
            >
              <BrutalCard className="w-[260px] h-[160px] shadow-brutal-lg relative overflow-hidden">
                {/* Card face */}
                <div className="absolute inset-0 bg-[#1B3B6F]/5 border-brutal p-4 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-black text-cleva-black/60 uppercase tracking-wider">
                      CLEVA AI
                    </span>
                    <Lock className="h-4 w-4 text-cleva-black/60" />
                  </div>
                  <div className="mt-auto mb-2">
                    <span className="text-xs font-black text-cleva-black/40 uppercase tracking-wider">
                      Virtual Agent Card
                    </span>
                    <div className="font-cleva-mono text-2xl font-black text-cleva-black mt-1">
                      •••• •••• •••• 4242
                    </div>
                  </div>
                </div>
                {/* Animated loading pattern over card */}
                {!processingDone && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                    <div className="font-cleva-mono text-2xl font-black text-cleva-black animate-pulse">
                      LOADING CARD…
                    </div>
                  </div>
                )}
              </BrutalCard>
            </div>
          </div>
        </div>
      )}

      {state === "security" && (
        <div className="bg-[#0A0A0A]/90 min-h-screen w-full flex items-center justify-center px-6 backdrop-blur-sm">
          <BrutalCard className="w-full max-w-md shadow-brutal-lg" style={{ backgroundColor: "#010101" }}>
            <BrutalCardBody className="p-8 text-center space-y-6">
              <Lock className="h-10 w-10 mx-auto text-cleva-ochre shadow-brutal-lg p-3 bg-white rounded-none" />
              <h3 className="text-xl font-black text-white uppercase tracking-wider">
                Authorize Final Debit
              </h3>
              <p className="text-sm font-black text-white/80 uppercase tracking-wider leading-relaxed">
                Cleva AI is ready to inject card details into the checkout terminal. Authorize final debit?
              </p>
              <PinInput value={pin} onChange={setPin} disabled={isDisabled} />
              <div className="mt-4">
                <BrutalButton
                  variant="ochre"
                  size="lg"
                  onClick={approveDebit}
                  disabled={pin.length < 4 || isDisabled}
                  className="w-full"
                >
                  <CheckCircle className="h-5 w-5 shrink-0 mr-2" /> APPROVE DEBIT &amp; EXECUTE PAY
                </BrutalButton>
              </div>
              <BrutalButton
                variant="white"
                size="md"
                onClick={abort}
                disabled={isDisabled}
                className="mt-3 w-full"
              >
                CANCEL &amp; RETURN
              </BrutalButton>
            </BrutalCardBody>
          </BrutalCard>
        </div>
      )}

      {state === "success" && (
        <div className="bg-cleva-green min-h-screen w-full flex items-center justify-center px-6">
          <BrutalCard className="w-full max-w-lg shadow-brutal-lg text-cleva-black">
            <BrutalCardBody className="p-10 text-center space-y-6">
              <div className="text-6xl font-black mb-2">PAYMENT EXECUTED SUCCESSFULLY</div>
              <p className="text-sm font-black text-cleva-black/80 uppercase tracking-wider">
                Your virtual agent card has been debited and the merchant terminal authorised.
              </p>

              <BrutalCard className="shadow-brutal-sm border-b-0 border-t-0 border-r-0 border-l-0 p-6" style={{ backgroundColor: "#FFFFFF" }}>
                <h4 className="text-sm font-black text-cleva-black uppercase tracking-wider mb-4 border-b-2 border-cleva-black pb-2 inline-block w-auto">
                  Transaction Summary
                </h4>
                <div className="text-left space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="font-black text-cleva-black/60 uppercase tracking-wider">Merchant</span>
                    <span className="font-cleva-mono font-black text-cleva-black">OpenAI — ChatGPT Plus</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-black text-cleva-black/60 uppercase tracking-wider">Amount</span>
                    <span className="font-cleva-mono font-black text-cleva-black">$20.00 USD</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-black text-cleva-black/60 uppercase tracking-wider">Debited</span>
                    <span className="font-cleva-mono font-black text-cleva-black">₦35,000.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-black text-cleva-black/60 uppercase tracking-wider">Card Token</span>
                    <span className="font-cleva-mono font-black text-cleva-black">cleva_vc_4242_8x9m</span>
                  </div>
                </div>
              </BrutalCard>

              <BrutalButton
                variant="ochre"
                size="lg"
                onClick={returnToMerchant}
                className="w-full shadow-brutal-lg"
              >
                <ArrowRight className="h-5 w-5 shrink-0 mr-2" /> RETURN TO MERCHANT PLATFORM
              </BrutalButton>
            </BrutalCardBody>
          </BrutalCard>
        </div>
      )}
    </div>
  );
}
