import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";

export const AudioPlayer = ({
  autoPlay = false,
  audioSrc = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-wedding-acoustic-114002.mp3",
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log("Autoplay prevented by browser:", err);
        });
    }
  }, [autoPlay]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => console.log("Audio error:", err));
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
      <audio ref={audioRef} src={audioSrc} loop preload="auto" />

      {/* Floating Gold Button */}
      <button
        onClick={togglePlay}
        title={isPlaying ? "Jeda Musik" : "Putar Musik"}
        id="audio-toggle-btn"
        className={`w-12 h-12 rounded-full gold-btn flex items-center justify-center shadow-xl transition-transform duration-300 cursor-pointer ${
          isPlaying ? "animate-pulse scale-105" : "hover:scale-105 opacity-90"
        }`}
      >
        <div
          className={`relative flex items-center justify-center ${isPlaying ? "animate-spin" : ""}`}
          style={{ animationDuration: "8s" }}
        >
          <Music className="w-5 h-5 text-[#0F382C]" />
        </div>
      </button>

      {/* Mute toggle button */}
      <button
        onClick={toggleMute}
        title={isMuted ? "Suara On" : "Mute"}
        id="audio-mute-btn"
        className="w-10 h-10 rounded-full bg-white border border-[#E6D5AC] text-[#0F382C] flex items-center justify-center hover:bg-[#F9F8F3] transition-colors shadow-md backdrop-blur-md cursor-pointer"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-[#0F382C]" />
        ) : (
          <Volume2 className="w-4 h-4 text-[#0F382C]" />
        )}
      </button>
    </div>
  );
};
