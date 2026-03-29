"use client";

import { motion } from "framer-motion";
import { TopBar } from "./top-bar";

export function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-full w-full">
      <TopBar />
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 p-6 md:p-10 w-full max-w-7xl mx-auto overflow-y-auto"
      >
        {children}
      </motion.div>
    </div>
  );
}
