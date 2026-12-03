"use client";

import { useState } from "react";
import { FaCaretLeft, FaCaretRight } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";

const videos = [
  "/assets/media/video-crowd.mp4",
  "/assets/media/video-dj-crowd-2.mp4",
  "/assets/media/video-dj-crowd1.mp4",
];

function LatestVideo() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % videos.length);
  const prev = () => setIndex((i) => (i - 1 + videos.length) % videos.length);

  return (
    <>
      <section className="page-grid py-12 lg:py-24">
        <div className="w-fit justify-self-center items-center flex flex-col mb-16">
          <h2>Latest Video</h2>
          <span className="bg-linear-(--gradient-line) h-0.5 w-40 md:w-50 lg:w-60 mt-8"></span>
        </div>

        <div className="mb-10">
          <div className="relative mx-auto mb-5 ">
            <AnimatePresence mode="wait">
              <motion.video
                key={videos[index]}
                src={videos[index]}
                controls
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="block md:aspect-[800/304] lg:aspect-[1200/608] aspect-[600/490] object-cover w-full"
              />
            </AnimatePresence>
            <span className="pointer-events-none absolute left-0 top-0 aspect-square h-16 [clip-path:polygon(0_0,100%_0,0_100%)] bg-accent1" />
            <span className="pointer-events-none absolute bottom-0 right-0 aspect-square h-16 [clip-path:polygon(0_100%,100%_0,100%_100%)] bg-accent1" />
          </div>
          <div className="flex justify-center mt-5 gap-5">
            <button onClick={prev}>
              <FaCaretLeft className="z-20 size-10 cursor-pointer border-2 border-text bg-black/50 p-2 hover:text-accent1" />
            </button>
            <button onClick={next}>
              <FaCaretRight className="z-20 size-10 cursor-pointer border-2 border-text bg-black/50 p-2 hover:text-accent1" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default LatestVideo;
