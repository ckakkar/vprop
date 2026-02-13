"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VALENTINE_QUIZ_QUESTIONS, pickRoundQuestions, ROUND_SIZE, type QuizQuestion } from "@/data/valentine-quiz";

const GhostCursor = dynamic(() => import("@/components/GhostCursor"), { ssr: false });

const CUTE_MESSAGES = [
  "Baby Pease? 🥺",
  "Maa press yes already, please?",
  "I'll send you a dick pick",
  "Think about it... 💕",
  "You're breaking my heart (say yes!)",
  "The button is shrinking... just like my cock in cold... 😭",
  "Okay okay, one more try? 💖",
  "Yes is right there! 👉",
  "I made this whole website for you!",
  "Say no again and I'll start gambling addictioin",
  "Peeease? 🥹",
  "You know you want to...",
  "I'm not giving up! 💪",
  "Yes would make me the happiest person ever",
  "Last chance... (jk I'll keep asking) 💗",
];

const NO_SHRINK_PER_CLICK = 0.1;
const CLICKS_TO_DISAPPEAR = 10;


// Media from public folder: add valentine.mov and success.mov (looping videos) to /public
const VALENTINE_VIDEO = "/valentine.mov";
const SUCCESS_VIDEO = "/success.mov";


export default function ValentinePage() {
  const [showHome, setShowHome] = useState(true);
  const [quizPassed, setQuizPassed] = useState(false);
  const [currentQuestions, setCurrentQuestions] = useState<QuizQuestion[]>(() =>
    pickRoundQuestions(VALENTINE_QUIZ_QUESTIONS)
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showWrongFeedback, setShowWrongFeedback] = useState(false);
  const [showPassedPopup, setShowPassedPopup] = useState(false);

  const [answered, setAnswered] = useState<"yes" | "no" | null>(null);
  const [noClicks, setNoClicks] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mainVideoError, setMainVideoError] = useState(false);
  const [successVideoError, setSuccessVideoError] = useState(false);
  const yesButtonRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const resetQuiz = useCallback(() => {
    setCurrentQuestions(pickRoundQuestions(VALENTINE_QUIZ_QUESTIONS));
    setCurrentQuestionIndex(0);
    setShowWrongFeedback(false);
  }, []);

  const onQuizAnswer = useCallback(
    (selectedIndex: number) => {
      const q = currentQuestions[currentQuestionIndex];
      if (q.correctIndex === selectedIndex) {
        if (currentQuestionIndex + 1 >= ROUND_SIZE) {
          setShowPassedPopup(true);
        } else {
          setCurrentQuestionIndex((i) => i + 1);
        }
      } else {
        setShowWrongFeedback(true);
      }
    },
    [currentQuestions, currentQuestionIndex, resetQuiz]
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);




  const noScale = Math.max(0, 1 - noClicks * NO_SHRINK_PER_CLICK);
  const noButtonGone = noClicks >= CLICKS_TO_DISAPPEAR;
  const currentMessage = CUTE_MESSAGES[Math.min(noClicks, CUTE_MESSAGES.length - 1)];

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden overflow-y-auto bg-linear-to-br from-rose-950 via-pink-950 to-fuchsia-950">
      {/* Content first in DOM so it's on top; backgrounds use negative z-index to sit behind */}
      <main
        ref={containerRef}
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
          {showHome ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-lg min-w-0 max-[480px]:max-w-[calc(100vw-2rem)]"
            >
              <Card
                className={cn(
                  "overflow-hidden border-2 border-white/40 bg-rose-950/95 shadow-2xl shadow-black/30 backdrop-blur-xl",
                  "rounded-2xl py-8 sm:py-10"
                )}
              >
                <CardHeader className="items-center justify-items-center space-y-4 pb-4 text-center sm:space-y-5">
                  <motion.div
                    animate={{ scale: [1, 1.08, 1], rotate: [0, -3, 3, 0] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="flex gap-2"
                  >
                    <span className="text-3xl sm:text-4xl" aria-hidden>💕</span>
                    <span className="text-3xl sm:text-4xl" aria-hidden>🌸</span>
                    <span className="text-3xl sm:text-4xl" aria-hidden>💖</span>
                  </motion.div>
                  <CardTitle className="font-serif text-2xl font-bold tracking-tight text-white drop-shadow-md min-[380px]:text-3xl sm:text-4xl md:text-5xl">
                    Do ya know me, son?
                  </CardTitle>
                  <CardDescription className="max-w-sm text-base text-pink-200/95 min-[380px]:text-lg sm:text-xl">
                    This is gonna be frustrating
                  </CardDescription>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="pt-2"
                  >
                    <Button
                      size="lg"
                      onClick={() => setShowHome(false)}
                      className={cn(
                        "min-h-[48px] rounded-2xl bg-linear-to-r from-rose-500 to-pink-500 px-8 py-5 font-semibold text-white shadow-xl shadow-rose-500/30",
                        "hover:from-rose-400 hover:to-pink-400 focus-visible:ring-rose-400/50"
                      )}
                    >
                      <Sparkles className="mr-2 size-5 shrink-0" />
                      Let's find out!
                    </Button>
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-sm text-pink-300/80"
                  >
                    I love you no matter what
                  </motion.p>
                </CardHeader>
              </Card>
            </motion.div>
          ) : !quizPassed ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-lg min-w-0 max-[480px]:max-w-[calc(100vw-2rem)]"
            >
              <Card
                className={cn(
                  "overflow-hidden border-2 border-white/40 bg-rose-950/95 shadow-2xl shadow-black/30 backdrop-blur-xl",
                  "rounded-2xl py-6"
                )}
              >
                <CardHeader className="space-y-2 pb-2 text-center sm:space-y-3">
                  <Badge
                    variant="secondary"
                    className="border-pink-400/40 bg-pink-500/20 text-pink-100 hover:bg-pink-500/30"
                  >
                    Question {currentQuestionIndex + 1} of {ROUND_SIZE}
                  </Badge>
                  <CardTitle className="font-serif text-xl font-bold tracking-tight text-white drop-shadow-md min-[380px]:text-2xl sm:text-3xl">
                    {currentQuestions[currentQuestionIndex]?.question}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-4 pb-4 sm:px-6">
                  <div className="grid gap-2 sm:gap-3">
                    {currentQuestions[currentQuestionIndex]?.options.map((option, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                      >
                        <Button
                          size="lg"
                          variant="outline"
                          disabled={showWrongFeedback}
                          onClick={() => onQuizAnswer(idx)}
                          className={cn(
                            "w-full justify-start rounded-xl border-2 border-pink-400/50 bg-white/10 py-5 text-left text-pink-100 transition-colors",
                            "hover:border-pink-400/80 hover:bg-white/20 focus-visible:ring-pink-400/40"
                          )}
                        >
                          <span className="mr-2 font-medium text-white/80">{["A", "B", "C", "D"][idx]}.</span>
                          {option}
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Wrong-answer popup: explain shuffle, then reset on dismiss */}
              <AnimatePresence>
                {showWrongFeedback && (
                  <>
                    <motion.div
                      key="wrong-backdrop"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                      aria-hidden
                    />
                    <motion.div
                      key="wrong-dialog"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: "spring", damping: 25, stiffness: 300 }}
                      className="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 px-4"
                      role="dialog"
                      aria-labelledby="wrong-answer-title"
                      aria-describedby="wrong-answer-desc"
                    >
                      <Card
                        className={cn(
                          "overflow-hidden border-2 border-rose-400/60 bg-rose-950/98 shadow-2xl shadow-black/40 backdrop-blur-xl",
                          "rounded-2xl py-6"
                        )}
                      >
                        <CardHeader className="space-y-3 pb-4 text-center">
                          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/30">
                            <RotateCcw className="size-6 text-rose-200" />
                          </div>
                          <CardTitle id="wrong-answer-title" className="font-serif text-xl font-bold text-white sm:text-2xl">
                            Not quite! 💕
                          </CardTitle>
                          <CardDescription id="wrong-answer-desc" className="text-left text-sm text-pink-200 sm:text-base">
                            I'm going to shuffle all the questions and you'll start from question 1 again. Don't worry — you've got this!
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="px-6 pb-6">
                          <Button
                            size="lg"
                            onClick={() => resetQuiz()}
                            className={cn(
                              "w-full rounded-xl bg-linear-to-r from-rose-500 to-pink-500 font-semibold text-white",
                              "hover:from-rose-400 hover:to-pink-400"
                            )}
                          >
                            Let's go again
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

              {/* Passed quiz popup — then go to Valentine ask */}
              <AnimatePresence>
                {showPassedPopup && (
                  <>
                    <motion.div
                      key="passed-backdrop"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                      aria-hidden
                    />
                    <motion.div
                      key="passed-dialog"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: "spring", damping: 25, stiffness: 300 }}
                      className="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 px-4"
                      role="dialog"
                      aria-labelledby="passed-title"
                      aria-describedby="passed-desc"
                    >
                      <Card
                        className={cn(
                          "overflow-hidden border-2 border-emerald-400/50 bg-rose-950/98 shadow-2xl shadow-black/40 backdrop-blur-xl",
                          "rounded-2xl py-6"
                        )}
                      >
                        <CardHeader className="space-y-3 pb-4 text-center">
                          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/30">
                            <Sparkles className="size-6 text-emerald-200" />
                          </div>
                          <CardTitle id="passed-title" className="font-serif text-xl font-bold text-white sm:text-2xl">
                            You did it! 💖
                          </CardTitle>
                          <CardDescription id="passed-desc" className="text-left text-sm text-pink-200 sm:text-base">
                            Look at Mushu Porky go, now you know the drill — press fucking no.
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="px-6 pb-6">
                          <Button
                            size="lg"
                            onClick={() => {
                              setShowPassedPopup(false);
                              setQuizPassed(true);
                            }}
                            className={cn(
                              "w-full rounded-xl bg-linear-to-r from-rose-500 to-pink-500 font-semibold text-white",
                              "hover:from-rose-400 hover:to-pink-400"
                            )}
                          >
                            Let's go
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </motion.div>
          ) : answered === null ? (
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
                    {mainVideoError ? (
                      <div
                        className="flex h-28 w-28 items-center justify-center rounded-lg bg-pink-500/20 min-[380px]:h-32 min-[380px]:w-32 sm:h-40 sm:w-40 md:h-44 md:w-44"
                        aria-hidden
                      >
                        <span className="text-4xl">💕</span>
                      </div>
                    ) : (
                      <video
                        src={VALENTINE_VIDEO}
                        className="h-28 w-28 rounded-lg object-cover min-[380px]:h-32 min-[380px]:w-32 sm:h-40 sm:w-40 md:h-44 md:w-44"
                        autoPlay
                        loop
                        muted
                        playsInline
                        onError={() => setMainVideoError(true)}
                        aria-label="Cute love"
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
                  {noClicks > 0 && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={currentMessage}
                      className="min-h-[24px] mb-2 text-center text-sm text-pink-200"
                    >
                      {currentMessage}
                    </motion.p>
                  )}
                </CardContent>
                <CardFooter className="relative flex min-h-28 flex-col items-center justify-center gap-3 px-4 sm:flex-row sm:gap-6 sm:px-6">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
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

                  {noButtonGone ? (
                    <p className="flex items-center justify-center px-4 text-center text-sm text-pink-200/90 sm:text-base">
                      The No button ran away... say Yes! 💕
                    </p>
                  ) : (
                    <motion.div
                      animate={{
                        scale: noScale,
                        opacity: noScale > 0.01 ? 1 : 0
                      }}
                      initial={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      whileHover={{ scale: noScale * 1.05 }}
                      whileTap={{ scale: noScale * 0.95 }}
                    >
                      <Button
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
                    {successVideoError ? (
                      <div
                        className="flex h-36 w-36 items-center justify-center rounded-lg bg-emerald-500/20 min-[380px]:h-40 min-[380px]:w-40 sm:h-48 sm:w-48 md:h-56 md:w-56"
                        aria-hidden
                      >
                        <span className="text-5xl">💖</span>
                      </div>
                    ) : (
                      <video
                        src={SUCCESS_VIDEO}
                        className="h-36 w-36 rounded-lg object-cover min-[380px]:h-40 min-[380px]:w-40 sm:h-48 sm:w-48 md:h-56 md:w-56"
                        autoPlay
                        loop
                        muted
                        playsInline
                        onError={() => setSuccessVideoError(true)}
                        aria-label="Celebration"
                      />
                    )}
                  </motion.div>
                  <CardTitle className="flex flex-wrap items-center justify-center gap-2 font-serif text-2xl font-bold text-white drop-shadow-md min-[380px]:text-3xl sm:text-4xl">
                    <Sparkles className="size-6 shrink-0 text-yellow-300 min-[380px]:size-8" />
                    You'll be mine till the day you die 💕💖
                  </CardTitle>
                  <CardDescription className="text-base text-pink-200 sm:text-lg">
                    I pray to god that I get to love you till the end of times.
                    <br />
                    <a
                      href="https://love-sick-tawny.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-pink-400/70 underline-offset-2 hover:text-pink-100 hover:decoration-pink-300"
                    >
                      Love Sick
                    </a>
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
