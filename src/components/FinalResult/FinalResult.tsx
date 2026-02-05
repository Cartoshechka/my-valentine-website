"use client";

import { motion } from "framer-motion";
import styles from "./FinalResult.module.scss";

export default function FinalResult() {
  return (
    <main className={styles.finalPage}>
      <motion.img
        src="https://media1.tenor.com/m/5OhmRMP7WakAAAAC/heart-eyes-cat.gif"
        alt="In love"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      />
      <motion.h1
        className={styles.finalTitle}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        УРААА! Я ТЕБЯ ОЧЕНЬ ЛЮБЛЮ! ❤️
      </motion.h1>
    </main>
  );
}
