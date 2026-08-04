import React, { useState } from "react";
import {
  Send,
  MessageSquare,
  CheckCircle,
  XCircle,
  HelpCircle,
  User,
  Users,
} from "lucide-react";
import confetti from "canvas-confetti";

export const RsvpSection = ({ wishes, onAddWish }) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [attendance, setAttendance] = useState("hadir");
  const [guestCount, setGuestCount] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish = {
      id: "wish-" + Date.now(),
      name: name.trim(),
      message: message.trim(),
      attendance,
      guestCount: attendance === "hadir" ? guestCount : 0,
      timestamp: "Baru saja",
    };

    onAddWish(newWish);
    setSubmitted(true);

    // Confetti on RSVP submit
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#0F382C", "#D4AF37", "#F9F8F3"],
    });

    // Reset inputs after 2.5 seconds
    setTimeout(() => {
      setName("");
      setMessage("");
      setSubmitted(false);
    }, 2500);
  };

  return (
    <section className="py-12 px-4 max-w-xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-cinzel-dec text-[#0F382C] font-bold mb-6 text-center tracking-wide">
        Guestbook RSVP
      </h2>

      {/* Form Container with pure white bg and subtle gold border */}
      <div className="bg-white border border-[#E6D5AC] rounded-[20px] p-6 sm:p-8 shadow-lg backdrop-blur-md mb-8">
        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#0F382C]/15 border border-[#0F382C] text-[#0F382C] flex items-center justify-center mx-auto">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-cinzel text-[#0F382C] font-bold">
              Terima Kasih!
            </h3>
            <p className="text-xs text-[#4A635B] font-montserrat max-w-xs mx-auto">
              Konfirmasi kehadiran dan ucapan Anda telah berhasil terkirim.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input Nama */}
            <div>
              <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                Nama Lengkap
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Nama"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl py-3 px-4 text-sm text-[#0F382C] placeholder-[#4A635B]/60 focus:outline-none focus:border-[#D4AF37] focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Input Pesan / Wishes */}
            <div>
              <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                Ucapan / Doa (Wishes)
              </label>
              <textarea
                required
                rows={3}
                placeholder="Pesan / Wishes"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl py-3 px-4 text-sm text-[#0F382C] placeholder-[#4A635B]/60 focus:outline-none focus:border-[#D4AF37] focus:bg-white transition-colors resize-none"
              />
            </div>

            {/* Select Status Kehadiran */}
            <div>
              <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                Konfirmasi Kehadiran
              </label>
              <select
                value={attendance}
                onChange={(e) => setAttendance(e.target.value)}
                className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl py-3 px-4 text-sm text-[#0F382C] focus:outline-none focus:border-[#D4AF37] transition-colors cursor-pointer"
              >
                <option value="hadir" className="bg-white text-[#0F382C]">
                  Attending / Hadir
                </option>
                <option value="tidak_hadir" className="bg-white text-[#0F382C]">
                  Not Attending / Tidak Hadir
                </option>
                <option value="ragu" className="bg-white text-[#0F382C]">
                  Masih Ragu
                </option>
              </select>
            </div>

            {/* Jumlah Tamu jika hadir */}
            {attendance === "hadir" && (
              <div>
                <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                  Jumlah Tamu
                </label>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl py-3 px-4 text-sm text-[#0F382C] focus:outline-none focus:border-[#D4AF37] transition-colors cursor-pointer"
                >
                  <option value={1} className="bg-white text-[#0F382C]">
                    1 Orang
                  </option>
                  <option value={2} className="bg-white text-[#0F382C]">
                    2 Orang
                  </option>
                  <option value={3} className="bg-white text-[#0F382C]">
                    3 Orang
                  </option>
                  <option value={4} className="bg-white text-[#0F382C]">
                    4+ Orang
                  </option>
                </select>
              </div>
            )}

            {/* Submit KIRIM Button */}
            <button
              type="submit"
              id="submit-rsvp-btn"
              className="w-full gold-btn py-3.5 px-6 rounded-xl font-montserrat text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer shadow-md hover:scale-[1.01] transition-transform mt-2"
            >
              <span>KIRIM</span>
              <Send className="w-3.5 h-3.5 text-[#0F382C]" />
            </button>
          </form>
        )}
      </div>

      {/* Guestbook List / Feed */}
      <div className="space-y-3">
        <h3 className="text-base font-cinzel font-bold text-[#0F382C] flex items-center gap-2 mb-3">
          <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
          <span>Ucapan & Doa ({wishes.length})</span>
        </h3>

        <div className="max-h-80 overflow-y-auto pr-1 space-y-3">
          {wishes.map((w) => (
            <div
              key={w.id}
              className="p-4 rounded-2xl border border-[#E6D5AC] bg-white shadow-sm space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#F9F8F3] border border-[#D4AF37] flex items-center justify-center text-[#0F382C] text-xs font-bold font-cinzel">
                    {w.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-cinzel text-xs font-bold text-[#0F382C]">
                    {w.name}
                  </span>
                </div>

                {/* Attendance badge */}
                {w.attendance === "hadir" && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0F382C]/10 border border-[#0F382C]/30 text-[#0F382C] text-[10px] font-semibold flex items-center gap-1 font-montserrat">
                    <CheckCircle className="w-3 h-3 text-[#0F382C]" /> Hadir (
                    {w.guestCount})
                  </span>
                )}
                {w.attendance === "tidak_hadir" && (
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[10px] font-semibold flex items-center gap-1 font-montserrat">
                    <XCircle className="w-3 h-3" /> Tidak Hadir
                  </span>
                )}
                {w.attendance === "ragu" && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-semibold flex items-center gap-1 font-montserrat">
                    <HelpCircle className="w-3 h-3" /> Masih Ragu
                  </span>
                )}
              </div>

              <p className="text-xs text-[#4A635B] font-montserrat leading-relaxed pt-1">
                "{w.message}"
              </p>

              <p className="text-[10px] text-[#D4AF37] font-montserrat text-right pt-0.5">
                {w.timestamp}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
