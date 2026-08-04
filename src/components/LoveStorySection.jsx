import React from "react";
import { Sparkles, Calendar } from "lucide-react";

export const LoveStorySection = ({ stories }) => {
  return (
    <section className="py-12 px-4 max-w-xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-cinzel-dec text-[#0F382C] font-bold mb-8 text-center tracking-wide">
        Love Story
      </h2>

      <div className="relative border-l-2 border-[#D4AF37]/50 ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-8">
        {stories.map((story) => (
          <div key={story.id} className="relative group">
            {/* Timeline node icon */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full border-2 border-[#D4AF37] bg-white flex items-center justify-center text-[#D4AF37] group-hover:scale-125 transition-transform shadow-sm">
              <Sparkles className="w-2.5 h-2.5" />
            </div>

            {/* Story Card with Pure White & Subtle Gold Border (#E6D5AC) */}
            <div className="bg-white border border-[#E6D5AC] rounded-[20px] p-5 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
              {story.image && (
                <div className="w-full h-44 sm:h-52 rounded-2xl overflow-hidden mb-4 border border-[#E6D5AC] shadow-inner bg-[#F9F8F3]">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <h3 className="text-xl sm:text-2xl font-cormorant font-bold text-[#0F382C] mb-1">
                {story.title}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-[#D4AF37] font-montserrat font-semibold mb-2">
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{story.date}</span>
              </div>

              <p className="text-xs sm:text-sm text-[#4A635B] leading-relaxed font-montserrat">
                {story.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
