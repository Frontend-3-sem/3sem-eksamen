"use client";
import { useRef, useState } from "react";
import { FaRegCirclePause, FaRegCirclePlay } from "react-icons/fa6";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };
  return (
    <>
      <audio ref={audioRef} src="/assets/media/euphoria.mp3" controls></audio>
      <button aria-label={isPlaying ? "Pause" : "Play"} onClick={handlePlay}>
        {isPlaying ? <FaRegCirclePause /> : <FaRegCirclePlay />}
      </button>
    </>
  );
};

export default AudioPlayer;
