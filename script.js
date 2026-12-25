
const translations = {
  hi: {
    home: "होम",
    videos: "वीडियो",
    stotras: "स्तोत्र एवं मंत्र",
    about: "हमारे बारे में",
    eyebrow: "शान्ति • श्रद्धा • साधना",
    heroTitle: "मंत्रों में शांति,<br>भक्ति में शक्ति।",
    heroText: "प्राचीन मंत्रों, दिव्य स्तोत्रों और भक्तिमय संगीत के साथ अपनी साधना को बनाइए और भी मधुर।",
    explore: "भक्ति संगीत सुनें",
    subscribe: "YouTube पर जुड़ें ↗",
    introTitle: "आपका अपना भक्ति-संग्रह",
    introText: "यहाँ सुनें मंत्र, पढ़ें संस्कृत स्तोत्र और खोजें अपने आराध्य से जुड़ा भक्तिमय संगीत।",
    listen: "LISTEN & FEEL",
    latest: "नवीनतम भक्ति संगीत",
    allVideos: "सभी वीडियो ↗",
    discover: "DISCOVER",
    deities: "आराध्य के अनुसार खोजें",
    library: "मंत्र एवं स्तोत्र लाइब्रेरी",
    aboutTitle: "भक्ति को हर हृदय तक पहुँचाना",
    aboutText: "MT Bhakti Music का उद्देश्य मंत्रों, स्तोत्रों और भक्तिमय संगीत के माध्यम से भारतीय आध्यात्मिक परंपरा को सरल और सुंदर रूप में प्रस्तुत करना है।"
  },
  en: {
    home: "Home",
    videos: "Videos",
    stotras: "Stotras & Mantras",
    about: "About",
    eyebrow: "PEACE • FAITH • DEVOTION",
    heroTitle: "Find peace in mantras,<br>strength in devotion.",
    heroText: "Enrich your spiritual journey with sacred mantras, divine stotras and devotional music.",
    explore: "Explore devotional music",
    subscribe: "Join on YouTube ↗",
    introTitle: "Your devotional library",
    introText: "Listen to mantras, read Sanskrit stotras and discover devotional music.",
    listen: "LISTEN & FEEL",
    latest: "Latest devotional music",
    allVideos: "All videos ↗",
    discover: "DISCOVER",
    deities: "Explore by deity",
    library: "Mantra & Stotra Library",
    aboutTitle: "Bringing devotion closer to every heart",
    aboutText: "MT Bhakti Music presents Indian spiritual traditions through devotional music."
  },
  sa: {
    home: "मुखपृष्ठम्",
    videos: "दृश्यगीतानि",
    stotras: "स्तोत्राणि मन्त्राश्च",
    about: "अस्मद्विषये",
    eyebrow: "शान्तिः • श्रद्धा • साधना",
    heroTitle: "मन्त्रेषु शान्तिः,<br>भक्तौ शक्तिः।",
    heroText: "पवित्रमन्त्रैः दिव्यस्तोत्रैः भक्तिसङ्गीतेन च स्वसाधनां मधुरां कुरुत।",
    explore: "भक्तिसङ्गीतं शृणुत",
    subscribe: "YouTube मध्ये युज्यताम् ↗",
    introTitle: "भक्तिसङ्ग्रहः",
    introText: "अत्र मन्त्रान् शृणुत, संस्कृतस्तोत्राणि पठत।",
    listen: "शृणुत अनुभवन्तु",
    latest: "नूतनानि भक्तिगीतानि",
    allVideos: "सर्वाणि गीतानि ↗",
    discover: "अन्वेषणम्",
    deities: "आराध्येन अन्वेषणम्",
    library: "मन्त्रस्तोत्रसङ्ग्रहः",
    aboutTitle: "भक्तेः प्रसारः सर्वेषु हृदयेषु",
    aboutText: "MT Bhakti Music भारतीयाध्यात्मिकपरम्परायाः सुन्दरं प्रस्तुतिकरणं करोति।"
  }
};

document.getElementById("year").textContent =
  new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.setAttribute("aria-expanded", "false");
menuToggle.setAttribute("aria-controls", "nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("language").addEventListener("change", event => {
  const selected = translations[event.target.value];

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const value = selected[element.dataset.i18n];
    if (value) element.innerHTML = value;
  });
});

const search = document.getElementById("search");
const category = document.getElementById("category");

function filterCards() {
  const query = search.value.toLowerCase().trim();
  const selectedCategory = category.value;
  let count = 0;

  document.querySelectorAll(".stotra-card").forEach(card => {
    const matchesCategory =
      selectedCategory === "all" ||
      card.dataset.category === selectedCategory;

    const matchesSearch =
      card.dataset.search.includes(query);

    card.hidden = !(matchesCategory && matchesSearch);

    if (!card.hidden) count++;
  });

  document.getElementById("noResults").hidden = count !== 0;
}

search.addEventListener("input", filterCards);
category.addEventListener("change", filterCards);


// Automatically load recent public uploads from the MT Bhakti Music channel RSS feed.
(async function loadChannelVideos() {
  const grid = document.getElementById("channelVideos");
  const status = document.getElementById("videoStatus");
  if (!grid || !status) return;

  const channelId = "UCiHtqZ8Dr77eaxzMNydguZw";
  const feedUrl = "https://www.youtube.com/feeds/videos.xml?channel_id=" + channelId;
  const apiUrl = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(feedUrl);

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("Feed request failed");
    const data = await response.json();
    if (data.status !== "ok" || !Array.isArray(data.items) || data.items.length === 0) {
      throw new Error("No videos returned");
    }

    grid.replaceChildren();
    data.items.slice(0, 24).forEach(item => {
      const videoMatch = (item.link || "").match(/[?&]v=([A-Za-z0-9_-]{11})/) || (item.guid || "").match(/yt:video:([A-Za-z0-9_-]{11})/);
      if (!videoMatch) return;

      const card = document.createElement("a");
      card.className = "video-card channel-video-card";
      card.href = "https://www.youtube.com/watch?v=" + videoMatch[1];
      card.target = "_blank";
      card.rel = "noopener";
      const image = document.createElement("img");
      image.className = "channel-video-thumb";
      image.src = "https://i.ytimg.com/vi/" + videoMatch[1] + "/hqdefault.jpg";
      image.alt = item.title || "MT Bhakti Music video";
      image.loading = "lazy";
      const body = document.createElement("div");
      body.className = "card-body";
      const title = document.createElement("strong");
      title.textContent = item.title || "MT Bhakti Music";
      const hint = document.createElement("small");
      hint.textContent = "YouTube पर वीडियो देखें ↗";
      body.append(title, hint);
      card.append(image, body);
      grid.append(card);
    });

    if (!grid.children.length) throw new Error("No valid video links");
    status.textContent = "चैनल के नवीनतम वीडियो";
  } catch (error) {
    status.textContent = "वीडियो सूची अभी लोड नहीं हो सकी। सभी वीडियो YouTube पर देखने के लिए यहाँ जाएँ।";
    const link = document.createElement("a");
    link.href = "https://www.youtube.com/@mtbhaktimusic/videos";
    link.target = "_blank";
    link.rel = "noopener";
    link.className = "text-link";
    link.textContent = "MT Bhakti Music — सभी वीडियो ↗";
    status.append(" ", link);
  }
})();
