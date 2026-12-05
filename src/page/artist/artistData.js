const portfolioImages = [
  {
    src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85",
    alt: "DJ performing beneath colorful stage lights",
    caption: "Live stage performance",
  },
  {
    src: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=85",
    alt: "Festival crowd enjoying a live performance",
    caption: "Festival crowd",
  },
  {
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    alt: "Audience gathered at a live music event",
    caption: "Live event",
  },
  {
    src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85",
    alt: "Concert audience under a bright stage",
    caption: "Concert experience",
  },
  {
    src: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=85",
    alt: "Musician performing on a concert stage",
    caption: "On-stage moments",
  },
  {
    src: "https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=1200&q=85",
    alt: "Live music venue filled with event lighting",
    caption: "Event atmosphere",
  },
];

export const artists = [
  {
    slug: "dj-alex-storm",
    name: "DJ Alex Storm",
    role: "EDM & Festival DJ",
    category: "EDM",
    image: "https://i.pinimg.com/1200x/ad/85/4f/ad854f5c5532534e5a65484f1a16ea1d.jpg",
    description:
      "High-energy festival sets with live crowd interaction, custom mashups and a sound built for unforgettable nights.",
    about:
      "DJ Alex Storm brings high-energy electronic music to festivals and large celebrations. Known for expressive transitions, custom mashups and an energetic connection with the crowd, each set is shaped around the event and its audience. Every performance is planned with the client, from opening ambience and set timing to the final encore, while keeping enough flexibility to respond to the energy of the dance floor.",
    price: "₹35,000",
    experience: "8+ years",
    workingExperience: [
      { year: "2018 - Present", title: "International & Festival Performances", detail: "Festival sets, college nights and large outdoor music events." },
      { year: "2016 - 2018", title: "Resident Club DJ", detail: "Prime-time sets and custom crowd-focused mashups." },
    ],
    specializations: ["EDM", "Progressive house", "Festival anthems", "Live mashups"],
    eventTypes: ["Music festivals", "College events", "Large celebrations"],
    portfolio: portfolioImages,
  },
  {
    slug: "aria-blaze",
    name: "Aria Blaze",
    role: "Club & Party DJ",
    category: "Club",
    image: "https://i.pinimg.com/1200x/ad/85/4f/ad854f5c5532534e5a65484f1a16ea1d.jpg",
    description:
      "A versatile club performer blending house, Bollywood and international party anthems into a seamless experience.",
    about:
      "Aria Blaze creates lively, versatile sets for clubs and private celebrations. Her music moves between house, Bollywood and international party favorites, with selections adapted to the energy of the room. Aria works closely with hosts and venue teams to build smooth transitions, keep the dance floor engaged and match the right music to every stage of the event.",
    price: "₹25,000",
    experience: "6+ years",
    workingExperience: [
      { year: "2020 - Present", title: "Club & Private Event Artist", detail: "Club residencies, private parties and late-night celebrations." },
      { year: "2018 - 2020", title: "Event DJ & Music Programmer", detail: "Curated party playlists and supported live event production." },
    ],
    specializations: ["House", "Bollywood", "Club mixes", "Party anthems"],
    eventTypes: ["Clubs", "Private parties", "Celebrations"],
    portfolio: portfolioImages,
  },
  {
    slug: "ryan-knight",
    name: "Ryan Knight",
    role: "Wedding Music Curator",
    category: "Wedding",
    image: "https://i.pinimg.com/1200x/ad/85/4f/ad854f5c5532534e5a65484f1a16ea1d.jpg",
    description:
      "Elegant celebrations with carefully curated music for ceremonies, receptions and every special wedding moment.",
    about:
      "Ryan Knight curates music for the many moments of a wedding celebration. From a relaxed ceremony soundtrack to a lively reception, the music is planned with the couple and tailored to their guests. Song requests, family traditions and event timelines are carefully coordinated so every entrance, toast and dance feels personal.",
    price: "₹30,000",
    experience: "7+ years",
    workingExperience: [
      { year: "2019 - Present", title: "Wedding Music Curator", detail: "Ceremony, cocktail and reception experiences for celebrations across the region." },
      { year: "2017 - 2019", title: "Event & Reception DJ", detail: "Managed music schedules and guest requests for social events." },
    ],
    specializations: ["Wedding sets", "Romantic classics", "Reception mixes", "Custom playlists"],
    eventTypes: ["Weddings", "Engagements", "Anniversaries"],
    portfolio: portfolioImages,
  },
  {
    slug: "neon-vibe",
    name: "Neon Vibe",
    role: "Bollywood & Retro DJ",
    category: "Bollywood",
    image: "https://i.pinimg.com/1200x/ad/85/4f/ad854f5c5532534e5a65484f1a16ea1d.jpg",
    description:
      "A crowd favorite delivering classic hits and modern Bollywood favorites for parties of every size.",
    about:
      "Neon Vibe brings together classic favorites and modern Bollywood music for an all-ages dance floor. Sets can lean into retro hits, current chart tracks or a mix of both, depending on the occasion. The performance adapts naturally to family audiences, guest demographics and the flow of each celebration.",
    price: "₹22,000",
    experience: "5+ years",
    workingExperience: [
      { year: "2021 - Present", title: "Bollywood & Retro Performer", detail: "Family celebrations, community events and destination parties." },
      { year: "2019 - 2021", title: "Party DJ & Emcee", detail: "Built high-energy sets with interactive audience segments." },
    ],
    specializations: ["Bollywood", "Retro hits", "Indian pop", "Dance mixes"],
    eventTypes: ["Family celebrations", "Parties", "Community events"],
    portfolio: portfolioImages,
  },
  {
    slug: "mia-nova",
    name: "Mia Nova",
    role: "Corporate Event DJ",
    category: "Corporate",
    image: "https://i.pinimg.com/1200x/ad/85/4f/ad854f5c5532534e5a65484f1a16ea1d.jpg",
    description:
      "Professional, polished and audience-ready entertainment for launches, dinners and large corporate events.",
    about:
      "Mia Nova provides polished music programming for professional events. From background music during dinner to upbeat tracks for a closing celebration, the set is planned to suit the event schedule and audience. Mia coordinates with event managers for announcements, branded moments and a clean, professional sound experience.",
    price: "₹28,000",
    experience: "9+ years",
    workingExperience: [
      { year: "2017 - Present", title: "Corporate Entertainment Specialist", detail: "Brand launches, conferences, awards nights and company dinners." },
      { year: "2015 - 2017", title: "Event DJ & Host", detail: "Managed event soundtracks and formal audience engagement." },
    ],
    specializations: ["Corporate events", "Lounge", "Pop", "Event soundtracks"],
    eventTypes: ["Product launches", "Company dinners", "Conferences"],
    portfolio: portfolioImages,
  },
];
