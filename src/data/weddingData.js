import heroCoupleImg from "../assets/images/wedding_hero_couple_1785312660767.jpg";
import groomImg from "../assets/images/groom_portrait_1785312679489.jpg";
import brideImg from "../assets/images/bride_portrait_1785312691617.jpg";
import engagementImg from "../assets/images/engagement_couple_1785312707667.jpg";
import firstMeetImg from "../assets/images/first_meet_couple_1785312722887.jpg";
import gallery1Img from "../assets/images/gallery_photo_1_1785312737456.jpg";
import gallery2Img from "../assets/images/gallery_photo_2_1785312749368.jpg";

export const initialCoupleProfile = {
  groomName: "Aditya",
  groomFullName: "Aditya Pratama, S.T.",
  groomParents: "Putera dari Bapak Dirran Sutarman & Ibu Ratna Dewi",
  groomPhoto: groomImg,
  groomSocials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
  },
  brideName: "Melati",
  brideFullName: "Melati Anggraini, S.E.",
  brideParents: "Puteri dari Bapak Melati Hermawan & Ibu Sri Hastuti",
  bridePhoto: brideImg,
  brideSocials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
};

export const weddingHeroImage = heroCoupleImg;

export const weddingDate = new Date("2025-12-12T08:00:00+07:00");

export const quranQuote = {
  text: "Dan di antara tanda-tanda (kebesaran-Nya) ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
  source: "(QS. Ar-Rum: 21)",
};

export const loveStories = [
  {
    id: "story-1",
    title: "First Meet",
    date: "12 Januari 2023",
    description:
      "Pertemuan pertama kami yang tidak disengaja di sebuah kedai kopi. Dari perbincangan hangat tentang impian, tumbuh rasa nyaman yang membawa kami pada perjalanan indah ini.",
    image: firstMeetImg,
  },
  {
    id: "story-2",
    title: "Engagement",
    date: "8 Januari 2025",
    description:
      "Dengan restu dan doa dari kedua orang tua serta keluarga besar, kami mengikat janji suci pertunangan sebagai langkah awal menuju kehidupan pernikahan.",
    image: engagementImg,
  },
];

export const weddingEvents = [
  {
    id: "akad",
    title: "Akad Nikah",
    day: "SABTU",
    date: "12 DESEMBER 2025",
    time: "08.00 WIB - SELESAI",
    locationName: "Gedung Ulhat Halasem Tarashaa",
    address: "Jl. Pamali Pempas No. 178035, Jakarta Selatan",
    mapUrl: "https://maps.google.com/?q=Gedung+Pernikahan+Jakarta",
  },
  {
    id: "resepsi",
    title: "Resepsi",
    day: "SABTU",
    date: "12 DESEMBER 2025",
    time: "11.00 WIB - SELESAI",
    locationName: "Gedung Vikat Halasam Tasorfina",
    address: "Jl. Pamali Pempna No. 178035, Jakarta Selatan",
    mapUrl: "https://maps.google.com/?q=Gedung+Resepsi+Jakarta",
  },
];

export const galleryImages = [
  { id: "1", url: heroCoupleImg, title: "Aditya & Melati" },
  { id: "2", url: gallery1Img, title: "Momen Kebersamaan" },
  { id: "3", url: engagementImg, title: "Hari Pertunangan" },
  { id: "4", url: gallery2Img, title: "Cinta & Kebahagiaan" },
];

export const bankAccounts = [
  {
    bankName: "Bank BCA",
    accountNumber: "216775770",
    accountHolder: "ADITYA PRATAMA",
  },
  {
    bankName: "Digital Kexening (MANDIRI)",
    accountNumber: "BAI:0000200",
    accountHolder: "MELATI ANGGRAINI",
  },
];

export const initialWishes = [
  {
    id: "wish-1",
    name: "Budi & Keluarga",
    message:
      "Selamat untuk Aditya dan Melati! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Dilancarkan sampai hari H ya!",
    attendance: "hadir",
    guestCount: 2,
    timestamp: "2 jam yang lalu",
  },
  {
    id: "wish-2",
    name: "Sarah Amalia",
    message:
      "Happy wedding Aditya & Melati! Cantik dan ganteng banget kalian, pasangan serasi dunia akhirat.",
    attendance: "hadir",
    guestCount: 1,
    timestamp: "5 jam yang lalu",
  },
  {
    id: "wish-3",
    name: "Rian Prasetyo",
    message:
      "Selamat Dit! Maaf belum bisa hadir karena masih di luar kota, tapi doa terbaik selalu untuk kalian berdua.",
    attendance: "tidak_hadir",
    guestCount: 0,
    timestamp: "1 hari yang lalu",
  },
];
