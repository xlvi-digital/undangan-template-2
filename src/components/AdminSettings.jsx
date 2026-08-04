import React, { useMemo, useState } from "react";
import {
  Download,
  RotateCcw,
  Save,
  ShieldCheck,
  UserCircle2,
  MapPinned,
  Gift,
  Music4,
} from "lucide-react";
import { useInvitation } from "../InvitationContext";

const tabs = [
  { id: "pengantin", label: "Data Pengantin", icon: UserCircle2 },
  { id: "acara", label: "Waktu & Lokasi", icon: MapPinned },
  { id: "amplop", label: "Amplop Digital", icon: Gift },
  { id: "media", label: "Media & Musik", icon: Music4 },
];

const Field = ({ label, value, onChange, type = "text", placeholder = "" }) => (
  <label className="block space-y-2">
    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4A635B]">
      {label}
    </span>
    <input
      type={type}
      value={value ?? ""}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="w-full rounded-2xl border border-[#E6D5AC] bg-white px-4 py-3 text-sm text-[#0F382C] shadow-sm outline-none transition focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
    />
  </label>
);

const TextAreaField = ({ label, value, onChange, placeholder = "" }) => (
  <label className="block space-y-2">
    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4A635B]">
      {label}
    </span>
    <textarea
      value={value ?? ""}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      rows={4}
      className="w-full rounded-2xl border border-[#E6D5AC] bg-white px-4 py-3 text-sm text-[#0F382C] shadow-sm outline-none transition focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
    />
  </label>
);

const ObjectFieldGroup = ({ title, children }) => (
  <div className="rounded-[20px] border border-[#E6D5AC] bg-white p-4 sm:p-5 shadow-sm">
    <h3 className="mb-4 text-lg font-cinzel-dec text-[#0F382C] font-bold">
      {title}
    </h3>
    <div className="grid gap-4 md:grid-cols-2">{children}</div>
  </div>
);

export const AdminSettings = () => {
  const { invitationData, updateInvitationData, resetInvitationData } =
    useInvitation();
  const [activeTab, setActiveTab] = useState("pengantin");
  const [statusMessage, setStatusMessage] = useState(
    "Changes are saved locally for instant preview.",
  );

  const exportConfig = () => {
    const blob = new Blob([JSON.stringify(invitationData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "wedding-config.json";
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage("JSON config exported successfully.");
  };

  const saveAndPreview = () => {
    setStatusMessage("Settings updated and stored in LocalStorage.");
  };

  const resetAll = () => {
    resetInvitationData();
    setStatusMessage("Default invitation settings restored.");
  };

  const tabContent = useMemo(() => {
    if (activeTab === "pengantin") {
      return (
        <div className="space-y-5">
          <ObjectFieldGroup title="Data Groom">
            <Field
              label="Full Name"
              value={invitationData.groom.fullName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  groom: { ...current.groom, fullName: value },
                }))
              }
            />
            <Field
              label="Nickname"
              value={invitationData.groom.nickname}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  groom: { ...current.groom, nickname: value },
                }))
              }
            />
            <Field
              label="Father's Name"
              value={invitationData.groom.fatherName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  groom: { ...current.groom, fatherName: value },
                }))
              }
            />
            <Field
              label="Mother's Name"
              value={invitationData.groom.motherName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  groom: { ...current.groom, motherName: value },
                }))
              }
            />
            <Field
              label="Instagram"
              value={invitationData.groom.instagram}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  groom: { ...current.groom, instagram: value },
                }))
              }
            />
            <Field
              label="Photo URL"
              value={invitationData.groom.photoUrl}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  groom: { ...current.groom, photoUrl: value },
                }))
              }
            />
          </ObjectFieldGroup>

          <ObjectFieldGroup title="Data Bride">
            <Field
              label="Full Name"
              value={invitationData.bride.fullName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  bride: { ...current.bride, fullName: value },
                }))
              }
            />
            <Field
              label="Nickname"
              value={invitationData.bride.nickname}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  bride: { ...current.bride, nickname: value },
                }))
              }
            />
            <Field
              label="Father's Name"
              value={invitationData.bride.fatherName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  bride: { ...current.bride, fatherName: value },
                }))
              }
            />
            <Field
              label="Mother's Name"
              value={invitationData.bride.motherName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  bride: { ...current.bride, motherName: value },
                }))
              }
            />
            <Field
              label="Instagram"
              value={invitationData.bride.instagram}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  bride: { ...current.bride, instagram: value },
                }))
              }
            />
            <Field
              label="Photo URL"
              value={invitationData.bride.photoUrl}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  bride: { ...current.bride, photoUrl: value },
                }))
              }
            />
          </ObjectFieldGroup>
        </div>
      );
    }

    if (activeTab === "acara") {
      return (
        <div className="space-y-5">
          <ObjectFieldGroup title="Akad">
            <Field
              label="Date"
              type="date"
              value={invitationData.events.akad.date}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  events: {
                    ...current.events,
                    akad: { ...current.events.akad, date: value },
                  },
                }))
              }
            />
            <Field
              label="Time"
              value={invitationData.events.akad.time}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  events: {
                    ...current.events,
                    akad: { ...current.events.akad, time: value },
                  },
                }))
              }
            />
            <Field
              label="Location Name"
              value={invitationData.events.akad.locationName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  events: {
                    ...current.events,
                    akad: { ...current.events.akad, locationName: value },
                  },
                }))
              }
            />
            <Field
              label="Address"
              value={invitationData.events.akad.address}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  events: {
                    ...current.events,
                    akad: { ...current.events.akad, address: value },
                  },
                }))
              }
            />
            <div className="md:col-span-2">
              <Field
                label="Google Maps Embed/Link"
                value={invitationData.events.akad.mapUrl}
                onChange={(value) =>
                  updateInvitationData((current) => ({
                    ...current,
                    events: {
                      ...current.events,
                      akad: { ...current.events.akad, mapUrl: value },
                    },
                  }))
                }
              />
            </div>
          </ObjectFieldGroup>

          <ObjectFieldGroup title="Resepsi">
            <Field
              label="Date"
              type="date"
              value={invitationData.events.resepsi.date}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  events: {
                    ...current.events,
                    resepsi: { ...current.events.resepsi, date: value },
                  },
                }))
              }
            />
            <Field
              label="Time"
              value={invitationData.events.resepsi.time}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  events: {
                    ...current.events,
                    resepsi: { ...current.events.resepsi, time: value },
                  },
                }))
              }
            />
            <Field
              label="Location Name"
              value={invitationData.events.resepsi.locationName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  events: {
                    ...current.events,
                    resepsi: { ...current.events.resepsi, locationName: value },
                  },
                }))
              }
            />
            <Field
              label="Address"
              value={invitationData.events.resepsi.address}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  events: {
                    ...current.events,
                    resepsi: { ...current.events.resepsi, address: value },
                  },
                }))
              }
            />
            <div className="md:col-span-2">
              <Field
                label="Google Maps Embed/Link"
                value={invitationData.events.resepsi.mapUrl}
                onChange={(value) =>
                  updateInvitationData((current) => ({
                    ...current,
                    events: {
                      ...current.events,
                      resepsi: { ...current.events.resepsi, mapUrl: value },
                    },
                  }))
                }
              />
            </div>
          </ObjectFieldGroup>
        </div>
      );
    }

    if (activeTab === "amplop") {
      return (
        <div className="space-y-5">
          <ObjectFieldGroup title="Bank 1">
            <Field
              label="Bank Name"
              value={invitationData.envelope.bank1.bankName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  envelope: {
                    ...current.envelope,
                    bank1: { ...current.envelope.bank1, bankName: value },
                  },
                }))
              }
            />
            <Field
              label="Account Number"
              value={invitationData.envelope.bank1.accountNumber}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  envelope: {
                    ...current.envelope,
                    bank1: { ...current.envelope.bank1, accountNumber: value },
                  },
                }))
              }
            />
            <div className="md:col-span-2">
              <Field
                label="Account Owner Name"
                value={invitationData.envelope.bank1.accountOwner}
                onChange={(value) =>
                  updateInvitationData((current) => ({
                    ...current,
                    envelope: {
                      ...current.envelope,
                      bank1: { ...current.envelope.bank1, accountOwner: value },
                    },
                  }))
                }
              />
            </div>
          </ObjectFieldGroup>

          <ObjectFieldGroup title="Bank 2 (Optional)">
            <Field
              label="Bank Name"
              value={invitationData.envelope.bank2.bankName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  envelope: {
                    ...current.envelope,
                    bank2: { ...current.envelope.bank2, bankName: value },
                  },
                }))
              }
            />
            <Field
              label="Account Number"
              value={invitationData.envelope.bank2.accountNumber}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  envelope: {
                    ...current.envelope,
                    bank2: { ...current.envelope.bank2, accountNumber: value },
                  },
                }))
              }
            />
            <div className="md:col-span-2">
              <Field
                label="Account Owner Name"
                value={invitationData.envelope.bank2.accountOwner}
                onChange={(value) =>
                  updateInvitationData((current) => ({
                    ...current,
                    envelope: {
                      ...current.envelope,
                      bank2: { ...current.envelope.bank2, accountOwner: value },
                    },
                  }))
                }
              />
            </div>
          </ObjectFieldGroup>

          <ObjectFieldGroup title="Gift Address">
            <Field
              label="Recipient Name"
              value={invitationData.envelope.giftAddress.recipientName}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  envelope: {
                    ...current.envelope,
                    giftAddress: {
                      ...current.envelope.giftAddress,
                      recipientName: value,
                    },
                  },
                }))
              }
            />
            <Field
              label="Phone Number"
              value={invitationData.envelope.giftAddress.phoneNumber}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  envelope: {
                    ...current.envelope,
                    giftAddress: {
                      ...current.envelope.giftAddress,
                      phoneNumber: value,
                    },
                  },
                }))
              }
            />
            <div className="md:col-span-2">
              <Field
                label="Full Delivery Address"
                value={invitationData.envelope.giftAddress.fullAddress}
                onChange={(value) =>
                  updateInvitationData((current) => ({
                    ...current,
                    envelope: {
                      ...current.envelope,
                      giftAddress: {
                        ...current.envelope.giftAddress,
                        fullAddress: value,
                      },
                    },
                  }))
                }
              />
            </div>
          </ObjectFieldGroup>
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <ObjectFieldGroup title="Media & Musik">
          <div className="md:col-span-2">
            <Field
              label="Background Music URL"
              value={invitationData.config.backgroundMusicUrl}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  config: { ...current.config, backgroundMusicUrl: value },
                }))
              }
            />
          </div>
          <Field
            label="Custom Wedding Hashtag"
            value={invitationData.config.weddingHashtag}
            onChange={(value) =>
              updateInvitationData((current) => ({
                ...current,
                config: { ...current.config, weddingHashtag: value },
              }))
            }
          />
          <Field
            label="Hero Image URL"
            value={invitationData.config.heroImage}
            onChange={(value) =>
              updateInvitationData((current) => ({
                ...current,
                config: { ...current.config, heroImage: value },
              }))
            }
          />
          <div className="md:col-span-2">
            <TextAreaField
              label="Welcome Note"
              value={invitationData.config.welcomeNote}
              onChange={(value) =>
                updateInvitationData((current) => ({
                  ...current,
                  config: { ...current.config, welcomeNote: value },
                }))
              }
            />
          </div>
        </ObjectFieldGroup>
      </div>
    );
  }, [activeTab, invitationData, updateInvitationData]);

  return (
    <div className="min-h-screen bg-[#F9F8F3] px-4 py-8 text-[#0F382C]">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-[28px] border border-[#E6D5AC] bg-white p-6 shadow-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
                Admin Settings
              </p>
              <h1 className="font-cinzel-dec text-3xl sm:text-4xl font-bold text-[#0F382C]">
                Invitation Control Center
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={saveAndPreview}
                className="gold-btn rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] flex items-center gap-2"
              >
                <Save className="h-4 w-4" />
                Save
              </button>
              <button
                onClick={exportConfig}
                className="emerald-btn rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Export JSON Config
              </button>
              <button
                onClick={resetAll}
                className="rounded-full border border-[#E6D5AC] bg-[#F9F8F3] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] flex items-center gap-2 text-[#0F382C]"
              >
                <RotateCcw className="h-4 w-4" />
                Reset to Default
              </button>
            </div>
          </div>
          <p className="mt-3 text-sm text-[#4A635B]">{statusMessage}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-[24px] border border-[#E6D5AC] bg-white p-4 shadow-lg">
            <div className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                      activeTab === tab.id
                        ? "bg-[#0F382C] text-white shadow-md"
                        : "bg-[#F9F8F3] text-[#0F382C] hover:bg-[#F4E8C1]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="rounded-[24px] border border-[#E6D5AC] bg-white p-4 sm:p-6 shadow-lg">
            <div className="mb-5 flex items-center gap-2 text-[#D4AF37]">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em]">
                Live editor
              </span>
            </div>
            {tabContent}
          </section>
        </div>
      </div>
    </div>
  );
};
