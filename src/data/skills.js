export const skills = [
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    items: ["SQL (Basic to Intermediate)"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    title: "Core Concepts",
    items: [
      "RESTful API Basics",
      "User Authentication & Validation",
      "Responsive Web Design",
    ],
  },
  {
    title: "Additional Skills",
    items: ["Time Management", "Problem Solving", "Teamwork"],
  },
];

export const skillDetails = {
  JavaScript: {
    name: "JavaScript",
    logo: "JS",
    category: "Frontend Development",
    intro: "I use JavaScript to build interactive interfaces, connect frontend experiences to APIs, and keep application workflows responsive and intuitive.",
    concepts: ["ES6+ syntax", "DOM manipulation", "Async/await", "Promises", "Event handling", "API integration"],
    applications: ["Interactive UI behavior", "Form validation", "Fetching and presenting API data", "Reusable frontend logic"],
    code: {
      language: "javascript",
      lines: [
        [{ type: "keyword", text: "const " }, { type: "property", text: "loadProjects" }, { text: " = " }, { type: "keyword", text: "async " }, { text: "() => {" }],
        [{ type: "keyword", text: "  const " }, { type: "property", text: "response" }, { text: " = " }, { type: "keyword", text: "await " }, { type: "function", text: "fetch" }, { text: "(\"/api/projects\");" }],
        [{ type: "keyword", text: "  const " }, { type: "property", text: "projects" }, { text: " = " }, { type: "keyword", text: "await " }, { type: "property", text: "response" }, { text: ".json();" }],
        [{ type: "keyword", text: "  return " }, { type: "property", text: "projects" }, { text: ".map(renderProject);" }],
        [{ text: "};" }],
      ],
    },
    projects: [{ name: "YouTube Clone", description: "A frontend video browsing interface built with HTML, CSS and JavaScript.", href: "#projects", label: "View project" }],
  },
  "Node.js": {
    name: "Node.js",
    logo: "JS",
    category: "Backend Development",
    intro: "I use Node.js to build server-side functionality and connect application workflows with APIs, services, and databases.",
    concepts: ["Event-driven runtime", "Modules", "Asynchronous I/O", "Environment configuration", "Error handling", "Service organization"],
    applications: ["Backend services", "API endpoints", "Server-side validation", "Connecting application layers"],
    code: {
      language: "javascript",
      lines: [
        [{ type: "keyword", text: "import " }, { type: "property", text: "express" }, { text: " from \"express\";" }],
        [{ type: "keyword", text: "const " }, { type: "property", text: "app" }, { text: " = " }, { type: "function", text: "express" }, { text: "();" }],
        [{ type: "property", text: "app" }, { text: ".get(\"/health\", (req, res) => " }, { type: "function", text: "res" }, { text: ".json({ ok: true }));" }],
        [{ type: "property", text: "app" }, { text: ".listen(3000);" }],
      ],
    },
    projects: [],
  },
  "Express.js": {
    name: "Express.js",
    logo: "Ex",
    category: "Backend Development",
    intro: "I use Express.js to structure REST APIs, define routes, validate requests, and keep backend code organized and maintainable.",
    concepts: ["Routing", "Middleware", "Request validation", "HTTP status codes", "Controllers", "JSON responses"],
    applications: ["REST API design", "Contact form endpoints", "Request processing", "Connecting routes to database operations"],
    code: {
      language: "javascript",
      lines: [
        [{ type: "property", text: "app" }, { text: ".post(\"/api/contact\", validate, " }, { type: "keyword", text: "async " }, { text: "(req, res) => {" }],
        [{ type: "keyword", text: "  const " }, { type: "property", text: "message" }, { text: " = " }, { type: "keyword", text: "await " }, { type: "function", text: "sendMessage" }, { text: "(req.body);" }],
        [{ type: "keyword", text: "  return " }, { type: "function", text: "res" }, { text: ".json({ success: true, message });" }],
        [{ text: "});" }],
      ],
    },
    projects: [],
  },
  SQL: {
    name: "SQL",
    logo: "SQL",
    category: "Database",
    intro: "I use SQL to work with relational data, retrieve the information an application needs, and support reliable database operations.",
    concepts: ["SELECT queries", "Filtering", "Joins", "Aggregations", "Ordering", "Parameterized queries"],
    applications: ["Reading application data", "Filtering records", "Joining related tables", "Supporting backend workflows"],
    code: {
      language: "sql",
      lines: [
        [{ type: "keyword", text: "SELECT " }, { type: "property", text: "name, email " }],
        [{ type: "keyword", text: "FROM " }, { type: "property", text: "users " }],
        [{ type: "keyword", text: "WHERE " }, { type: "property", text: "is_active " }, { text: "= 1" }],
        [{ type: "keyword", text: "ORDER BY " }, { type: "property", text: "name" }, { text: ";" }],
      ],
    },
    projects: [],
  },
  Git: {
    name: "Git",
    logo: "Git",
    category: "Development Tools",
    intro: "I use Git to track changes, organize development work, and keep project history clear while building and improving applications.",
    concepts: ["Commits", "Branches", "Merging", "Remote repositories", "Pull requests", "Change history"],
    applications: ["Version control", "Feature branches", "Safe experimentation", "Collaborating through GitHub"],
    code: {
      language: "bash",
      lines: [
        [{ type: "function", text: "$ git checkout -b " }, { type: "property", text: "feature/contact-api" }],
        [{ type: "function", text: "$ git add " }, { type: "property", text: "src/" }],
        [{ type: "function", text: "$ git commit -m " }, { type: "string", text: "\"Add contact API\"" }],
        [{ type: "function", text: "$ git push -u origin " }, { type: "property", text: "feature/contact-api" }],
      ],
    },
    projects: [],
  },
};
