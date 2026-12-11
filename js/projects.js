
const GITHUB_USER = "habitant5830";
const CACHE_KEY = "thal-projects-cache";

const grid = document.getElementById("projectsGrid");
const filters = document.getElementById("projectFilters");

if (grid && filters) {
  let projects = [];
  let activeFilter = "All";

  // Read cached repositories.
  function readCache() {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY));

      return Array.isArray(cached?.projects)
        ? cached.projects
        : null;
    } catch {
      return null;
    }
  }

  // Save repository data.
  function saveCache(data) {
    try {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          timestamp: Date.now(),
          projects: data,
        }),
      );
    } catch {
      // Continue without caching if storage is unavailable.
    }
  }

  // Fetch all public repositories.
  async function fetchRepositories() {
    const repositories = [];

    let url =
      `https://api.github.com/users/${GITHUB_USER}/repos` +
      "?type=owner&sort=pushed&direction=desc&per_page=100";

    while (url) {
      const response = await fetch(url, {
        headers: {
          Accept: "application/vnd.github+json",
        },
      });

      if (!response.ok) {
        throw new Error(
          `GitHub API error: ${response.status} ${response.statusText}`,
        );
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Unexpected GitHub API response.");
      }

      repositories.push(...data);

      // Follow pagination when additional pages exist.
      const link = response.headers.get("Link");
      const next = link?.match(/<([^>]+)>;\s*rel="next"/);

      url = next ? next[1] : null;
    }

    return repositories
      .filter((repo) => !repo.fork)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        language: repo.language,
        topics: Array.isArray(repo.topics) ? repo.topics : [],
        url: repo.html_url,
        archived: repo.archived,
        pushed: repo.pushed_at,
        stars: repo.stargazers_count,
      }));
  }

  // Create a project card.
  function createProjectCard(project) {
    const card = document.createElement("article");
    card.className = "grid-items";

    // Repository name.
    const title = document.createElement("h3");
    title.className = "grid-item-title";
    title.textContent = project.name;

    // Description.
    const description = document.createElement("p");
    description.textContent =
      project.description || "No description available.";

    // Repository status.
    const status = document.createElement("span");
    status.className = "pill-tags";
    status.textContent = project.archived ? "Archived" : "Active";

    // Programming language.
    const language = document.createElement("span");
    language.className = "pill-tags";
    language.textContent = project.language || "Not specified";

    const tags = document.createElement("div");
    tags.className = "project-tags";
    tags.append(status, language);

    // Repository topics.
    const topics = document.createElement("div");
    topics.className = "project-topics";

    project.topics.forEach((topic) => {
      const tag = document.createElement("span");
      tag.className = "pill-tags";
      tag.textContent = topic;
      topics.appendChild(tag);
    });

    // Last pushed date.
    const updated = document.createElement("p");
    const date = new Date(project.pushed);

    updated.textContent = Number.isNaN(date.getTime())
      ? "Last pushed: Unknown"
      : `Last pushed: ${date.toLocaleDateString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}`;

    // Star count.
    const stars = document.createElement("p");
    stars.textContent =
      `★ ${Number(project.stars).toLocaleString()} stars`;

    // Repository link.
    const link = document.createElement("a");
    link.href = project.url;
    link.textContent = "View repository";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    card.append(
      title,
      description,
      tags,
      topics,
      updated,
      stars,
      link,
    );

    return card;
  }

  // Display projects.
  function displayProjects() {
    const fragment = document.createDocumentFragment();

    const filtered = projects.filter((project) => {
      if (activeFilter === "All") return true;

      if (activeFilter === "Archived") {
        return project.archived;
      }

      if (activeFilter === "Active") {
        return !project.archived;
      }

      return false;
    });

    if (filtered.length === 0) {
      const message = document.createElement("p");
      message.className = "projects-empty";
      message.textContent = "No projects found.";
      fragment.appendChild(message);
    } else {
      filtered.forEach((project) => {
        fragment.appendChild(createProjectCard(project));
      });
    }

    grid.replaceChildren(fragment);
  }

  // Handle project filters.
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-status]");

    if (!button || !filters.contains(button)) return;

    activeFilter = button.dataset.status;

    filters.querySelectorAll(".project-filter").forEach((item) => {
      const active = item === button;

      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    displayProjects();
  });

  // Initialize projects.
  async function initializeProjects() {
    const cached = readCache();

    // Display cached projects immediately.
    if (cached) {
      projects = cached;
      displayProjects();
    } else {
      grid.textContent = "Loading projects...";
    }

    // Fetch fresh repository information.
    try {
      const freshProjects = await fetchRepositories();

      projects = freshProjects;

      saveCache(freshProjects);
      displayProjects();
    } catch (error) {
      console.error("Could not load GitHub projects:", error);

      if (!cached) {
        grid.textContent =
          "Unable to load projects. Please try again later.";
      }
    }
  }

  initializeProjects();
}
