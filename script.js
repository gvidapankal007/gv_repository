const gitCommands = [
  {
    command: "git init",
    category: "setup",
    description: "Initializes a new local Git repository in the current folder."
  },
  {
    command: "git clone <repo-url>",
    category: "setup",
    description: "Downloads an existing repository from GitHub to your machine."
  },
  {
    command: "git status",
    category: "basics",
    description: "Shows modified, staged, and untracked files in your working directory."
  },
  {
    command: "git add .",
    category: "basics",
    description: "Stages all modified and new files for the next commit."
  },
  {
    command: 'git commit -m "message"',
    category: "basics",
    description: "Saves your staged snapshot to the local repository history."
  },
  {
    command: "git log --oneline",
    category: "basics",
    description: "Displays a compact list of previous commits."
  },
  {
    command: "git branch",
    category: "branching",
    description: "Lists all local branches and highlights the current one."
  },
  {
    command: "git checkout -b <branch-name>",
    category: "branching",
    description: "Creates a new branch and switches to it immediately."
  },
  {
    command: "git merge <branch-name>",
    category: "branching",
    description: "Combines changes from the specified branch into your current branch."
  },
  {
    command: "git remote add origin <url>",
    category: "remote",
    description: "Links your local repository to a remote repository on GitHub."
  },
  {
    command: "git push -u origin main",
    category: "remote",
    description: "Uploads your local commits to the main branch on GitHub."
  },
  {
    command: "git pull",
    category: "remote",
    description: "Fetches and merges the latest changes from the remote repository."
  }
];

const grid = document.getElementById("commands-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");

let activeCategory = "all";

function renderCommands() {
  const query = searchInput.value.toLowerCase();
  grid.innerHTML = "";

  const filtered = gitCommands.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.command.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No matching Git commands found.";
    emptyMsg.style.color = "#8b949e";
    grid.appendChild(emptyMsg);
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";

    const header = document.createElement("div");
    header.className = "card-header";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item.category;

    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(item.command);
      copyBtn.textContent = "Copied!";
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.textContent = "Copy";
        copyBtn.classList.remove("copied");
      }, 1500);
    });

    header.appendChild(tag);
    header.appendChild(copyBtn);

    const code = document.createElement("code");
    code.className = "command-code";
    code.textContent = item.command;

    const desc = document.createElement("p");
    desc.className = "description";
    desc.textContent = item.description;

    card.appendChild(header);
    card.appendChild(code);
    card.appendChild(desc);
    grid.appendChild(card);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderCommands();
  });
});

searchInput.addEventListener("input", renderCommands);

renderCommands();