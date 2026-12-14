/* Shared post card */
function card(post) {
  const article = document.createElement("article");
  article.className = "grid-items";

  if (post.tag) {
    const tag = document.createElement("span");
    tag.className = "pill-tags";
    tag.textContent = post.tag;
    article.appendChild(tag);
  }

  const titleContainer = document.createElement("div");
  titleContainer.className = "grid-item-title";

  const title = document.createElement("a");
  title.href = post.link;
  title.textContent = post.title;

  const date = document.createElement("time");
  date.className = "post-date";
  date.dateTime = post.date;
  date.textContent = formatPostDate(post.date);

  const summary = document.createElement("p");
  summary.textContent = post.summary;

  titleContainer.appendChild(title);
  article.append(titleContainer, date, summary);

  return article;
}

/* Format article publication date */
function formatPostDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/* Render posts in a grid */
function renderPosts(container, posts) {
  if (!container) return;

  const fragment = document.createDocumentFragment();

  posts.forEach((post) => {
    fragment.appendChild(card(post));
  });

  container.replaceChildren(fragment);
}

/* Load article index */
async function loadPosts() {
  const postsGrid = document.getElementById("postsGrid");
  const indexPostsGrid = document.getElementById("indexPostsGrid");

  if (!postsGrid && !indexPostsGrid) return;

  try {
    const response = await fetch("/data/posts.json");

    if (!response.ok) {
      throw new Error(`Failed to load posts: ${response.status}`);
    }

    const posts = await response.json();

    if (!Array.isArray(posts)) {
      throw new Error("Invalid posts data.");
    }

    /* Newest articles first */
    posts.sort((a, b) => b.date.localeCompare(a.date));

    /* Posts page: all articles */
    renderPosts(postsGrid, posts);

    /* Homepage: latest four articles */
    renderPosts(indexPostsGrid, posts.slice(0, 4));
  } catch (error) {
    console.error("Unable to load posts:", error);
  }
}

loadPosts();
