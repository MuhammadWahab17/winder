"use client";

import { motion, MotionProps } from "framer-motion";
import { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  className?: string;
} & MotionProps;

const fadeVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function FadeIn({ children, className, ...rest }: FadeInProps) {
  return (
    <motion.div
      className={className}
      variants={fadeVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

