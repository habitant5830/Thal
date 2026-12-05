const gridPosts = [
  {
    category: "Privacy & Security",
    tag: "PRIVACY",
    title: "VPNs: Network Privacy and Anonymity",
    summary:
      "How VPNs route and encrypt network traffic, with an overview of providers, logging policies, and privacy limitations.",
    link: "/posts/vpn.html",
  },
  {
    category: "Linux & Systems",
    tag: "REVIEW",
    title: "openSUSE: Leap and Tumbleweed",
    summary:
      "A review of openSUSE editions, including their advantages, limitations, and use cases.",
    link: "/posts/opensuse.html",
  },
  {
    category: "Web & Networks",
    tag: "ENSHITTIFICATION",
    title: "The Bloated Web",
    summary:
      "Why modern websites consume more resources, how web bloat developed, and what it means for users.",
    link: "/posts/bloated-web.html",
  },
  {
    category: "Web & Networks",
    tag: "NETWORK",
    title: "DNS Explained",
    summary:
      "How DNS resolution works and how DNS provider choice affects privacy and security.",
    link: "/posts/dns.html",
  },
  {
    category: "Privacy & Security",
    tag: "SECURITY",
    title: "Encryption on the Modern Web",
    summary:
      "An overview of encryption, TLS handshakes, and how data is protected in transit.",
    link: "/posts/encryption.html",
  },
  {
    category: "Privacy & Security",
    tag: "PRIVACY",
    title: "Browser Fingerprinting",
    summary:
      "Common fingerprinting signals, including Canvas, WebGL, audio, and timing, and ways to reduce exposure.",
    link: "/posts/browser-fingerprinting.html",
  },
  {
    category: "Privacy & Security",
    tag: "RECOMMENDATION",
    title: "Firefox Add-ons for Privacy",
    summary:
      "A selection of Firefox extensions that can reduce tracking and improve browser privacy.",
    link: "/posts/firefox-addons.html",
  },
  {
    category: "Browsers & Software",
    tag: "REVIEW",
    title: "Firefox: Features and Trade-offs",
    summary:
      "An assessment of Firefox's features, resource use, privacy controls, and areas for improvement.",
    link: "/posts/mozilla-firefox.html",
  },
  {
    category: "Browsers & Software",
    tag: "ANALYSIS",
    title: "Google Chrome and Browser Market Power",
    summary:
      "An analysis of Chrome's privacy practices, browser competition, and Google's influence in the browser market.",
    link: "/posts/google-chrome.html",
  },
  {
    category: "Privacy & Security",
    tag: "PRIVACY",
    title: "How Mobile Phones Reveal Your Location",
    summary:
      "How cellular networks, GPS, Wi-Fi, Bluetooth, and applications determine or expose a phone's location.",
    link: "/posts/location-tracking.html",
  },
  {
    category: "Privacy & Security",
    tag: "PRIVACY",
    title: "Location Data: Surveillance, Profiling, and Privacy",
    summary:
      "How location information is collected, shared, and used by businesses, data brokers, and government agencies.",
    link: "/posts/location-data.html",
  },
  {
    category: "Privacy & Security",
    tag: "PRIVACY",
    title: "Meta Products and Privacy",
    summary:
      "An examination of Meta's data collection, tracking practices, and use of personal information across its platforms.",
    link: "/posts/meta.html",
  },
  {
    category: "Privacy & Security",
    tag: "PRIVACY",
    title: "Online Tracking Explained",
    summary:
      "An overview of online tracking techniques used across websites, browsers, and digital services.",
    link: "/posts/online-tracking.html",
  },
  {
    category: "Digital Wellbeing",
    tag: "DIGITAL WELLBEING",
    title: "Short-Form Content and Attention",
    summary:
      "A review of research and concerns surrounding short-form content, attention, and digital consumption.",
    link: "/posts/short-form-contents.html",
  },
  {
    category: "Digital Wellbeing",
    tag: "DIGITAL WELLBEING",
    title: "Social Media Use and Wellbeing",
    summary:
      "Research on social media use, potential effects on wellbeing, and reasons people choose to take breaks.",
    link: "/posts/social-media.html",
  },
  {
    category: "Philosophy & Psychology",
    tag: "PSYCHOLOGY",
    title: "Trauma, Stress, and Recovery",
    summary:
      "An overview of trauma, its possible effects, and evidence-informed approaches to recovery.",
    link: "/posts/trauma.html",
  },
  {
    category: "Browsers & Software",
    tag: "REVIEW",
    title: "Vivaldi on Linux: Features and Limitations",
    summary:
      "An assessment of Vivaldi's features, Linux support, resource use, and limitations.",
    link: "/posts/vivaldi-browser.html",
  },
  {
    category: "Philosophy & Psychology",
    tag: "PHILOSOPHY",
    title: "Nihilism and Modern Society",
    summary:
      "Existential nihilism, inherited social expectations, institutional power, and the question of meaning in modern life.",
    link: "/posts/nihilism.html",
  },
  {
    category: "Personal",
    tag: "PHILOSOPHY",
    title: "The Life Nobody Asked Me Whether I Wanted",
    summary:
      "A personal reflection on social expectations, economic dependence, inequality, and the freedom to choose a different way of living.",
    link: "/posts/disturbing-life.html",
  },
  {
    category: "Linux & Systems",
    tag: "DEBIAN",
    title: "Debian Setup on Modern Hardware",
    summary:
      "A Debian installation and configuration guide, with a focus on Intel-based systems.",
    link: "/posts/debian-installation.html",
  },
  {
    category: "Linux & Systems",
    tag: "VOID",
    title: "Void Linux Setup Guide",
    summary:
      "A guide to installing and configuring Void Linux for everyday use.",
    link: "/posts/void-installation.html",
  },
  {
    category: "Philosophy & Psychology",
    tag: "PHILOSOPHY",
    title: "The Commercialisation of Philosophy: When Wisdom Becomes a Product",
    summary:
      "How commercial incentives, motivational content, and selective interpretations reshape philosophical ideas for online audiences.",
    link: "/posts/commercialisation-philosophy.html",
  },
];

/* Category display order */
const categoryOrder = [
  "Privacy & Security",
  "Web & Networks",
  "Browsers & Software",
  "Linux & Systems",
  "Digital Wellbeing",
  "Philosophy & Psychology",
  "Personal",
];

function seededRandom(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shufflePosts(posts, seed) {
  const shuffled = [...posts];
  const random = seededRandom(seed);

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

const today = new Date();

const dateSeed = Number(
  `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`,
);

const dailyPosts = [...gridPosts];

categoryOrder.forEach((category, index) => {
  const categoryPosts = gridPosts.filter((post) => post.category === category);

  const shuffledCategoryPosts = shufflePosts(categoryPosts, dateSeed + index);

  const positions = dailyPosts
    .map((post, position) => (post.category === category ? position : -1))
    .filter((position) => position !== -1);

  positions.forEach((position, i) => {
    dailyPosts[position] = shuffledCategoryPosts[i];
  });
});

/* Shared post card */
function card(post) {
  const article = document.createElement("article");
  article.className = "grid-items";

  const tag = document.createElement("span");
  tag.className = "pill-tags";
  tag.textContent = post.tag;

  const titleContainer = document.createElement("div");
  titleContainer.className = "grid-item-title";

  const title = document.createElement("a");
  title.href = post.link;
  title.textContent = post.title;

  const summary = document.createElement("p");
  summary.textContent = post.summary;

  titleContainer.appendChild(title);
  article.append(tag, titleContainer, summary);

  return article;
}

/* Render an ordinary post grid */
function renderPosts(container, posts) {
  if (!container) return;

  const fragment = document.createDocumentFragment();

  posts.forEach((post) => {
    fragment.appendChild(card(post));
  });

  container.replaceChildren(fragment);
}

/* Render posts grouped by category */
function renderCategorizedPosts(container, posts) {
  if (!container) return;

  const fragment = document.createDocumentFragment();

  categoryOrder.forEach((category) => {
    const categoryPosts = posts.filter((post) => post.category === category);

    if (categoryPosts.length === 0) return;

    const section = document.createElement("section");
    section.className = "post-category";

    const heading = document.createElement("h2");
    heading.className = "post-category-title";
    heading.textContent = category;

    const grid = document.createElement("div");
    grid.className = "post-category-grid";

    categoryPosts.forEach((post) => {
      grid.appendChild(card(post));
    });

    section.append(heading, grid);
    fragment.appendChild(section);
  });

  container.replaceChildren(fragment);
}

/* Posts page: categorized posts */
const gridItems = document.getElementById("postsGrid");

if (gridItems) {
  renderCategorizedPosts(gridItems, dailyPosts);
}

/* Homepage: first four posts */
const gridPreviewItems = document.getElementById("indexPostsGrid");

if (gridPreviewItems) {
  renderPosts(gridPreviewItems, gridPosts.slice(0, 4));
}
