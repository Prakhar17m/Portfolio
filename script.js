// ===== PROJECT DATA =====
const projects = [
  // ---- MACHINE LEARNING ----
  {
    title: "Exam Score Prediction",
    desc: "Boosting ensemble model (XGBoost/GradientBoosting) to predict student exam scores based on study habits and demographics.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["XGBoost", "Python", "Pandas", "Scikit-learn"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/Boosting", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`
  },
  {
    title: "House Price Prediction",
    desc: "Linear Regression model with feature engineering to accurately predict residential house prices from real-world datasets.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["Linear Regression", "NumPy", "Pandas", "Matplotlib"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/Regression/Linear%20reg/House%20price%20prediction", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>`
  },
  {
    title: "Food Delivery Time Prediction",
    desc: "Dual-model approach (Linear Regression + Random Forest) to estimate food delivery time using traffic and distance features.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["Random Forest", "Linear Reg", "Python", "Seaborn"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/Regression/Linear%20reg/Food%20delivery%20time%20prediction", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>`
  },
  {
    title: "Personality Prediction",
    desc: "Logistic Regression classifier to predict personality types based on psychological survey responses.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["Logistic Regression", "Scikit-learn", "Pandas"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/Regression/Logiistic%20reg/Personality", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`
  },
  {
    title: "Taxi Trip Pricing",
    desc: "Polynomial Regression model for non-linear fare estimation across NYC taxi trips with weather and rush-hour features.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["Polynomial Regression", "Pandas", "Matplotlib"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/Regression/Polynomial%20Regression", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="3" width="15" height="13"/><polygon points="16,8 20,8 23,11 23,16 16,16 16,8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`
  },
  {
    title: "Movie Recommendation (NLP)",
    desc: "NLP-based content filtering system using TF-IDF and cosine similarity on movie metadata to generate recommendations.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["NLP", "TF-IDF", "Cosine Similarity", "Pandas"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/NLP/Movie%20recommendation/Movie%20recommendation", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`
  },
  {
    title: "Loan Default Prediction",
    desc: "Naive Bayes probabilistic classifier to identify loan default risk from applicant financial and demographic data.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["Naive Bayes", "Scikit-learn", "Pandas", "Seaborn"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/Naive%20Bayes", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`
  },
  {
    title: "Heart Disease Detection (KNN)",
    desc: "K-Nearest Neighbors medical classifier trained on Cleveland heart disease dataset with hyperparameter tuning.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["KNN", "Scikit-learn", "Pandas", "NumPy"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/KNN/Heart%20Disease", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
  },
  {
    title: "Salary Prediction (KNN)",
    desc: "KNN regression model to predict salaries based on experience, education, and role using cross-validation.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["KNN", "Regression", "Scikit-learn", "Matplotlib"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/KNN/Salary%20Prediction", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`
  },
  {
    title: "CarDekho Price Prediction",
    desc: "Decision Tree regressor for used car price estimation on CarDekho dataset with feature importance analysis.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["Decision Tree", "Pandas", "Scikit-learn", "Seaborn"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/Decision%20Tree/Cardekho", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="3" width="15" height="13"/><polygon points="16,8 20,8 23,11 23,16 16,16 16,8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`
  },
  {
    title: "Drug Classification",
    desc: "Decision Tree classifier to recommend drug types based on patient age, sex, blood pressure, and cholesterol levels.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["Decision Tree", "Scikit-learn", "Pandas"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/Decision%20Tree/Drug", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.5 20.5 21 10a4.95 4.95 0 0 0-7-7L3.5 13.5A4.95 4.95 0 0 0 10.5 20.5z"/><line x1="8.5" y1="8.5" x2="15.5" y2="15.5"/></svg>`
  },
  {
    title: "Health Lifestyle Classification",
    desc: "Decision Tree model to classify health lifestyle risk categories based on BMI, activity, sleep, and diet data.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["Decision Tree", "Pandas", "Matplotlib", "NumPy"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/Decision%20Tree/Health%20Lifestyle", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 12h-4l-3 9L9 3 6 12H2"/></svg>`
  },
  {
    title: "Housing Classification",
    desc: "Decision Tree classifier to categorise residential properties into price tiers from housing attribute datasets.",
    category: "ml", categoryLabel: "Machine Learning",
    tech: ["Decision Tree", "Scikit-learn", "NumPy"],
    color: "#6366f1", github: "https://github.com/Prakhar17m/Machine-Learning-Unleashed/tree/main/Decision%20Tree/Housing", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`
  },
  // ---- DEEP LEARNING ----
  {
    title: "Fruit Classification CNN",
    desc: "Convolutional Neural Network trained on 90,000+ fruit images for real-time multi-class fruit recognition with 97%+ accuracy.",
    category: "dl", categoryLabel: "Deep Learning",
    tech: ["TensorFlow", "Keras", "CNN", "OpenCV"],
    color: "#ec4899", github: "https://github.com/Prakhar17m", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M3 12h1m16 0h1M12 3v1m0 16v1m-6.4-3.6.7-.7m11.4-11.4.7-.7M5.6 5.6l.7.7m11.4 11.4.7.7"/></svg>`
  },
  {
    title: "Email Spam Detection",
    desc: "LSTM/BiLSTM deep learning model for email spam classification achieving 98%+ accuracy with text preprocessing pipeline.",
    category: "dl", categoryLabel: "Deep Learning",
    tech: ["LSTM", "Keras", "NLP", "TensorFlow"],
    color: "#ec4899", github: "https://github.com/Prakhar17m", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`
  },
  {
    title: "Laptop Price Prediction",
    desc: "Deep ANN model to predict laptop pricing from hardware specs (CPU, GPU, RAM, storage) with feature embeddings.",
    category: "dl", categoryLabel: "Deep Learning",
    tech: ["ANN", "Keras", "Pandas", "Matplotlib"],
    color: "#ec4899", github: "https://github.com/Prakhar17m", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`
  },
  // ---- GEN AI ----
  {
    title: "AI Code Reviewer",
    desc: "LLM-powered tool using RAG pipeline to automatically review code for bugs, style violations, and security issues.",
    category: "genai", categoryLabel: "Generative AI",
    tech: ["LangChain", "OpenAI", "RAG", "FastAPI"],
    color: "#f59e0b", github: "https://github.com/Prakhar17m/AI-Code-Reviewer", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="16,18 22,12 16,6"/><polyline points="8,6 2,12 8,18"/></svg>`
  },
  {
    title: "AI Discord Server Bot",
    desc: "Multi-functional AI Discord bot with conversation memory, Q&A, image generation, and moderation capabilities.",
    category: "genai", categoryLabel: "Generative AI",
    tech: ["LangChain", "Discord.py", "OpenAI", "Python"],
    color: "#f59e0b", github: "https://github.com/Prakhar17m", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
  },
  {
    title: "AI Chatbots",
    desc: "Collection of domain-specific chatbots with RAG, vector DB retrieval, and LangGraph multi-agent workflows.",
    category: "genai", categoryLabel: "Generative AI",
    tech: ["LangGraph", "Vector DB", "LangChain", "OpenAI"],
    color: "#f59e0b", github: "https://github.com/Prakhar17m", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></svg>`
  },
  // ---- MLOPS ----
  {
    title: "Fruit Classifier MLOps Pipeline",
    desc: "End-to-end MLOps pipeline with Docker, Kubernetes, MLflow tracking, Evidently monitoring, and Grafana dashboards.",
    category: "mlops", categoryLabel: "MLOps",
    tech: ["Docker", "Kubernetes", "MLflow", "Grafana", "FastAPI"],
    color: "#06b6d4", github: "https://github.com/Prakhar17m?tab=repositories", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="9" height="9" rx="1"/><rect x="13" y="2" width="9" height="9" rx="1"/><rect x="2" y="13" width="9" height="9" rx="1"/><rect x="13" y="13" width="9" height="9" rx="1"/></svg>`
  },
  // ---- DATA ----
  {
    title: "Student Performance Analysis",
    desc: "Comprehensive Pandas EDA on student academic performance with visualisations of grade distributions and influencing factors.",
    category: "data", categoryLabel: "Data Analysis",
    tech: ["Pandas", "Seaborn", "Matplotlib", "NumPy"],
    color: "#10b981", github: "https://github.com/Prakhar17m/Pandas-Playground/tree/main/Project", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`
  },
  {
    title: "HR Attrition Dashboard",
    desc: "Interactive Excel dashboard analysing employee attrition patterns across departments, tenure, and salary bands.",
    category: "data", categoryLabel: "Data Analysis",
    tech: ["Excel", "Pivot Tables", "Charts", "Power Query"],
    color: "#10b981", github: "https://github.com/Prakhar17m/Excel-Intelligence/tree/main/Projects/HR%20attrition", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`
  },
  {
    title: "IPL Dashboard",
    desc: "Excel-based IPL cricket analytics dashboard with match statistics, season trends, top performers, and win analysis.",
    category: "data", categoryLabel: "Data Analysis",
    tech: ["Excel", "Charts", "Pivot Tables"],
    color: "#10b981", github: "https://github.com/Prakhar17m/Excel-Intelligence/tree/main/Projects/IPL%20dashboard", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>`
  },
  {
    title: "Ecommerce Analytics (Power BI)",
    desc: "Power BI dashboard for ecommerce sales trend analysis, customer segmentation, and product performance metrics.",
    category: "data", categoryLabel: "Data Analysis",
    tech: ["Power BI", "DAX", "M Query", "SQL"],
    color: "#10b981", github: "https://github.com/Prakhar17m/Power-BI/tree/main/Ecommerce%20Datasets", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/></svg>`
  },
  {
    title: "AI-ML Jobs Dashboard (Power BI)",
    desc: "Power BI report visualising AI/ML job market trends, salary ranges, top skills, and geographical demand worldwide.",
    category: "data", categoryLabel: "Data Analysis",
    tech: ["Power BI", "DAX", "Data Modelling"],
    color: "#10b981", github: "https://github.com/Prakhar17m/Power-BI/tree/main/AI_ML_Jobs_Dataset", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`
  },
  // ---- PYTHON ----
  {
    title: "Library Management System",
    desc: "Full-featured OOP-based Library Management System in Python with book cataloguing, member management, and borrowing records.",
    category: "python", categoryLabel: "Python",
    tech: ["Python", "OOP", "File I/O"],
    color: "#84cc16", github: "https://github.com/Prakhar17m/Python-Powerhouse/tree/main/Library%20Management%20System%20-Using%20OOps", live: "#",
    icon: `<svg viewBox="0 0 24 24" fhill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
  },
  {
    title: "Tic-Tac-Toe (NumPy)",
    desc: "Interactive command-line Tic-Tac-Toe game built using NumPy arrays for board representation and win-condition logic.",
    category: "python", categoryLabel: "Python / NumPy",
    tech: ["Python", "NumPy"],
    color: "#84cc16", github: "https://github.com/Prakhar17m/NumPy-Ninja/tree/main/Tic-Tac-Toem", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="8" y1="2" x2="8" y2="22"/><line x1="16" y1="2" x2="16" y2="22"/><line x1="2" y1="8" x2="22" y2="8"/><line x1="2" y1="16" x2="22" y2="16"/></svg>`
  },
  // ---- SQL ----
  {
    title: "Bank Management System",
    desc: "PostgreSQL-backed bank management system with account creation, transactions, balance enquiry, and audit logging.",
    category: "sql", categoryLabel: "SQL / Database",
    tech: ["PostgreSQL", "SQL", "Triggers", "Procedures"],
    color: "#f97316", github: "https://github.com/Prakhar17m/SQL-Intelligence/tree/main/Banking%20Management%20System", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>`
  },
  {
    title: "Smart Inventory & Billing System",
    desc: "SQL-powered inventory management and billing system with stock tracking, invoice generation, and reporting queries.",
    category: "sql", categoryLabel: "SQL / Database",
    tech: ["PostgreSQL", "SQL", "Views", "Joins"],
    color: "#f97316", github: "https://github.com/Prakhar17m/SQL-Intelligence/tree/main/Smart%20Inventory%20%26%20Billing%20System", live: "#",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`
  },
];

// ===== THUMBNAIL MAP =====
const thumbMap = {
  ml: "ml_thumb.png",
  dl: "dl_thumb.png",
  genai: "genai_thumb.png",
  mlops: "mlops_thumb.png",
  data: "ml_thumb.png",
  python: "dl_thumb.png",
  sql: "mlops_thumb.png",
};

// ===== RENDER PROJECTS =====
function renderProjects(filter = "all") {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = "";
  const filtered = filter === "all" ? projects : projects.filter(p => p.category === filter);

  filtered.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.style.animationDelay = `${i * 0.05}s`;

    const img = thumbMap[p.category] || "ml_thumb.png";

    card.innerHTML = `
      <div class="card-img-placeholder" style="background: linear-gradient(135deg, ${p.color}22, ${p.color}44)">
        <img src="${img}" alt="${p.title}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.55;" onerror="this.style.display='none'"/>
        ${p.icon}
      </div>
      <div class="card-body">
        <span class="card-category" style="color:${p.color}">${p.categoryLabel}</span>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-tech">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
        <div class="card-actions">
          <a href="${p.github}" target="_blank" rel="noopener" class="card-btn card-btn-gh">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            View on GitHub
          </a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ===== FILTER TABS =====
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// ===== HAMBURGER =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); } });
}, { threshold: 0.12 });

document.querySelectorAll(".skill-card, .section-header, .contact-card").forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

// ===== FLOATING PARTICLES (hero) =====
function createParticle() {
  const el = document.createElement("div");
  el.style.cssText = `
    position:absolute;width:${2 + Math.random()*3}px;height:${2 + Math.random()*3}px;
    background:${Math.random() > 0.5 ? "#8b5cf6" : "#06b6d4"};border-radius:50%;
    left:${Math.random()*100}%;top:${Math.random()*100}%;
    opacity:${0.2 + Math.random()*0.5};
    animation:floatParticle ${6 + Math.random()*8}s ease-in-out infinite;
    animation-delay:${Math.random()*6}s;
  `;
  return el;
}

const style = document.createElement("style");
style.textContent = `
  @keyframes floatParticle {
    0%,100%{transform:translateY(0) translateX(0);}
    33%{transform:translateY(-${20+Math.random()*30}px) translateX(${10+Math.random()*20}px);}
    66%{transform:translateY(${10+Math.random()*20}px) translateX(-${15+Math.random()*25}px);}
  }
`;
document.head.appendChild(style);

const particlesContainer = document.getElementById("particles");
if (particlesContainer) {
  for (let i = 0; i < 35; i++) particlesContainer.appendChild(createParticle());
}

// ===== SMOOTH ACTIVE NAV =====
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) link.style.color = (scrollY >= top && scrollY < top + height) ? "#8b5cf6" : "";
  });
});

// ===== INIT =====
renderProjects("all");
