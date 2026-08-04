import React, { useState } from "react";
import {
  Copy,
  Check,
  Gift,
  CreditCard,
  QrCode,
  MapPin,
  Phone,
} from "lucide-react";

export const GiftSection = ({ accounts, giftAddress }) => {
  const [copiedAccount, setCopiedAccount] = useState(null);
  const [showQrisModal, setShowQrisModal] = useState(false);

  const handleCopy = (accNumber) => {
    navigator.clipboard.writeText(accNumber);
    setCopiedAccount(accNumber);
    setTimeout(() => {
      setCopiedAccount(null);
    }, 3000);
  };

  return (
    <section className="py-12 px-4 max-w-xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-cinzel-dec text-[#0F382C] font-bold mb-4 text-center tracking-wide flex items-center justify-center gap-2">
        <Gift className="w-6 h-6 text-[#D4AF37]" />
        <span>Wedding Gift</span>
      </h2>

      <div className="bg-white border border-[#E6D5AC] rounded-[20px] p-6 sm:p-8 shadow-lg text-center backdrop-blur-md">
        <p className="text-xs sm:text-sm text-[#4A635B] font-montserrat mb-6 leading-relaxed max-w-md mx-auto">
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun
          jika Anda ingin memberikan hadiah, Anda dapat mengirimkannya secara
          digital melalui rekening di bawah ini:
        </p>

        <div className="space-y-4 mb-6">
          {accounts.map((acc, index) => (
            <div
              key={index}
              className="p-4 rounded-2xl border border-[#E6D5AC] bg-[#F9F8F3] flex flex-col items-center justify-between gap-3 text-center"
            >
              <div className="flex items-center gap-2 text-[#0F382C] font-cinzel font-bold text-sm">
                <CreditCard className="w-4 h-4 text-[#D4AF37]" />
                <span>{acc.bankName}</span>
              </div>

              <div className="font-mono text-lg sm:text-xl font-bold tracking-widest text-[#0F382C] bg-white py-1.5 px-4 rounded-xl border border-[#E6D5AC] shadow-sm">
                {acc.accountNumber}
              </div>

              <p className="text-xs text-[#4A635B] font-montserrat">
                a.n {acc.accountHolder}
              </p>

              <button
                onClick={() => handleCopy(acc.accountNumber)}
                id={`copy-acc-btn-${index}`}
                className="gold-btn py-2 px-6 rounded-full text-xs font-montserrat tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer shadow hover:scale-105 transition-transform mt-1"
              >
                {copiedAccount === acc.accountNumber ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0F382C]" />
                    <span>Berhasil Disalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#0F382C]" />
                    <span>Salin Rekening</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {giftAddress && (
          <div className="mb-6 rounded-2xl border border-[#E6D5AC] bg-[#F9F8F3] p-4 text-left">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
              Alamat Pengiriman Hadiah
            </p>
            <div className="space-y-2 text-sm text-[#0F382C]">
              <div className="flex items-start gap-2">
                <Gift className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                <span>{giftAddress.recipientName}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                <span>{giftAddress.fullAddress}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                <span>{giftAddress.phoneNumber}</span>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setShowQrisModal(true)}
          className="inline-flex items-center gap-2 text-xs font-montserrat font-semibold text-[#0F382C] hover:text-[#D4AF37] underline decoration-[#D4AF37]/50 underline-offset-4 cursor-pointer"
        >
          <QrCode className="w-4 h-4 text-[#D4AF37]" />
          <span>Tampilkan QRIS Amplop Digital</span>
        </button>
      </div>

      {/* QRIS Modal */}
      {showQrisModal && (
        <div className="fixed inset-0 z-50 bg-[#0F382C]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E6D5AC] rounded-[20px] p-6 max-w-sm w-full text-center relative shadow-2xl">
            <h3 className="text-2xl font-cinzel-dec gold-gradient-text font-bold mb-2">
              QRIS Amplop Digital
            </h3>
            <p className="text-xs text-[#4A635B] mb-4 font-montserrat">
              Scan menggunakan GoPay, OVO, Dana, ShopeePay, atau Mobile Banking
            </p>

            <div className="bg-[#F9F8F3] p-4 rounded-2xl max-w-[200px] mx-auto mb-4 border-2 border-[#D4AF37]">
              {/* Simulated QR Code SVG */}
              <svg
                className="w-full h-auto text-[#0F382C]"
                viewBox="0 0 100 100"
              >
                <path
                  fill="currentColor"
                  d="M0,0 h30 v30 h-30 z M40,0 h20 v10 h-20 z M70,0 h30 v30 h-30 z M10,10 h10 v10 h-10 z M80,10 h10 v10 h-10 z M0,40 h10 v20 h-10 z M20,40 h20 v10 h-20 z M50,30 h10 v30 h-10 z M70,40 h20 v20 h-20 z M0,70 h30 v30 h-30 z M10,80 h10 v10 h-10 z M40,70 h30 v10 h-30 z M80,70 h20 v30 h-20 z M50,80 h20 v20 h-20 z"
                />
              </svg>
            </div>

            <p className="text-xs font-bold text-[#0F382C] font-cormorant text-sm mb-4">
              A.N ADITYA PRATAMA & MELATI
            </p>

            <button
              onClick={() => setShowQrisModal(false)}
              className="gold-btn py-2 px-6 rounded-full text-xs font-montserrat uppercase cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
