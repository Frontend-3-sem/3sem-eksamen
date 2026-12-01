"use client";
import { useRef, useState, useEffect } from "react";
import { FaRegCirclePause, FaRegCirclePlay } from "react-icons/fa6";
import formatPlayTime from "@/app/utils/formatPlayTime";
import { Slider } from "@/components/ui/slider";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    audioRef.current?.load();
  }, []);

  //   States
  const [isPlaying, setIsPlaying] = useState(false);
  const [playedTime, setPlayedTime] = useState(0);
  const [songDuration, setSongDuration] = useState(0);
  const [volume, setVolume] = useState(1);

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

  const handleSongDuration = () => {
    setSongDuration(audioRef.current.duration);
  };

  const handleSeek = (value: number[]) => {
    if (!audioRef.current) return;

    audioRef.current.currentTime = value[0];
  };

  const handleVolume = (value: number[]) => {
    if (!audioRef.current) return;
    setVolume(value[0]);
    audioRef.current.volume = value[0];
  };

  const handleEnd = () => {
    setIsPlaying(false);
  };

  return (
    <>
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeChange}
        onLoadedMetadata={handleSongDuration}
        onEnded={handleEnd}
        src="/assets/media/euphoria.mp3"
        controls
      ></audio>
      <button aria-label={isPlaying ? "Pause" : "Play"} onClick={handlePlay}>
        {isPlaying ? <FaRegCirclePause /> : <FaRegCirclePlay />}
      </button>
      <p>
        {formatPlayTime(playedTime)} / {formatPlayTime(songDuration)}
      </p>
      <Slider
        onValueChange={handleSeek}
        value={[playedTime]}
        max={songDuration}
      />
      <Slider
        onValueChange={handleVolume}
        value={[volume]}
        max={1}
        step={0.1}
      />
    </>
  );
};

export default AudioPlayer;
