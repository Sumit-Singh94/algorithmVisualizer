import React from "react";
import { motion } from "framer-motion";

export default function Bars({ array }) {
  return (
    <div className="flex items-end gap-1 h-64 w-full justify-center">
      {array.map((value, index) => (
        <motion.div
          key={index}
          layout
          className="bg-teal-400 w-4 rounded-t-lg"
          style={{ height: `${value}px` }}
          transition={{ duration: 0.2 }}
        />
      ))}
    </div>
  );
}
