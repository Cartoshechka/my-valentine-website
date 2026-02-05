"use client";

import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import styles from "./page.module.scss";

// Импортируем наши новые компоненты
import IntroOverlay from "@/components/IntroOverlay/IntroOverlay";
import ValentineContent from "@/components/ValentineContent";
import FinalResult from "@/components/FinalResult/FinalResult";
import confetti from "canvas-confetti";

export default function Home() {
  const [isStarted, setIsStarted] = useState(false);
  const [isValentine, setIsValentine] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleStart = () => {
    setIsStarted(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      // Используем play() только после взаимодействия (клик по кнопке)
      audioRef.current.play().catch((e) => {
        console.warn(
          "Автовоспроизведение заблокировано или файл не найден:",
          e,
        );
      });
    }
  };

  const handleYes = () => {
    setIsValentine(true);
    // Красивый салют из конфетти
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // выстреливаем случайными облаками
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  return (
    <main className={styles.main}>
      {/* preload="auto" помогает загрузить файл заранее */}
      <audio ref={audioRef} src="/music.mp3" loop hidden preload="auto" />

      <AnimatePresence>
        {isValentine ? (
          <FinalResult key="final" />
        ) : (
          <>
            {!isStarted && <IntroOverlay key="intro" onStart={handleStart} />}
            {isStarted && <ValentineContent key="content" onYes={handleYes} />}
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
