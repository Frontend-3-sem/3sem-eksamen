"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import Image from "next/image";
import { Corners } from "../general/Corners";
import Button from "../general/Button";

type Scroll = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
};

function GalleryMotion({ src, alt, width, height, className = "" }: Scroll) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.section
        className={` group relative overflow-hidden ${className}`}
        initial="rest"
        whileHover="hover"
        onClick={() => setIsOpen(true)}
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

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <div
              className="absolute top-5 right-5 z-50 hover:text-accent1"
              onClick={() => setIsOpen(false)}
            >
              <button
                type="button"
                aria-label="Close image"
                className="cursor-pointer"
              >
                X
              </button>
            </div>

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-screen"
              onClick={() => setIsOpen(false)}
            >
              <span className="absolute inset-0 border-accent1 border-b z-10 pointer-events-none" />
              <div className="absolute aspect-square h-12 bottom-0 right-0 [clip-path:polygon(0_100%,100%_0,100%_100%)] bg-accent1"></div>

              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                className="max-h-screen w-auto object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default GalleryMotion;
