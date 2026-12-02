/**
 * wedding-data.js — Customer-facing editable data layer for ivory-waltz
 * Edit this file to update couple names, parents, dates, venue, Islamic verse, schedule, and photos.
 */

window.WEDDING_DATA = {
  couple: {
    bride: "Shahasin",
    groom: "Shihad",
    brideFull: "Shahasin Iqbal",
    groomFull: "Mohamed Shihad",
    brideParents: "D/o Mr. Muhammed Iqbal & Mrs. Shanooja Iqbal · Ponnath House, Vadanappally, Ganeshamangalam, Thrissur Dist",
    groomParents: "Sons of Mr. Shamsudheen Naranath & Mrs. Shameena Shamsudheen · Naranath House, Kalloor, Vadakkekad, Thrissur Dist",
    hashtag: "#ShihadWedsShahasin",
    monogram: "S · S",
    eyebrow: "Naranath Family",
    couples: [
      {
        groom: "Mohamed Shihad",
        groomShort: "Shihad",
        bride: "Shahasin Iqbal",
        brideShort: "Shahasin",
        brideParents: "D/o Mr. Muhammed Iqbal & Mrs. Shanooja Iqbal",
        brideAddress: "Ponnath House, Vadanappally, Ganeshamangalam, Thrissur Dist",
      },
      {
        groom: "Mohamed Shanidh",
        groomShort: "Shanidh",
        bride: "Raniya Shameer",
        brideShort: "Raniya",
        brideParents: "D/o Mr. Muhammed Shameer & Mrs. Fincy Shameer",
        brideAddress: "Naduthara House, Ottupaara, Thrissur Dist",
      },
    ],
    groomsParents: "Sons of Mr. Shamsudheen Naranath & Mrs. Shameena Shamsudheen",
    groomsAddress: "Naranath House, Kalloor, Vadakkekad, Thrissur Dist",
    contactPhone: "7591907405",
    familySignoff: "Naranath Family",
    familyMembers: "Zayan • Zyva • Zaima",
  },

  wedding: {
    dateISO: "2026-12-21T16:00:00+05:30",
    endISO: "2026-12-21T20:00:00+05:30",
    dateLabel: "Monday, 21st December 2026",
    timeLabel: "Reception · 4:00 PM – 8:00 PM",
  },

  venue: {
    name: "KP Namboodiri's Auditorium",
    address: "Vadakkekad, Thrissur Dist",
    mapsQuery: "KP Namboodiri's Auditorium, Vadakkekad, Thrissur, Kerala 680518",
    mapsUrl: "https://maps.app.goo.gl/nWD4i46WCNbGJJaP8?g_st=ic",
  },

  verse: {
    arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    ayahArabic: "وَخَلَقْنَاكُمْ أَزْوَاجًا",
    ayahTranslation: "And We created you in pairs",
    text: "By the grace of Almighty Allah, we joyfully invite you and your family to celebrate the marriage of our sons.",
  },

  events: [
    {
      name: "Wedding Reception",
      eyebrow: "The celebration",
      icon: "heart",
      date: "Monday, 21st December 2026",
      dayLabel: "Monday",
      dayNum: "21",
      monthLabel: "December 2026",
      time: "4:00 PM to 8:00 PM",
      venue: "KP Namboodiri's Auditorium, Vadakkekad, Thrissur Dist",
      note: "With grateful hearts, the Naranath family welcomes you to share in our joy and blessings.",
    },
  ],

  program: [
    { name: "Reception Begins", time: "4:00 PM" },
    { name: "Celebrations & Dinner", time: "4:00 PM – 8:00 PM" },
    { name: "Reception Concludes", time: "8:00 PM" },
  ],

  sections: {
    events: true,
    venue: true,
    countdown: true,
  },

  music: {
    enabled: true,
    label: "Piano",
  },

  images: {
    couple: "./editable/assets/layer-couple.png",
    background: "./editable/assets/layer-01-background.png",
    shadows: "./editable/assets/layer-02-shadows.png",
    groom: "./editable/assets/layer-03-groom.png",
    bride: "./editable/assets/layer-04-bride.png",
    bouquet: "./editable/assets/layer-05-bouquet.png",
    heroComposite: "./editable/assets/hero-composite.jpg",
  },
};
