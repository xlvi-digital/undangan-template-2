import React from "react";
import { Mail, Calendar } from "lucide-react";
import confetti from "canvas-confetti";

export const CoverModal = ({
  heroImage,
  recipientName,
  onOpen,
  coupleNames = "Aditya & Melati",
  eventDate = "12.12.2025",
  hashtag = "#AdityaMelatiWedding",
}) => {
  const handleOpenClick = () => {
    // Fire festive emerald and champagne gold confetti
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#0F382C", "#D4AF37", "#F9F8F3", "#E6D5AC", "#185241"],
    });
    onOpen();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#F9F8F3] flex items-center justify-center p-4 overflow-y-auto">
      {/* Decorative emerald & champagne gold ambient glows */}
      <div className="fixed top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#0F382C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md mx-auto my-auto text-center flex flex-col items-center relative z-10">
        {/* Main Arch Frame Card with Pure White & Subtle Gold Border (#E6D5AC) */}
        <div className="w-full bg-white border border-[#E6D5AC] rounded-[20px] arch-frame p-6 sm:p-8 shadow-xl relative overflow-hidden backdrop-blur-md">
          {/* Subtle gold accent circle */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-20 bg-[#D4AF37]/10 rounded-full blur-xl pointer-events-none" />

          {/* Arch Image Container */}
          <div className="relative mx-auto w-56 h-72 mb-6 border-2 border-[#D4AF37]/40 arch-image overflow-hidden shadow-md group">
            <img
              src={heroImage}
              alt="Aditya & Melati"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F382C]/30 via-transparent to-transparent opacity-40" />
          </div>

          {/* Subtitle */}
          <p className="text-[#D4AF37] text-xs sm:text-sm tracking-[0.25em] uppercase font-cinzel font-semibold mb-1">
            The Wedding of
          </p>

          {/* Couple Names - Regal Cinzel Decorative Luxury Serif */}
          <h1 className="text-3xl sm:text-4xl font-cinzel-dec gold-gradient-text font-bold mb-2 leading-tight tracking-wide">
            {coupleNames}
          </h1>

          {/* Date */}
          <div className="flex items-center justify-center gap-2 text-[#0F382C] font-montserrat text-sm sm:text-base font-semibold tracking-widest mb-6">
            <Calendar className="w-4 h-4 text-[#D4AF37]" />
            <span>{eventDate}</span>
          </div>

          {/* Recipient Invitation Tag */}
          <div className="my-4 py-3 px-4 rounded-2xl bg-[#F9F8F3] border border-[#E6D5AC] max-w-xs mx-auto">
            <p className="text-[11px] text-[#4A635B] uppercase tracking-widest font-montserrat mb-1">
              Kepada Yth. Bapak/Ibu/Saudara/i:
            </p>
            <p className="text-lg font-bold text-[#0F382C] font-cormorant capitalize tracking-wide">
              {recipientName || "Tamu Undangan"}
            </p>
          </div>

          {/* Open Invitation Button */}
          <button
            onClick={handleOpenClick}
            id="open-invitation-btn"
            className="mt-2 w-full max-w-xs gold-btn py-3.5 px-6 rounded-full font-montserrat text-xs uppercase tracking-widest flex items-center justify-center gap-2 group cursor-pointer shadow-md"
          >
            <Mail className="w-4 h-4 transition-transform group-hover:-rotate-12" />
            <span>Buka Undangan</span>
          </button>
        </div>

        <p className="mt-4 text-xs text-[#4A635B] font-montserrat tracking-widest">
          {hashtag} • {eventDate}
        </p>
      </div>
    </div>
  );
};
