const aside = `
<aside>
  <a href="/index.html">
    <img src="/images/profile/home.png" alt="home-picture" />
  </a>

    <div class="nav-items">

    <a href="/guides.html"
      ><img src="/images/notes.png" alt="notes" class="notes"
    /></a>
    
    <a href="/watchlist.html">
      <img src="/images/watch.png" alt="watch-list" class="watchlist" />
    </a>

    <a href="/profile.html"
      ><img src="/images/user.png" alt="profile" class="profile"
    /></a>
  </div>

  <div class="theme-toggle">
    <img id="themeSwitchButton" src="/images/theme-toggle.png" alt="" />
  </div>
</aside>
`;

const headerPlace = document.getElementById("header");

header.innerHTML = aside;
