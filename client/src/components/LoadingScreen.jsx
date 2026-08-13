import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = ["INITIALIZING...", "SOUMEN.DEV", "LOADING EXPERIENCE..."];

export default function LoadingScreen({ onDone }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (lineIndex < LINES.length - 1) {
      const t = setTimeout(() => setLineIndex((i) => i + 1), 500);
      return () => clearTimeout(t);
    }
    const finish = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 600);
    }, 650);
    return () => clearTimeout(finish);
  }, [lineIndex, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-base"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="font-mono text-sm tracking-[0.3em] text-accent-teal">
            <AnimatePresence mode="wait">
              <motion.span
                key={lineIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {LINES[lineIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="mt-6 h-px w-40 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-blue to-accent-violet"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.7, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
