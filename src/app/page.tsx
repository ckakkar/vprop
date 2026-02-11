"use client";

import { useState, useCallback, useEffect, useLayoutEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const GhostCursor = dynamic(() => import("@/components/GhostCursor"), { ssr: false });

const CUTE_MESSAGES = [
  "Are you sure? 🥺",
  "Pretty please?",
  "I'll make you pancakes every Sunday!",
  "Think about it... 💕",
  "You're breaking my heart (say yes!)",
  "The button is shrinking... just like my hope... 😭",
  "Okay okay, one more try? 💖",
  "Yes is right there! 👉",
  "I made this whole website for you!",
  "Say yes and I'll never let you go 💕",
  "Pleeease? 🥹",
  "You know you want to...",
  "I'm not giving up! 💪",
  "Yes would make me the happiest person ever",
  "Last chance... (jk I'll keep asking) 💗",
];

const RUN_AWAY_THRESHOLD = 140;
const RUN_AWAY_STRENGTH = 28;
const NO_SHRINK_PER_CLICK = 0.1;
const CLICKS_TO_DISAPPEAR = 10;

const FALLBACK_GIF = "https://media.giphy.com/media/26u4cqiYb30kAQ0e4/giphy.gif";
const SUCCESS_GIF = "https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif";

export default function ValentinePage() {
  const [answered, setAnswered] = useState<"yes" | "no" | null>(null);
  const [noClicks, setNoClicks] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [mainGifError, setMainGifError] = useState(false);
  const [successGifError, setSuccessGifError] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const yesButtonRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const updateNoButtonPosition = useCallback(() => {
    if (typeof window === "undefined") return;
    const yesEl = yesButtonRef.current;
    if (yesEl) {
      const rect = yesEl.getBoundingClientRect();
      setNoButtonPos({
        x: rect.right + 24,
        y: rect.top + rect.height / 2,
      });
    } else {
      setNoButtonPos({
        x: window.innerWidth * 0.6,
        y: window.innerHeight / 2,
      });
    }
  }, []);

  const setYesButtonRef = useCallback(
    (el: HTMLDivElement | null) => {
      (yesButtonRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
      if (el && typeof window !== "undefined" && window.innerWidth >= 768) {
        updateNoButtonPosition();
      }
    },
    [updateNoButtonPosition]
  );

  useLayoutEffect(() => {
    if (isMobile || answered !== null) return;
    updateNoButtonPosition();
    const raf = requestAnimationFrame(() => updateNoButtonPosition());
    const t = setTimeout(updateNoButtonPosition, 100);
    const onResize = () => updateNoButtonPosition();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, [isMobile, answered, updateNoButtonPosition]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isMobile || answered !== null) return;
      const btnCenterX = noButtonPos.x;
      const btnCenterY = noButtonPos.y;
      const dx = e.clientX - btnCenterX;
      const dy = e.clientY - btnCenterY;
      const dist = Math.hypot(dx, dy);
      if (dist < RUN_AWAY_THRESHOLD && dist > 0) {
        const nx = dx / dist;
        const ny = dy / dist;
        const padding = Math.min(60, window.innerWidth * 0.08, window.innerHeight * 0.08);
        setNoButtonPos((prev) => ({
          x: Math.max(padding, Math.min(window.innerWidth - padding, prev.x + nx * RUN_AWAY_STRENGTH)),
          y: Math.max(padding, Math.min(window.innerHeight - padding, prev.y + ny * RUN_AWAY_STRENGTH)),
        }));
      }
    },
    [isMobile, answered, noButtonPos.x, noButtonPos.y]
  );

  const noScale = Math.max(0, 1 - noClicks * NO_SHRINK_PER_CLICK);
  const noButtonGone = noClicks >= CLICKS_TO_DISAPPEAR;
  const currentMessage = CUTE_MESSAGES[Math.min(noClicks, CUTE_MESSAGES.length - 1)];

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden overflow-y-auto bg-linear-to-br from-rose-950 via-pink-950 to-fuchsia-950">
      {/* Content first in DOM so it's on top; backgrounds use negative z-index to sit behind */}
      <main
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative flex min-h-dvh w-full flex-col items-center justify-center px-4 py-8 text-center sm:px-6 sm:py-12"
        style={{
          zIndex: 1,
          isolation: "isolate",
          paddingLeft: "max(1rem, env(safe-area-inset-left))",
          paddingRight: "max(1rem, env(safe-area-inset-right))",
          paddingTop: "max(2rem, env(safe-area-inset-top))",
          paddingBottom: "max(2rem, env(safe-area-inset-bottom))",
        }}
      >
        <AnimatePresence mode="wait">
          {answered === null ? (
            <motion.div
              key="question"
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-lg min-w-0 max-[480px]:max-w-[calc(100vw-2rem)]"
              style={{ isolation: "isolate" }}
            >
              <Card
                role="dialog"
                aria-labelledby="valentine-question"
                aria-describedby="valentine-description"
                className={cn(
                  "overflow-hidden border-2 border-white/40 bg-rose-950/95 shadow-2xl shadow-black/30 backdrop-blur-xl",
                  "rounded-2xl py-6"
                )}
              >
                <CardHeader className="items-center justify-items-center space-y-2 pb-2 text-center sm:space-y-3">
                  <Badge
                    variant="secondary"
                    className="border-pink-400/40 bg-pink-500/20 text-pink-100 hover:bg-pink-500/30"
                  >
                    For you 💕
                  </Badge>
                  <motion.div
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ repeat: Infinity, duration: 2.5 }}
                    className="mx-auto rounded-xl bg-white/5 p-1 ring-1 ring-white/10"
                  >
                    {mainGifError ? (
                      <div
                        className="flex h-28 w-28 items-center justify-center rounded-lg bg-pink-500/20 min-[380px]:h-32 min-[380px]:w-32 sm:h-40 sm:w-40 md:h-44 md:w-44"
                        aria-hidden
                      >
                        <span className="text-4xl">💕</span>
                      </div>
                    ) : (
                      <img
                        src={FALLBACK_GIF}
                        alt="Cute love"
                        className="h-28 w-28 rounded-lg object-cover min-[380px]:h-32 min-[380px]:w-32 sm:h-40 sm:w-40 md:h-44 md:w-44"
                        onError={() => setMainGifError(true)}
                      />
                    )}
                  </motion.div>
                  <CardTitle id="valentine-question" className="font-serif text-2xl font-bold tracking-tight text-white drop-shadow-md min-[380px]:text-3xl sm:text-4xl md:text-5xl">
                    Will you be my Valentine?
                  </CardTitle>
                  <CardDescription id="valentine-description" className="text-sm text-pink-200/95 min-[380px]:text-base sm:text-lg">
                    I made this just for you
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-4 pb-2 sm:px-6">
                  {isMobile && noClicks > 0 && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-2 text-center text-sm text-pink-200"
                    >
                      {currentMessage}
                    </motion.p>
                  )}
                </CardContent>
                <CardFooter className="relative flex min-h-28 flex-col items-center justify-center gap-3 px-4 sm:flex-row sm:gap-6 sm:px-6">
                  <motion.div ref={setYesButtonRef} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      size="lg"
                      onClick={() => setAnswered("yes")}
                      className={cn(
                        "min-h-[44px] min-w-[44px] rounded-2xl bg-linear-to-r from-rose-500 to-pink-500 px-6 py-4 font-semibold text-white shadow-xl shadow-rose-500/30 sm:px-8 sm:py-5",
                        "hover:from-rose-400 hover:to-pink-400 focus-visible:ring-rose-400/50"
                      )}
                    >
                      <Heart className="size-5 shrink-0 fill-current" />
                      Yes!
                    </Button>
                  </motion.div>
                  {isMobile ? (
                    noButtonGone ? (
                      <p className="text-center text-sm text-pink-200/90">
                        The No button ran away... say Yes! 💕
                      </p>
                    ) : (
                      <motion.div
                        style={{ transform: `scale(${noScale})` }}
                        initial={false}
                        animate={{ opacity: noScale > 0.01 ? 1 : 0 }}
                        transition={{ duration: 0.2 }}
                        whileTap={{ scale: noScale * 0.95 }}
                      >
                        <Button
                          ref={noButtonRef}
                          variant="outline"
                          size="lg"
                          onClick={() => setNoClicks((c) => c + 1)}
                          className={cn(
                            "min-h-[44px] min-w-[44px] touch-manipulation rounded-2xl border-2 border-pink-400/60 bg-white/15 px-5 text-pink-100 sm:px-6",
                            "hover:bg-white/25 focus-visible:ring-pink-400/40"
                          )}
                        >
                          No
                        </Button>
                      </motion.div>
                    )
                  ) : (
                    <div className="h-12 w-20 shrink-0 sm:w-24" aria-hidden />
                  )}
                  {!isMobile && answered === null && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          ref={noButtonRef}
                          variant="outline"
                          size="lg"
                          style={{
                            position: "fixed",
                            left: noButtonPos.x,
                            top: noButtonPos.y,
                            transform: "translate(-50%, -50%)",
                            zIndex: 110,
                          }}
                          className={cn(
                            "min-h-[44px] min-w-[44px] rounded-2xl border-2 border-pink-400/60 bg-white/15 px-5 text-pink-100 sm:px-6",
                            "hover:bg-white/25 focus-visible:ring-pink-400/40"
                          )}
                        >
                          No
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        className="border-white/20 bg-rose-900/95 text-pink-100 backdrop-blur-sm"
                      >
                        Think you can catch me? 😏
                      </TooltipContent>
                    </Tooltip>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              className="relative z-10 w-full max-w-md min-w-0 max-[480px]:max-w-[calc(100vw-2rem)]"
            >
              <Card
                className={cn(
                  "overflow-hidden border border-white/20 bg-white/10 shadow-2xl shadow-rose-950/30 backdrop-blur-xl",
                  "rounded-2xl py-4 sm:py-6"
                )}
              >
                <CardHeader className="items-center justify-items-center space-y-3 pb-2 text-center sm:space-y-4">
                  <Badge
                    variant="secondary"
                    className="border-emerald-400/40 bg-emerald-500/20 text-emerald-100 hover:bg-emerald-500/30"
                  >
                    You said yes! 💖
                  </Badge>
                  <motion.div
                    initial={{ rotate: -10 }}
                    animate={{ rotate: 0 }}
                    transition={{ type: "spring", damping: 12 }}
                    className="mx-auto rounded-xl bg-white/5 p-1 ring-1 ring-white/10"
                  >
                    {successGifError ? (
                      <div
                        className="flex h-36 w-36 items-center justify-center rounded-lg bg-emerald-500/20 min-[380px]:h-40 min-[380px]:w-40 sm:h-48 sm:w-48 md:h-56 md:w-56"
                        aria-hidden
                      >
                        <span className="text-5xl">💖</span>
                      </div>
                    ) : (
                      <img
                        src={SUCCESS_GIF}
                        alt="Happy"
                        className="h-36 w-36 rounded-lg object-cover min-[380px]:h-40 min-[380px]:w-40 sm:h-48 sm:w-48 md:h-56 md:w-56"
                        onError={() => setSuccessGifError(true)}
                      />
                    )}
                  </motion.div>
                  <CardTitle className="flex flex-wrap items-center justify-center gap-2 font-serif text-2xl font-bold text-white drop-shadow-md min-[380px]:text-3xl sm:text-4xl">
                    <Sparkles className="size-6 shrink-0 text-yellow-300 min-[380px]:size-8" />
                    Yay! Best day ever!
                  </CardTitle>
                  <CardDescription className="text-base text-pink-200 sm:text-lg">
                    You just made me the happiest person 💖
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <div className="pointer-events-none absolute inset-0 min-h-dvh bg-linear-to-b from-transparent via-transparent to-rose-950/50" style={{ zIndex: -1 }} aria-hidden />
      <div className="absolute inset-0 min-h-dvh" style={{ zIndex: -2 }} aria-hidden>
        <GhostCursor
          color="#f472b6"
          brightness={1.15}
          edgeIntensity={0}
          trailLength={40}
          inertia={0.5}
          grainIntensity={0.03}
          bloomStrength={0.08}
          bloomRadius={1}
          bloomThreshold={0.02}
          fadeDelayMs={800}
          fadeDurationMs={1200}
          scaleMultiplier={1.5}
          zIndex={0}
        />
      </div>
    </div>
  );
}
