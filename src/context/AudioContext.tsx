"use client";

import { createContext, useContext, useState, useRef, useCallback, useEffect } from "react";
import { tracks, DEFAULT_TRACK_INDEX } from "@/data/tracks";

interface AudioContextType {
  isPlaying: boolean;
  isMuted: boolean;
  currentTrack: (typeof tracks)[0];
  togglePlay: () => void;
  nextTrack: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true); // Default muted to comply with browser autoplay policy
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = tracks[0];

  const nextTrack = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    audioRef.current.play()
      .then(() => {
        setIsPlaying(true);
        setIsMuted(false);
        if (audioRef.current) audioRef.current.muted = false;
      })
      .catch((err) => console.error("Failed to restart track:", err));
  }, []);

  // Initialize HTML5 Audio element on client-side mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    const audio = new Audio(currentTrack.src);
    audio.loop = true;
    audio.muted = isMuted;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
          if (audioRef.current) audioRef.current.muted = false;
        })
        .catch((err) => {
          console.error("Failed to play audio:", err);
        });
    }
  }, [isPlaying]);

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        isMuted,
        currentTrack,
        togglePlay,
        nextTrack,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
}
