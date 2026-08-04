import React, { useState } from "react";
import { Settings, X, Save, RotateCcw, UserCheck } from "lucide-react";

export const AdminPanelModal = ({
  profile,
  recipientName,
  accounts,
  onSaveProfile,
  onSaveRecipient,
  onSaveAccounts,
  onReset,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [groomName, setGroomName] = useState(profile.groomName);
  const [groomParents, setGroomParents] = useState(profile.groomParents);
  const [brideName, setBrideName] = useState(profile.brideName);
  const [brideParents, setBrideParents] = useState(profile.brideParents);
  const [guestNameInput, setGuestNameInput] = useState(recipientName);

  const [bank1Acc, setBank1Acc] = useState(
    accounts[0]?.accountNumber || "216775770",
  );
  const [bank2Acc, setBank2Acc] = useState(
    accounts[1]?.accountNumber || "BAI:0000200",
  );

  const handleSave = () => {
    onSaveProfile({
      ...profile,
      groomName,
      groomParents,
      brideName,
      brideParents,
    });
    onSaveRecipient(guestNameInput);

    onSaveAccounts([
      {
        bankName: "Bank BCA",
        accountNumber: bank1Acc,
        accountHolder: groomName.toUpperCase(),
      },
      {
        bankName: "Digital Rekening (MANDIRI)",
        accountNumber: bank2Acc,
        accountHolder: brideName.toUpperCase(),
      },
    ]);

    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Gear Settings Button */}
      <button
        onClick={() => setIsOpen(true)}
        title="Pengaturan Undangan"
        className="fixed bottom-5 left-5 z-40 w-10 h-10 rounded-full bg-white border border-[#E6D5AC] text-[#0F382C] flex items-center justify-center hover:bg-[#F9F8F3] transition-colors shadow-lg backdrop-blur-md cursor-pointer"
      >
        <Settings className="w-5 h-5" />
      </button>

      {/* Settings Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-[#0F382C]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E6D5AC] rounded-[20px] p-6 max-w-md w-full relative shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-[#0F382C] hover:text-[#D4AF37] p-1.5 rounded-full bg-[#F9F8F3] border border-[#E6D5AC] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-cinzel-dec gold-gradient-text font-bold text-center">
              Pengaturan Undangan
            </h3>
            <p className="text-xs text-[#4A635B] text-center font-montserrat">
              Ubah data pengantin, tamu undangan, dan rekening hadiah secara
              langsung.
            </p>

            <div className="space-y-3 pt-2 font-montserrat">
              <div>
                <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                  Nama Tamu Undangan (Kepada Yth)
                </label>
                <input
                  type="text"
                  value={guestNameInput}
                  onChange={(e) => setGuestNameInput(e.target.value)}
                  className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl p-2.5 text-xs text-[#0F382C] focus:outline-none focus:border-[#D4AF37] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                    Nama Pengantin Pria
                  </label>
                  <input
                    type="text"
                    value={groomName}
                    onChange={(e) => setGroomName(e.target.value)}
                    className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl p-2.5 text-xs text-[#0F382C] focus:outline-none focus:border-[#D4AF37] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                    Nama Pengantin Wanita
                  </label>
                  <input
                    type="text"
                    value={brideName}
                    onChange={(e) => setBrideName(e.target.value)}
                    className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl p-2.5 text-xs text-[#0F382C] focus:outline-none focus:border-[#D4AF37] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                  Orang Tua Pengantin Pria
                </label>
                <input
                  type="text"
                  value={groomParents}
                  onChange={(e) => setGroomParents(e.target.value)}
                  className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl p-2.5 text-xs text-[#0F382C] focus:outline-none focus:border-[#D4AF37] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                  Orang Tua Pengantin Wanita
                </label>
                <input
                  type="text"
                  value={brideParents}
                  onChange={(e) => setBrideParents(e.target.value)}
                  className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl p-2.5 text-xs text-[#0F382C] focus:outline-none focus:border-[#D4AF37] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                    No. Rekening BCA
                  </label>
                  <input
                    type="text"
                    value={bank1Acc}
                    onChange={(e) => setBank1Acc(e.target.value)}
                    className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl p-2.5 text-xs text-[#0F382C] font-mono focus:outline-none focus:border-[#D4AF37] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-cinzel font-semibold text-[#0F382C] mb-1">
                    No. Rekening Mandiri
                  </label>
                  <input
                    type="text"
                    value={bank2Acc}
                    onChange={(e) => setBank2Acc(e.target.value)}
                    className="w-full bg-[#F9F8F3] border border-[#E6D5AC] rounded-xl p-2.5 text-xs text-[#0F382C] font-mono focus:outline-none focus:border-[#D4AF37] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-3">
              <button
                onClick={handleSave}
                className="flex-1 gold-btn py-2.5 px-4 rounded-xl text-xs font-montserrat font-bold uppercase flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                <Save className="w-4 h-4 text-[#0F382C]" />
                <span>Simpan Perubahan</span>
              </button>

              <button
                onClick={() => {
                  onReset();
                  setIsOpen(false);
                }}
                title="Reset ke Default"
                className="p-2.5 rounded-xl border border-[#E6D5AC] bg-[#F9F8F3] text-[#0F382C] hover:bg-[#0F382C] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
