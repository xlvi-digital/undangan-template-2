import React, { useState, useEffect } from "react";
import { Calendar, Clock, BookmarkPlus } from "lucide-react";
import { quranQuote, weddingDate } from "../data/weddingData";

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = weddingDate.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const addToGoogleCalendar = () => {
    const title = encodeURIComponent("The Wedding of Aditya & Melati");
    const details = encodeURIComponent(
      "Akad Nikah & Resepsi Pernikahan Aditya & Melati",
    );
    const location = encodeURIComponent("Gedung Pernikahan, Jakarta Selatan");
    const startDate = "20251212T010000Z"; // UTC 08:00 WIB
    const endDate = "20251212T100000Z";
    const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}`;
    window.open(googleCalUrl, "_blank");
  };

  return (
    <section className="py-10 px-4 text-center max-w-xl mx-auto">
      {/* Section Heading */}
      <h2 className="text-3xl sm:text-4xl font-cinzel-dec text-[#0F382C] font-bold mb-6 tracking-wide">
        Our Special Day
      </h2>

      {/* Countdown Box Container - Pure white card with subtle gold border lines (#E6D5AC) */}
      <div className="bg-white border border-[#E6D5AC] rounded-[20px] p-6 sm:p-8 shadow-lg relative overflow-hidden backdrop-blur-md">
        {/* Numbers Grid */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 mb-6">
          <div className="flex flex-col items-center p-3 sm:p-4 rounded-2xl bg-[#F9F8F3] border border-[#E6D5AC]">
            <span className="text-2xl sm:text-4xl font-bold font-cormorant text-[#0F382C]">
              {String(timeLeft.days).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs text-[#D4AF37] uppercase tracking-widest font-montserrat font-bold mt-1">
              Days
            </span>
          </div>

          <div className="flex flex-col items-center p-3 sm:p-4 rounded-2xl bg-[#F9F8F3] border border-[#E6D5AC]">
            <span className="text-2xl sm:text-4xl font-bold font-cormorant text-[#0F382C]">
              {String(timeLeft.hours).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs text-[#D4AF37] uppercase tracking-widest font-montserrat font-bold mt-1">
              Hours
            </span>
          </div>

          <div className="flex flex-col items-center p-3 sm:p-4 rounded-2xl bg-[#F9F8F3] border border-[#E6D5AC]">
            <span className="text-2xl sm:text-4xl font-bold font-cormorant text-[#0F382C]">
              {String(timeLeft.minutes).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs text-[#D4AF37] uppercase tracking-widest font-montserrat font-bold mt-1">
              Minutes
            </span>
          </div>

          <div className="flex flex-col items-center p-3 sm:p-4 rounded-2xl bg-[#F9F8F3] border border-[#E6D5AC]">
            <span className="text-2xl sm:text-4xl font-bold font-cormorant text-[#0F382C]">
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs text-[#D4AF37] uppercase tracking-widest font-montserrat font-bold mt-1">
              Seconds
            </span>
          </div>
        </div>

        {/* Divider line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent my-5" />

        {/* Quran Verse Quote */}
        <p className="text-xs sm:text-sm italic font-cormorant text-[#0F382C]/90 leading-relaxed max-w-md mx-auto mb-3 text-base sm:text-lg">
          "{quranQuote.text}"
        </p>
        <p className="text-xs font-cinzel text-[#D4AF37] font-semibold tracking-widest">
          {quranQuote.source}
        </p>

        {/* Add to calendar button */}
        <button
          onClick={addToGoogleCalendar}
          id="save-date-btn"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D4AF37]/50 bg-[#F9F8F3] text-[#0F382C] text-xs font-montserrat font-semibold hover:bg-[#0F382C] hover:text-[#D4AF37] hover:border-[#0F382C] transition-all cursor-pointer shadow-sm"
        >
          <BookmarkPlus className="w-4 h-4 text-[#D4AF37]" />
          <span>Simpan Tanggal ke Kalender</span>
        </button>
      </div>
    </section>
  );
};
