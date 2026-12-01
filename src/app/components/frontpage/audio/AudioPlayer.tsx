"use client";
import { useRef, useState } from "react";
import { FaRegCirclePause, FaRegCirclePlay } from "react-icons/fa6";
import formatPlayTime from "@/app/utils/formatPlayTime";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);

  //   States
  const [isPlaying, setIsPlaying] = useState(false);
  const [playedTime, setPlayedTime] = useState(0);

  const handlePlay = () => {
    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeChange = () => {
    setPlayedTime(audioRef.current.currentTime);
  };

  return (
    <>
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeChange}
        src="/assets/media/euphoria.mp3"
        controls
      ></audio>
      <button aria-label={isPlaying ? "Pause" : "Play"} onClick={handlePlay}>
        {isPlaying ? <FaRegCirclePause /> : <FaRegCirclePlay />}
      </button>
      <p>{formatPlayTime(playedTime)}</p>
    </>
  );
};

export default AudioPlayer;
