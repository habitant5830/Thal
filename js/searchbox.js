const searchBoxContainer = document.getElementById("searchBox");

searchBoxContainer.addEventListener("input", function () {
  const term = searchBoxContainer.value.toLowerCase();

  const filtered = dailyPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(term) ||
      post.summary.toLowerCase().includes(term),
  );

  const gridContainer =
    document.getElementById("postsGrid") ||
    document.getElementById("indexPostsGrid");

  if (gridContainer) {
    gridContainer.replaceChildren(...filtered.map(card));
  }
});
