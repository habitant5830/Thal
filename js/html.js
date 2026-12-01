// head
const head = `
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>Thal</title>
  <link rel="stylesheet" href="/styles/style.css" />
  <link rel="icon" type="image/svg+xml" href="/images/favicon.svg" />
</head>
`;

const headPlace = document.getElementById("head");
headPlace.innerHTML = head;

// aside
const header = `
<header>
    <a href="/index.html">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        width="30"
        height="30"
      >
        <path d="M20 8 L14 28 L24 20" />
        <path d="M44 8 L50 28 L40 20" />
        <circle cx="32" cy="32" r="12" />
        <path d="M32 44 L28 52 L36 52 Z" />
      </svg>
    </a>

    <div class="nav-items">
      <a href="/posts.html">
        <img src="/images/notes.png" alt="posts" class="header-posts" />
      </a>

      <a href="/watched.html">
        <img src="/images/watch.png" alt="watched" class="header-watched" />
      </a>

      <a href="/profile.html"
        ><img src="/images/user.png" alt="profile" class="header-profile"
      /></a>
    </div>
  </header>
`;

const headerPlace = document.getElementById("header");
headerPlace.innerHTML = header;

// footer
const footer = `
<footer>
  <div>
    <div class="copyright-section">
      <p>
        <img
          class="copyright-logo"
          src="/images/copyright.png"
          alt="copyright"
        />
        2026|Thal
      </p>
    </div>
    <a href="/privacy.html">Privacy Policy</a>
  </div>
</footer>
`;

const footerPlace = document.getElementById("footer");
footerPlace.innerHTML = footer;
