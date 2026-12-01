const gridPosts = [
  {
    tag: "PRIVACY",
    title: "VPNs: Network Privacy and Anonymity",
    summary:
      "How VPNs route and encrypt network traffic, with an overview of providers, logging policies, and privacy limitations.",
    link: "/posts/vpn.html",
  },
  {
    tag: "REVIEW",
    title: "openSUSE: Leap and Tumbleweed",
    summary:
      "A review of openSUSE editions, including their advantages, limitations, and use cases.",
    link: "/posts/opensuse.html",
  },
  {
    tag: "ENSHITTIFICATION",
    title: "The Bloated Web",
    summary:
      "Why modern websites consume more resources, how web bloat developed, and what it means for users.",
    link: "/posts/bloated-web.html",
  },
  {
    tag: "NETWORK",
    title: "DNS Explained",
    summary:
      "How DNS resolution works and how DNS provider choice affects privacy and security.",
    link: "/posts/dns.html",
  },
  {
    tag: "SECURITY",
    title: "Encryption on the Modern Web",
    summary:
      "An overview of encryption, TLS handshakes, and how data is protected in transit.",
    link: "/posts/encryption.html",
  },
  {
    tag: "PRIVACY",
    title: "Browser Fingerprinting",
    summary:
      "Common fingerprinting signals, including Canvas, WebGL, audio, and timing, and ways to reduce exposure.",
    link: "/posts/browser-fingerprinting.html",
  },
  {
    tag: "RECOMMENDATION",
    title: "Firefox Add-ons for Privacy",
    summary:
      "A selection of Firefox extensions that can reduce tracking and improve browser privacy.",
    link: "/posts/firefox-addons.html",
  },
  {
    tag: "REVIEW",
    title: "Firefox: Features and Trade-offs",
    summary:
      "An assessment of Firefox's features, resource use, privacy controls, and areas for improvement.",
    link: "/posts/mozilla-firefox.html",
  },
  {
    tag: "ANALYSIS",
    title: "Google Chrome and Browser Market Power",
    summary:
      "An analysis of Chrome's privacy practices, browser competition, and Google's influence in the browser market.",
    link: "/posts/google-chrome.html",
  },
  {
    tag: "PRIVACY",
    title: "How Mobile Phones Reveal Your Location",
    summary:
      "How cellular networks, GPS, Wi-Fi, Bluetooth, and applications determine or expose a phone's location.",
    link: "/posts/location-tracking.html",
  },
  {
    tag: "PRIVACY",
    title: "Location Data: Surveillance, Profiling, and Privacy",
    summary:
      "How location information is collected, shared, and used by businesses, data brokers, and government agencies.",
    link: "/posts/location-data.html",
  },
  {
    tag: "PRIVACY",
    title: "Meta Products and Privacy",
    summary:
      "An examination of Meta's data collection, tracking practices, and use of personal information across its platforms.",
    link: "/posts/meta.html",
  },
  {
    tag: "PRIVACY",
    title: "Online Tracking Explained",
    summary:
      "An overview of online tracking techniques used across websites, browsers, and digital services.",
    link: "/posts/online-tracking.html",
  },
  {
    tag: "DIGITAL WELLBEING",
    title: "Short-Form Content and Attention",
    summary:
      "A review of research and concerns surrounding short-form content, attention, and digital consumption.",
    link: "/posts/short-form-contents.html",
  },
  {
    tag: "DIGITAL WELLBEING",
    title: "Social Media Use and Wellbeing",
    summary:
      "Research on social media use, potential effects on wellbeing, and reasons people choose to take breaks.",
    link: "/posts/social-media.html",
  },
  {
    tag: "PSYCHOLOGY",
    title: "Trauma, Stress, and Recovery",
    summary:
      "An overview of trauma, its possible effects, and evidence-informed approaches to recovery.",
    link: "/posts/trauma.html",
  },
  {
    tag: "REVIEW",
    title: "Vivaldi on Linux: Features and Limitations",
    summary:
      "An assessment of Vivaldi's features, Linux support, resource use, and limitations.",
    link: "/posts/vivaldi-browser.html",
  },
  {
    tag: "PHILOSOPHY",
    title: "Nihilism and Modern Society",
    summary:
      "Existential nihilism, inherited social expectations, institutional power, and the question of meaning in modern life.",
    link: "/posts/nihilism.html",
  },
  {
    tag: "DEBIAN",
    title: "Debian Setup on Modern Hardware",
    summary:
      "A Debian installation and configuration guide, with a focus on Intel-based systems.",
    link: "/posts/debian-installation.html",
  },
  {
    tag: "VOID",
    title: "Void Linux Setup Guide",
    summary:
      "A guide to installing and configuring Void Linux for everyday use.",
    link: "/posts/void-installation.html",
  },
];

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

/* Render posts */
function renderPosts(container, posts) {
  if (!container) return;

  const fragment = document.createDocumentFragment();

  posts.forEach((post) => {
    fragment.appendChild(card(post));
  });

  container.replaceChildren(fragment);
}

/* Posts page: all posts */
const gridItems = document.getElementById("postsGrid");

if (gridItems) {
  renderPosts(gridItems, gridPosts);
}

/* Homepage: first four posts */
const gridPreviewItems = document.getElementById("indexPostsGrid");

if (gridPreviewItems) {
  renderPosts(gridPreviewItems, gridPosts.slice(0, 4));
}
