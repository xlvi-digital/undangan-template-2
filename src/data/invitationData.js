import heroCoupleImg from "../assets/images/wedding_hero_couple_1785312660767.jpg";
import groomImg from "../assets/images/groom_portrait_1785312679489.jpg";
import brideImg from "../assets/images/bride_portrait_1785312691617.jpg";

export const defaultInvitationData = {
  groom: {
    fullName: "Aditya Pratama, S.T.",
    nickname: "Aditya",
    fatherName: "Bapak Dirran Sutarman",
    motherName: "Ibu Ratna Dewi",
    instagram: "@aditya",
    photoUrl: groomImg,
  },
  bride: {
    fullName: "Melati Anggraini, S.E.",
    nickname: "Melati",
    fatherName: "Bapak Melati Hermawan",
    motherName: "Ibu Sri Hastuti",
    instagram: "@melati",
    photoUrl: brideImg,
  },
  events: {
    akad: {
      date: "2025-12-12",
      time: "08.00 WIB - Selesai",
      locationName: "Gedung Ulhat Halasem Tarashaa",
      address: "Jl. Pamali Pempas No. 178035, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Gedung+Pernikahan+Jakarta",
    },
    resepsi: {
      date: "2025-12-12",
      time: "11.00 WIB - Selesai",
      locationName: "Gedung Vikat Halasam Tasorfina",
      address: "Jl. Pamali Pempna No. 178035, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Gedung+Resepsi+Jakarta",
    },
  },
  envelope: {
    bank1: {
      bankName: "Bank BCA",
      accountNumber: "216775770",
      accountOwner: "ADITYA PRATAMA",
    },
    bank2: {
      bankName: "Digital Kexening (MANDIRI)",
      accountNumber: "BAI:0000200",
      accountOwner: "MELATI ANGGRAINI",
    },
    giftAddress: {
      recipientName: "Aditya & Melati",
      fullAddress: "Jl. Pamali Pempas No. 178035, Jakarta Selatan",
      phoneNumber: "+62 812-3456-7890",
    },
  },
  config: {
    backgroundMusicUrl:
      "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-wedding-acoustic-114002.mp3",
    weddingHashtag: "#AdityaMelatiWedding",
    welcomeNote:
      "Apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kami.",
    heroImage: heroCoupleImg,
  },
};

export const cloneInvitationData = (data) => JSON.parse(JSON.stringify(data));
