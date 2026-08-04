import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";

export const GallerySection = ({ items }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="py-12 px-4 max-w-2xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-cinzel-dec text-[#0F382C] font-bold mb-8 text-center tracking-wide">
        Gallery
      </h2>

      {/* Grid: 2 columns with gold border arch-framed images */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        {items.map((img) => (
          <div
            key={img.id}
            onClick={() => setSelectedImage(img)}
            className="group relative h-56 sm:h-72 border-2 border-[#D4AF37]/50 arch-image overflow-hidden cursor-pointer shadow-md bg-white"
          >
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
            />

            {/* Overlay hover effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F382C]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <span className="text-xs font-cinzel text-white flex items-center gap-1.5 font-semibold">
                <ZoomIn className="w-3.5 h-3.5 text-[#D4AF37]" />
                {img.title}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-[#0F382C]/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-3xl w-full flex flex-col items-center">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-[#D4AF37] p-2 rounded-full bg-white/20 border border-white/30 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="bg-white p-2 rounded-[20px] border border-[#E6D5AC] overflow-hidden shadow-2xl max-h-[80vh]">
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="max-h-[72vh] w-auto rounded-2xl object-contain"
              />
            </div>
            <p className="mt-4 font-cinzel text-white text-base font-semibold">
              {selectedImage.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
