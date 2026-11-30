"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Corners } from "../general/Corners";

type Scroll = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
};

function GalleryMotion({ src, alt, width, height, className = "" }: Scroll) {
  return (
    <motion.section
      className={` group relative overflow-hidden ${className}`}
      initial="rest"
      whileHover="hover"
    >
      <motion.div
        className="h-full"
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{
          ease: "easeOut",
          duration: 0.5,
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-full w-full object-cover"
        />
      </motion.div>
      <motion.span
        className="cursor-pointer absolute inset-0 border-accent1 border-y-2 z-10"
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.8 }}
      >
        <Corners />
      </motion.span>
    </motion.section>
  );
}

export default GalleryMotion;
