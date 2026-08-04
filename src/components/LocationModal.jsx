import React from "react";
import { X, MapPin, ExternalLink, Navigation } from "lucide-react";

export const LocationModal = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0F382C]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E6D5AC] rounded-[20px] p-6 max-w-lg w-full relative shadow-2xl space-y-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#0F382C] hover:text-[#D4AF37] p-1.5 rounded-full bg-[#F9F8F3] border border-[#E6D5AC] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center pr-6">
          <span className="text-xs font-cinzel text-[#D4AF37] font-bold tracking-widest uppercase">
            Lokasi Acara
          </span>
          <h3 className="text-2xl sm:text-3xl font-cinzel-dec gold-gradient-text font-bold">
            {event.title}
          </h3>
          <p className="text-xs text-[#4A635B] font-montserrat mt-1">
            {event.day}, {event.date} • {event.time}
          </p>
        </div>

        {/* Map Container */}
        <div className="w-full h-56 rounded-2xl overflow-hidden border border-[#E6D5AC] bg-[#F9F8F3] relative">
          <iframe
            title={`Lokasi ${event.title}`}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.81956135000001!3d-6.194741399999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5390917b759%3A0x6b45e6782db50a8b!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1625000000000!5m2!1sid!2sid"
            className="w-full h-full border-0 opacity-90 contrast-105"
            loading="lazy"
          />
        </div>

        {/* Address details */}
        <div className="p-3.5 rounded-2xl bg-[#F9F8F3] border border-[#E6D5AC] text-xs text-[#4A635B] space-y-1 font-montserrat">
          <p className="font-bold text-[#0F382C] font-cormorant text-sm">
            {event.locationName}
          </p>
          <p className="text-[#4A635B]">{event.address}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-1">
          <a
            href={event.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 gold-btn py-3 px-4 rounded-xl text-xs font-montserrat font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer shadow"
          >
            <Navigation className="w-4 h-4 text-[#0F382C]" />
            <span>Petunjuk Arah (Google Maps)</span>
          </a>
        </div>
      </div>
    </div>
  );
};
