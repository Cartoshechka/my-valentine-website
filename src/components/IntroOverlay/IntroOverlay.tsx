"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import styles from "./IntroOverlay.module.scss";

interface Props {
  onStart: () => void;
}

export default function IntroOverlay({ onStart }: Props) {
  const text = "Для тебя есть сюрприз... 🎁";
  const [showButton, setShowButton] = useState(false);

  // Каждой букве задаем задержку появления
  const characters = Array.from(text);

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.04 * i },
    }),
  };

  const child: any = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
  };

  // Показываем кнопку через время, когда текст допечатается
  useEffect(() => {
    const timer = setTimeout(
      () => setShowButton(true),
      text.length * 100 + 500,
    );
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className={styles.overlay}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.content}>
        <motion.h1
          variants={container}
          initial="hidden"
          animate="visible"
          className={styles.typingText}
        >
          {characters.map((char, index) => (
            <motion.span key={index} variants={child}>
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        {showButton && (
          <motion.button
            className={styles.startBtn}
            onClick={onStart}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Открыть
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
