import React from "react";
import { MapPin, Clock, Calendar } from "lucide-react";

export const EventsSection = ({ events, onOpenMap }) => {
  return (
    <section className="py-12 px-4 max-w-2xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-cinzel-dec text-[#0F382C] font-bold mb-8 text-center tracking-wide">
        Acara Pernikahan
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="bg-white border border-[#E6D5AC] arch-frame p-6 shadow-lg text-center flex flex-col items-center justify-between min-h-[380px] relative overflow-hidden group hover:border-[#D4AF37] transition-all duration-300 hover:shadow-xl"
          >
            {/* Top decorative arch accent */}
            <div className="w-16 h-1 bg-[#D4AF37]/60 rounded-full mb-4" />

            <div className="w-full">
              {/* Title */}
              <h3 className="text-2xl font-cinzel-dec gold-gradient-text font-bold mb-3">
                {evt.title}
              </h3>

              {/* Day & Date */}
              <div className="space-y-1 mb-4">
                <p className="text-xs font-cinzel text-[#D4AF37] font-bold tracking-widest uppercase">
                  {evt.day}
                </p>
                <p className="text-lg font-cormorant font-extrabold text-[#0F382C] tracking-wider">
                  {evt.date}
                </p>
              </div>

              {/* Time */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F9F8F3] border border-[#E6D5AC] text-[#0F382C] text-xs font-montserrat font-semibold mb-4">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{evt.time}</span>
              </div>

              {/* Location */}
              <div className="text-xs text-[#4A635B] space-y-1 font-montserrat max-w-xs mx-auto mb-6">
                <p className="font-bold text-[#0F382C] font-cormorant text-sm">
                  {evt.locationName}
                </p>
                <p className="text-[#4A635B]">{evt.address}</p>
              </div>
            </div>

            {/* Lihat Lokasi Button */}
            <button
              onClick={() => onOpenMap(evt)}
              id={`map-btn-${evt.id}`}
              className="w-full gold-btn py-3 px-4 rounded-full text-xs font-montserrat tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer shadow-md hover:scale-105 transition-transform"
            >
              <MapPin className="w-4 h-4" />
              <span>Lihat Lokasi</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
