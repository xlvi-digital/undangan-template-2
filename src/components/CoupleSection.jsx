import React from "react";
import { Heart, Instagram, Facebook, Twitter, Youtube } from "lucide-react";

export const CoupleSection = ({ profile }) => {
  return (
    <section className="py-12 px-4 max-w-2xl mx-auto text-center">
      <div className="relative flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-10 my-6">
        {/* Groom Profile */}
        <div className="flex flex-col items-center flex-1 bg-white border border-[#E6D5AC] rounded-[20px] p-6 shadow-md w-full">
          {/* Circular Framed Photo */}
          <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1.5 border-2 border-[#D4AF37] overflow-hidden shadow-md mb-4 group bg-[#F9F8F3]">
            <img
              src={profile.groomPhoto}
              alt={profile.groomName}
              className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <h3 className="text-2xl sm:text-3xl font-cinzel-dec gold-gradient-text font-bold mb-1 tracking-wide">
            {profile.groomName}
          </h3>
          <p className="text-xs font-cinzel text-[#D4AF37] font-semibold uppercase tracking-widest mb-2">
            (The Groom)
          </p>
          <p className="text-xs text-[#4A635B] font-montserrat max-w-xs leading-relaxed mb-4">
            {profile.groomParents}
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-2 text-[#0F382C]">
            {profile.groomSocials.facebook && (
              <a
                href={profile.groomSocials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E6D5AC] bg-[#F9F8F3] flex items-center justify-center hover:bg-[#0F382C] hover:text-[#D4AF37] transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            )}
            {profile.groomSocials.instagram && (
              <a
                href={profile.groomSocials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E6D5AC] bg-[#F9F8F3] flex items-center justify-center hover:bg-[#0F382C] hover:text-[#D4AF37] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            )}
            {profile.groomSocials.twitter && (
              <a
                href={profile.groomSocials.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E6D5AC] bg-[#F9F8F3] flex items-center justify-center hover:bg-[#0F382C] hover:text-[#D4AF37] transition-colors"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Center Heart Icon */}
        <div className="my-2 sm:my-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] bg-white flex items-center justify-center text-[#D4AF37] shadow-md animate-pulse">
            <Heart className="w-6 h-6 fill-[#D4AF37]/20 text-[#D4AF37]" />
          </div>
        </div>

        {/* Bride Profile */}
        <div className="flex flex-col items-center flex-1 bg-white border border-[#E6D5AC] rounded-[20px] p-6 shadow-md w-full">
          {/* Circular Framed Photo */}
          <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1.5 border-2 border-[#D4AF37] overflow-hidden shadow-md mb-4 group bg-[#F9F8F3]">
            <img
              src={profile.bridePhoto}
              alt={profile.brideName}
              className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <h3 className="text-2xl sm:text-3xl font-cinzel-dec gold-gradient-text font-bold mb-1 tracking-wide">
            {profile.brideName}
          </h3>
          <p className="text-xs font-cinzel text-[#D4AF37] font-semibold uppercase tracking-widest mb-2">
            (The Bride)
          </p>
          <p className="text-xs text-[#4A635B] font-montserrat max-w-xs leading-relaxed mb-4">
            {profile.brideParents}
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-2 text-[#0F382C]">
            {profile.brideSocials.facebook && (
              <a
                href={profile.brideSocials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E6D5AC] bg-[#F9F8F3] flex items-center justify-center hover:bg-[#0F382C] hover:text-[#D4AF37] transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            )}
            {profile.brideSocials.instagram && (
              <a
                href={profile.brideSocials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E6D5AC] bg-[#F9F8F3] flex items-center justify-center hover:bg-[#0F382C] hover:text-[#D4AF37] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            )}
            {profile.brideSocials.youtube && (
              <a
                href={profile.brideSocials.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-[#E6D5AC] bg-[#F9F8F3] flex items-center justify-center hover:bg-[#0F382C] hover:text-[#D4AF37] transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
