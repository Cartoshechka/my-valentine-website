"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
// Мы будем использовать стили из родительского модуля, передавая их через пропсы
import styles from "@/app/page.module.scss";

interface Props {
  text: string;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}

export default function ComplimentItem({
  text,
  index,
  total,
  scrollYProgress,
}: Props) {
  // У каждой фразы свой "сегмент"
  const segment = 1 / total;
  const start = index * segment;
  const end = (index + 1) * segment;

  // Рассчитываем анимацию прозрачности:
  // Мы используем Math.min(1, ...), чтобы для последнего элемента всё закончилось ровно на 1.0
  const opacity = useTransform(
    scrollYProgress,
    [
      Math.max(0, start - segment * 0.4),
      start,
      Math.min(0.95, end - segment * 0.3),
      Math.min(1, end),
    ],
    [0, 1, 1, 0],
    { clamp: true },
  );

  // Рассчитываем движение (y):
  const y = useTransform(
    scrollYProgress,
    [
      Math.max(0, start - segment * 0.8),
      start,
      Math.min(0.95, end - segment * 0.3),
      Math.min(1, end),
    ],
    ["60vh", "0vh", "0vh", "-60vh"],
    { clamp: true },
  );

  // ОСОБАЯ ЛОГИКА для первого элемента
  const firstItemY = useTransform(
    scrollYProgress,
    [0, end - segment * 0.2, end + segment * 0.5],
    ["0vh", "0vh", "-60vh"],
    { clamp: true },
  );

  const firstItemOpacity = useTransform(
    scrollYProgress,
    [0, end - segment * 0.2, end + segment * 0.2],
    [1, 1, 0],
    { clamp: true },
  );

  return (
    <motion.p
      className={styles.complimentText}
      style={{
        opacity: index === 0 ? firstItemOpacity : opacity,
        y: index === 0 ? firstItemY : y,
        position: "fixed",
        top: "50%",
        left: "0",
        width: "100%", // Растягиваем на всю ширину для центровки текста
        textAlign: "center",
        zIndex: total - index, // Чтобы новые тексты не перекрывали старые визуально
        padding: "0 20px",
      }}
    >
      {text}
    </motion.p>
  );
}
