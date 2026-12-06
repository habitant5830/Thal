/* 1. PROJECT DATA */
const projects = [
  {
    repository: "https://github.com/habitant5830/Thal-DeSlop-Blocklist.git",
    status: "Active",
  },
  {
    repository: "https://github.com/habitant5830/Asmodeus.git",
    status: "Ongoing",
  },
  {
    repository: "https://github.com/habitant5830/Pocket-Tools.git",
    status: "Ongoing",
  },
  {
    repository: "https://github.com/habitant5830/Stacer-Reborn.git",
    status: "Ongoing",
  },
  {
    repository: "https://github.com/habitant5830/Mnemosyne.git",
    status: "Active",
  },
  {
    repository: "https://github.com/habitant5830/Telegram-Automated-Bot.git",
    status: "Ongoing",
  },
];

/* 2. FETCH GITHUB REPOSITORY */
async function fetchGitHubProject(url) {
  const parsedUrl = new URL(url);

  if (parsedUrl.hostname !== "github.com") {
    throw new Error("Please provide a GitHub repository URL.");
  }

  const [owner, repository] = parsedUrl.pathname.split("/").filter(Boolean);

  if (!owner || !repository) {
    throw new Error("Invalid GitHub repository URL.");
  }

  const repoName = repository.replace(/\.git$/, "");

  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}`;

  const response = await fetch(apiUrl, {
    headers: {
      Accept: "application/vnd.github+json",
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const data = await response.json();

  return {
    name: data.name,
    description: data.description,
    language: data.language,
    topics: data.topics,
    url: data.html_url,
    created: data.created_at,
    updated: data.updated_at,
    stars: data.stargazers_count,
    forks: data.forks_count,
  };
}

/* 3. CREATE PROJECT CARD */

function createProjectCard(project, status) {
  const card = document.createElement("article");
  card.className = "grid-items";

  // Project name
  const title = document.createElement("h3");
  title.className = "grid-item-title";
  title.textContent = project.name;

  // Description
  const description = document.createElement("p");
  description.textContent = project.description || "No description available.";

  // Status tag
  const statusTag = document.createElement("span");
  statusTag.className = "pill-tags";
  statusTag.textContent = status;

  // Programming language
  const language = document.createElement("span");
  language.className = "pill-tags";
  language.textContent = project.language || "Not specified";

  // Project card
  const tagsContainer = document.createElement("div");
  tagsContainer.className = "project-tags";

  tagsContainer.append(statusTag, language);

  // GitHub topics
  const topicsContainer = document.createElement("div");
  topicsContainer.className = "project-topics";

  (project.topics || []).forEach((topic) => {
    const tag = document.createElement("span");
    tag.className = "pill-tags";
    tag.textContent = topic;
    topicsContainer.appendChild(tag);
  });

  // Last updated date
  const updated = document.createElement("p");
  const updatedDate = new Date(project.updated);

  updated.textContent = Number.isNaN(updatedDate.getTime())
    ? "Last updated: Unknown"
    : `Last updated: ${updatedDate.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })}`;

  // Star count
  const stars = document.createElement("p");
  stars.textContent = `★ ${Number(project.stars).toLocaleString()} stars`;

  // Repository link
  const link = document.createElement("a");
  link.href = project.url;
  link.textContent = "View repository";
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  card.append(
    title,
    description,
    tagsContainer,
    topicsContainer,
    updated,
    stars,
    link,
  );

  return card;
}

/* 4. RENDER ALL PROJECTS */

async function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const filters = document.getElementById("projectFilters");

  if (!grid || !filters) return;

  grid.replaceChildren();

  const fetchedProjects = [];

  for (const item of projects) {
    try {
      const project = await fetchGitHubProject(item.repository);

      fetchedProjects.push({
        ...project,
        status: item.status,
      });
    } catch (error) {
      console.error(`Could not fetch ${item.repository}:`, error.message);
    }
  }

  function displayProjects(status) {
    grid.replaceChildren();

    const filteredProjects =
      status === "All"
        ? fetchedProjects
        : fetchedProjects.filter((project) => project.status === status);

    if (filteredProjects.length === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "projects-empty";
      emptyMessage.textContent = `No ${status === "All" ? "" : status.toLowerCase() + " "}projects found.`;

      grid.appendChild(emptyMessage);
      return;
    }

    filteredProjects.forEach((project) => {
      grid.appendChild(createProjectCard(project, project.status));
    });
  }

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-status]");

    if (!button || !filters.contains(button)) return;

    filters.querySelectorAll(".project-filter").forEach((filter) => {
      filter.classList.remove("active");
    });

    button.classList.add("active");

    displayProjects(button.dataset.status);
  });

  displayProjects("All");
}

/* 5. START */
renderProjects();
