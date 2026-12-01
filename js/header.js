const aside = `
<aside>
  <a href="/index.html">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"
        fill="none" stroke="currentColor" stroke-width="2"
        width="25" height="25">
      <path d="M20 8 L14 28 L24 20"/>
      <path d="M44 8 L50 28 L40 20"/>
      <circle cx="32" cy="32" r="12"/>
      <path d="M32 44 L28 52 L36 52 Z"/>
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
</aside>
`;

const headerPlace = document.getElementById("header");

header.innerHTML = aside;
