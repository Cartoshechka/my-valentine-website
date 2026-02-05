"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import styles from "@/app/page.module.scss";
import ComplimentItem from "./ComplimentItem";
import { COMPLIMENTS, NO_PHRASES } from "@/constants/texts";

interface Props {
  onYes: () => void;
}

export default function ValentineContent({ onYes }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [noCount, setNoCount] = useState(0);

  // Считаем общую высоту скролла: по 150vh на каждый комплимент
  const scrollHeight = COMPLIMENTS.length * 150 + "vh";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    return scrollYProgress.onChange((v) => console.log("Scroll progress:", v));
  }, [scrollYProgress]);

  const yesButtonSize = noCount * 25 + 24; // Базовый размер 24px вместо 16px, и растет на 25px

  return (
    <>
      <div
        ref={containerRef}
        className={styles.scrollContainer}
        style={{ height: scrollHeight }}
      >
        <div className={styles.stickyWrapper}>
          {COMPLIMENTS.map((text, i) => (
            <ComplimentItem
              key={i}
              text={text}
              index={i}
              total={COMPLIMENTS.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>

      <section className={styles.questionSection}>
        <motion.img
          src="https://media.tenor.com/Z8f8pPoOXPMAAAAj/peach-goma.gif"
          alt="Cute"
          className={styles.mainGif}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        />
        <h2 className={styles.questionTitle}>Будешь моей валентинкой?</h2>
        <div className={styles.buttonGroup}>
          <motion.button
            className={styles.btnYes}
            style={{
              fontSize: Math.min(yesButtonSize, 120), // Ограничиваем рост на 120px
              maxWidth: "100%",
            }}
            onClick={onYes}
            whileTap={{ scale: 0.95 }}
          >
            Да
          </motion.button>
          <button
            className={styles.btnNo}
            onClick={() => setNoCount(noCount + 1)}
          >
            {NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)]}
          </button>
        </div>
      </section>
    </>
  );
}
