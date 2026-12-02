"use client";
import { useRef, useState, useEffect } from "react";
import {
  FaRegCirclePause,
  FaRegCirclePlay,
  FaForwardFast,
  FaBackwardFast,
  FaShuffle,
  FaCaretLeft,
  FaCaretRight,
} from "react-icons/fa6";
import formatPlayTime from "@/app/utils/formatPlayTime";
import { Slider } from "@/components/ui/slider";
import Image from "next/image";
import { button } from "motion/react-client";

// Songs
const songs = [
  {
    title: "Euphoria",
    audio: "/assets/media/euphoria.mp3",
    image: "/assets/content-img/track1.jpg",
  },
  {
    title: "Black Box Funky",
    audio: "/assets/media/black-box-funky.mp3",
    image: "/assets/content-img/track2.jpg",
  },
  {
    title: "Fashion Red Tape",
    audio: "/assets/media/fashion-red-tape.mp3",
    image: "/assets/content-img/track5.jpg",
  },
  {
    title: "Club Music",
    audio: "/assets/media/sub_clair-club-music-624240.mp3",
    image: "/assets/content-img/track4.jpg",
  },
  {
    title: "Club Party Dance Music",
    audio: "/assets/media/monume-club-party-dance-music-629788.mp3",
    image: "/assets/content-img/track6.jpg",
  },
  {
    title: "Speed Garage",
    audio: "/assets/media/alex-morgan-speed-garage-601092.mp3",
    image: "/assets/content-img/track7.jpg",
  },
];
const VISIBLE_SONGS = 5;
const maxStartIndex = songs.length - VISIBLE_SONGS;

const AudioPlayer = () => {
  // useRef & useEffect
  const audioRef = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    audioRef.current?.load();
  }, []);

  //   States
  const [isPlaying, setIsPlaying] = useState(false);
  const [playedTime, setPlayedTime] = useState(0);
  const [songDuration, setSongDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [activeSong, setActiveSong] = useState(0);
  const [startIndex, setStartIndex] = useState(0);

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

  const handleNextSong = () => {
    setIsPlaying(false);
    if (activeSong !== songs.length - 1) {
      setActiveSong(activeSong + 1);
    } else {
      setActiveSong(0);
    }
  };

  const handlePreviousSong = () => {
    setIsPlaying(false);
    if (activeSong !== 0) {
      setActiveSong(activeSong - 1);
    } else {
      setActiveSong(songs.length - 1);
    }
  };

  const handleShuffle = () => {
    setIsPlaying(false);
    let newSong = activeSong;
    while (newSong === activeSong) {
      newSong = Math.floor(Math.random() * songs.length);
    }
    setActiveSong(newSong);
  };

  const handleImageClick = (index: number) => {
    setIsPlaying(false);
    setActiveSong(index);
  };

  const handleCarouselLeft = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };
  const handleCarouselRight = () => {
    if (startIndex < maxStartIndex) {
      setStartIndex(startIndex + 1);
    }
  };

  const isDisabledLeft = startIndex === 0;
  const isDisabledRight = startIndex >= maxStartIndex;

  return (
    <>
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeChange}
        onLoadedMetadata={handleSongDuration}
        onEnded={handleEnd}
        src={songs[activeSong].audio}
      ></audio>
      <Image
        width={200}
        height={200}
        src={songs[activeSong].image}
        alt={`${songs[activeSong].title} song cover`}
      />
      <p>{songs[activeSong].title}</p>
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
      <button aria-label="Previous song" onClick={handlePreviousSong}>
        <FaBackwardFast />
      </button>
      <button aria-label="Next song" onClick={handleNextSong}>
        <FaForwardFast />
      </button>
      <button aria-label="Shuffle" onClick={handleShuffle}>
        <FaShuffle />
      </button>
      {songs
        .slice(startIndex, startIndex + VISIBLE_SONGS)
        .map((song, index) => {
          return (
            <button
              key={song.title}
              aria-label={`${song.title} song cover`}
              onClick={() => handleImageClick(index + startIndex)}
            >
              <Image width={200} height={200} src={song.image} alt="" />
            </button>
          );
        })}
      <button
        aria-label="Song carousel left"
        onClick={handleCarouselLeft}
        disabled={isDisabledLeft}
      >
        <FaCaretLeft
          className={`border-solid border-2 border-text size-10 p-2 ${isDisabledLeft ? "opacity-25 cursor-default" : "cursor-pointer hover:text-accent1"}`}
        />
      </button>
      <button
        aria-label="Song carousel right"
        onClick={handleCarouselRight}
        disabled={isDisabledRight}
      >
        <FaCaretRight
          className={`border-solid border-2 border-text size-10 p-2 ${isDisabledRight ? "opacity-25 cursor-default" : "cursor-pointer hover:text-accent1"}`}
        />
      </button>
    </>
  );
};

export default AudioPlayer;
