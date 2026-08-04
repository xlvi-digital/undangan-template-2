import React, { useEffect, useMemo, useState } from "react";
import { CoverModal } from "./components/CoverModal";
import { AudioPlayer } from "./components/AudioPlayer";
import { CountdownTimer } from "./components/CountdownTimer";
import { CoupleSection } from "./components/CoupleSection";
import { LoveStorySection } from "./components/LoveStorySection";
import { EventsSection } from "./components/EventsSection";
import { GallerySection } from "./components/GallerySection";
import { GiftSection } from "./components/GiftSection";
import { RsvpSection } from "./components/RsvpSection";
import { LocationModal } from "./components/LocationModal";
import { AdminSettings } from "./components/AdminSettings";
import { useInvitation } from "./InvitationContext";

import { loveStories, galleryImages, initialWishes } from "./data/weddingData";
import { Calendar } from "lucide-react";

export default function App() {
  const { invitationData } = useInvitation();
  const [isOpened, setIsOpened] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [recipientName, setRecipientName] = useState("Tamu Undangan");
  const [selectedMapEvent, setSelectedMapEvent] = useState(null);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  const coupleProfile = useMemo(
    () => ({
      groomName: invitationData.groom.nickname,
      groomFullName: invitationData.groom.fullName,
      groomParents: `${invitationData.groom.fatherName} & ${invitationData.groom.motherName}`,
      groomPhoto: invitationData.groom.photoUrl,
      groomSocials: {
        instagram: `https://instagram.com/${invitationData.groom.instagram.replace("@", "")}`,
      },
      brideName: invitationData.bride.nickname,
      brideFullName: invitationData.bride.fullName,
      brideParents: `${invitationData.bride.fatherName} & ${invitationData.bride.motherName}`,
      bridePhoto: invitationData.bride.photoUrl,
      brideSocials: {
        instagram: `https://instagram.com/${invitationData.bride.instagram.replace("@", "")}`,
      },
    }),
    [invitationData],
  );

  const accounts = useMemo(
    () =>
      [invitationData.envelope.bank1, invitationData.envelope.bank2].filter(
        Boolean,
      ),
    [invitationData],
  );

  const weddingEvents = useMemo(
    () => [
      {
        id: "akad",
        title: "Akad Nikah",
        day: "SABTU",
        date: invitationData.events.akad.date,
        time: invitationData.events.akad.time,
        locationName: invitationData.events.akad.locationName,
        address: invitationData.events.akad.address,
        mapUrl: invitationData.events.akad.mapUrl,
      },
      {
        id: "resepsi",
        title: "Resepsi",
        day: "SABTU",
        date: invitationData.events.resepsi.date,
        time: invitationData.events.resepsi.time,
        locationName: invitationData.events.resepsi.locationName,
        address: invitationData.events.resepsi.address,
        mapUrl: invitationData.events.resepsi.mapUrl,
      },
    ],
    [invitationData],
  );

  const [wishes, setWishes] = useState(() => {
    const saved = localStorage.getItem("wedding_wishes");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (error) {
        console.error("Failed to parse saved wishes", error);
      }
    }
    return initialWishes;
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get("to");
    if (toParam) {
      setRecipientName(toParam);
    }
  }, []);

  useEffect(() => {
    const syncPath = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", syncPath);
    return () => window.removeEventListener("popstate", syncPath);
  }, []);

  const handleAddWish = (newWish) => {
    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem("wedding_wishes", JSON.stringify(updated));
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setIsPlayingAudio(true);
  };

  if (currentPath.startsWith("/admin")) {
    return <AdminSettings />;
  }

  return (
    <div className="min-h-screen bg-[#F9F8F3] text-[#0F382C] font-sans selection:bg-[#0F382C]/20 selection:text-[#0F382C] relative overflow-x-hidden">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#0F382C]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#D4AF37]/15 rounded-full blur-[160px] pointer-events-none" />

      {!isOpened && (
        <CoverModal
          heroImage={invitationData.config.heroImage}
          recipientName={recipientName}
          onOpen={handleOpenInvitation}
          coupleNames={`${invitationData.groom.nickname} & ${invitationData.bride.nickname}`}
          eventDate={invitationData.events.akad.date}
          hashtag={invitationData.config.weddingHashtag}
        />
      )}

      <main
        className={`transition-opacity duration-1000 ${isOpened ? "opacity-100" : "opacity-0 pointer-events-none h-0 overflow-hidden"}`}
      >
        <section className="pt-8 pb-12 px-4 max-w-xl mx-auto text-center">
          <div className="bg-white border border-[#E6D5AC] arch-frame p-6 sm:p-8 shadow-xl relative overflow-hidden backdrop-blur-md">
            <div className="relative mx-auto w-64 h-80 mb-6 border-2 border-[#D4AF37] arch-image overflow-hidden shadow-md group bg-[#F9F8F3]">
              <img
                src={invitationData.config.heroImage}
                alt={`${invitationData.groom.nickname} & ${invitationData.bride.nickname}`}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F382C]/20 via-transparent to-transparent opacity-30" />
            </div>

            <p className="text-[#D4AF37] text-xs sm:text-sm tracking-[0.25em] uppercase font-cinzel font-semibold mb-1">
              The Wedding of
            </p>

            <h1 className="text-3xl sm:text-4xl font-cinzel-dec gold-gradient-text font-bold mb-2 leading-snug tracking-wide">
              {coupleProfile.groomName} & {coupleProfile.brideName}
            </h1>

            <div className="flex items-center justify-center gap-2 text-[#0F382C] font-cormorant font-bold text-lg sm:text-xl tracking-widest mb-4">
              <Calendar className="w-4.5 h-4.5 text-[#D4AF37]" />
              <span>{invitationData.events.akad.date}</span>
            </div>

            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-2" />
          </div>
        </section>

        <CountdownTimer />

        <CoupleSection profile={coupleProfile} />

        <LoveStorySection stories={loveStories} />

        <EventsSection
          events={weddingEvents}
          onOpenMap={(evt) => setSelectedMapEvent(evt)}
        />

        <GallerySection items={galleryImages} />

        <GiftSection
          accounts={accounts}
          giftAddress={invitationData.envelope.giftAddress}
        />

        <RsvpSection wishes={wishes} onAddWish={handleAddWish} />

        <footer className="py-12 px-4 text-center border-t border-[#E6D5AC] max-w-xl mx-auto space-y-3">
          <p className="font-cinzel text-xs text-[#D4AF37] font-semibold tracking-widest uppercase">
            Merupakan suatu kehormatan & kebahagiaan bagi kami
          </p>
          <p className="text-xs text-[#4A635B] font-montserrat max-w-sm mx-auto">
            {invitationData.config.welcomeNote}
          </p>
          <div className="pt-2">
            <p className="font-cinzel-dec text-3xl sm:text-4xl gold-gradient-text font-bold">
              {coupleProfile.groomName} & {coupleProfile.brideName}
            </p>
            <p className="text-[10px] text-[#4A635B] font-montserrat tracking-widest mt-2">
              {invitationData.config.weddingHashtag} •{" "}
              {invitationData.events.akad.date}
            </p>
          </div>
        </footer>
      </main>

      <AudioPlayer
        autoPlay={isPlayingAudio}
        audioSrc={invitationData.config.backgroundMusicUrl}
      />

      <LocationModal
        event={selectedMapEvent}
        onClose={() => setSelectedMapEvent(null)}
      />
    </div>
  );
}
