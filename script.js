/* ==========================================================================
   PromptGlass Application Logic
   ========================================================================== */

// 1. DEFAULT PROMPT DATABASE (30 Detailed Prompts: 10 SQL, 10 Logo Design, 10 UI/UX Design)
const initialPrompts = [
    // --- SQL Optimization (Coding Category: 1-10) ---
    {
        id: "default-sql-1",
        title: "SQL Indexing Optimizer",
        category: "coding",
        tags: ["sql", "indexing", "performance", "postgres"],
        shortDescription: "Optimize queries by matching column indexes to filter predicates and sorting conditions.",
        text: "Act as a senior database performance engineer. Analyze the provided query and recommend appropriate indexes (B-tree, composite, partial, etc.) to resolve full table scans. Explain the index selection logic and the order of columns in composite indexes. Also, identify any non-sargable query clauses that prevent index usage."
    },
    {
        id: "default-sql-2",
        title: "SQL Join Optimizer",
        category: "coding",
        tags: ["sql", "joins", "hash-join", "query-tuning"],
        shortDescription: "Tune multi-table joins to prevent nested loop bottlenecks and temp tables.",
        text: "Review the following SQL query involving multiple JOIN operations. Identify potential performance hazards such as cartesian products, inappropriate outer joins, or non-sargable join predicates. Suggest rewrites using subqueries, Common Table Expressions (CTEs), or alternate join orders to guide the query planner."
    },
    {
        id: "default-sql-3",
        title: "Database Normalization Architect",
        category: "coding",
        tags: ["database-design", "normalization", "3nf", "schema"],
        shortDescription: "Review a raw flat database table and normalize it to Third Normal Form (3NF).",
        text: "Act as a principal data modeler. Convert this raw schema and sample dataset into normalized SQL tables up to 3NF. Include foreign key constraints, primary keys, and index selections for maximum data integrity and retrieve speed. Provide a clear Entity-Relationship summary."
    },
    {
        id: "default-sql-4",
        title: "Execution Plan Debugger",
        category: "coding",
        tags: ["sql", "execution-plan", "explain", "mysql"],
        shortDescription: "Analyze database execution plans (EXPLAIN output) to find slow scan loops.",
        text: "Review the execution plan output pasted below. Identify the exact node causing the highest latency (e.g., Table Scan, Sort operations, Temp Table creation). Explain how to rewrite the query or modify database schemas to optimize this plan, specifying query hints if needed."
    },
    {
        id: "default-sql-5",
        title: "Recursive CTE Master",
        category: "coding",
        tags: ["sql", "recursive", "cte", "hierarchical"],
        shortDescription: "Write clean recursive CTEs to traverse complex hierarchical data structures.",
        text: "Create a recursive SQL CTE to query hierarchical data (e.g., organizational charts, category trees, bill-of-materials) from a single table. Design the query to track depth, build parent-child path strings, and prevent infinite loops. Explain the recursion termination condition."
    },
    {
        id: "default-sql-6",
        title: "Stored Procedure Refactoring",
        category: "coding",
        tags: ["sql", "stored-procedures", "plsql", "t-sql"],
        shortDescription: "Refactor PL/SQL or T-SQL stored procedures to improve transaction speed.",
        text: "Review the stored procedure below. Refactor it to avoid cursor-based row-by-row operations (RBAR) in favor of set-based processing. Optimize transaction boundaries, local variable scopes, and error-handling try/catch blocks to reduce lock duration."
    },
    {
        id: "default-sql-7",
        title: "Partitioning Strategy Planner",
        category: "coding",
        tags: ["sql", "partitioning", "big-data", "sharding"],
        shortDescription: "Design table partitioning strategies (range, hash, list) for large databases.",
        text: "Design a table partitioning scheme for a high-volume database table with millions of rows. Determine whether range, list, or hash partitioning is best suited based on query patterns. Provide partition creation scripts and explain partition pruning effects."
    },
    {
        id: "default-sql-8",
        title: "SQL Window Functions Wizard",
        category: "coding",
        tags: ["sql", "analytics", "window-functions", "reporting"],
        shortDescription: "Create advanced reports using aggregation partition windows (OVER, PARTITION BY).",
        text: "Write an SQL query using analytical window functions (e.g., DENSE_RANK, LEAD, LAG, running sums) to generate a cohort/activity report. Explain how window partitions differ from GROUP BY blocks regarding performance and explain the sorting overhead."
    },
    {
        id: "default-sql-9",
        title: "RDBMS Lock & Concurrency Tuner",
        category: "coding",
        tags: ["sql", "concurrency", "locking", "deadlocks"],
        shortDescription: "Fix deadlock and locking issues in high-concurrency database environments.",
        text: "Analyze the high-concurrency SQL transaction structure below. Recommend isolation levels (e.g., Read Committed Snapshot Isolation) and query optimizations (like SELECT FOR UPDATE or NOLOCK hints) to prevent lock escalations, deadlocks, and dirty reads."
    },
    {
        id: "default-sql-10",
        title: "NoSQL to SQL Schema Converter",
        category: "coding",
        tags: ["sql", "schema", "nosql", "migration"],
        shortDescription: "Map document-store structures (JSON) to relational SQL tables.",
        text: "Map the provided MongoDB document JSON structure into a clean relational SQL schema. Write the DDL script (tables, relationships, indices) and include sample INSERT queries mapping document nested arrays to join tables. Document the normalization decisions."
    },

    // --- Logo Design (Design Category: 11-20) ---
    {
        id: "default-logo-1",
        title: "Minimalist Monogram Logo",
        category: "design",
        tags: ["logo", "minimalist", "monogram", "branding"],
        shortDescription: "Create a minimalist monogram logo combining initials for a premium brand.",
        text: "Act as a senior logo designer. Create a visual prompt and style guide for a minimalist monogram logo using initials [initials] for a [industry/niche] business. Detail alignment, stroke weights, negative space usage, font type styling, and a sophisticated dual-tone color scheme."
    },
    {
        id: "default-logo-2",
        title: "Charismatic Mascot Logo",
        category: "design",
        tags: ["logo", "mascot", "illustration", "gaming"],
        shortDescription: "Design a charismatic mascot character logo for teams, gaming, or food branding.",
        text: "Design an engaging mascot logo featuring [character/animal] for a [brand/channel]. Outline character expression, illustration style (e.g., bold vector lines, flat shading), dynamic poses, typography integration, and a high-contrast energetic color scheme."
    },
    {
        id: "default-logo-3",
        title: "Heraldic Emblem Logo",
        category: "design",
        tags: ["logo", "emblem", "heraldic", "vintage"],
        shortDescription: "Design a classic heraldic emblem or seal logo for luxury, academic, or retro brands.",
        text: "Act as an emblem designer. Draft a concept for a circular seal or shield logo for [brand_name] in [industry]. Incorporate specific symbolic iconography (e.g., laurels, stars, crests), vintage font layouts, borders, and a metallic/earthy color palette suitable for high-end print."
    },
    {
        id: "default-logo-4",
        title: "Expressive Typography Logo",
        category: "design",
        tags: ["logo", "typography", "wordmark", "fonts"],
        shortDescription: "Design custom typographic wordmark logos with modified letterforms.",
        text: "Create a custom typographic wordmark design for the brand '[brand_name]'. Select font families, spacing rules, and describe specific custom adjustments to letterforms (ligatures, tail extensions, letter integrations) to reflect [brand_attributes]."
    },
    {
        id: "default-logo-5",
        title: "Symmetrical Geometric Logo",
        category: "design",
        tags: ["logo", "geometric", "symmetry", "abstract"],
        shortDescription: "Craft precise, balanced geometric shapes representing abstract company concepts.",
        text: "Design a symmetrical geometric logo built on a strict vector grid. Use circles, triangles, or polygons to create an abstract symbol for [company_description]. Outline grid composition, lines weight, and color theory to imply [brand_meanings] with high scalability."
    },
    {
        id: "default-logo-6",
        title: "Corporate Branding Seal",
        category: "design",
        tags: ["logo", "corporate", "branding", "professional"],
        shortDescription: "Design a solid, trustworthy corporate brand logo for finance, legal, or tech industries.",
        text: "Draft a complete brand guidelines logo prompt for a premium corporate company [company_name] in the [sector] field. The design must look professional, secure, and modern. Specify primary logo mark, secondary layouts, and corporate-blue/slate palette guidelines."
    },
    {
        id: "default-logo-7",
        title: "Organic Hand-Drawn Logo",
        category: "design",
        tags: ["logo", "organic", "hand-drawn", "nature"],
        shortDescription: "Design warm, organic, hand-drawn logos for cafes, florists, or eco-brands.",
        text: "Design an organic, botanical hand-drawn logo for [brand_name]. Focus on delicate line art, natural curves, custom calligraphic styles, and a warm pastel/earth tone color scheme to convey sustainability, custom craftsmanship, and honesty."
    },
    {
        id: "default-logo-8",
        title: "Negative Space Logo",
        category: "design",
        tags: ["logo", "negative-space", "clever", "creative"],
        shortDescription: "Create clever logos that hide secondary images inside negative spaces.",
        text: "Create a negative space logo prompt combining two concepts: [concept_1] and [concept_2] (like a spoon inside a letter or a cat in a coffee cup). Define how the shapes should blend to create a clever, clean, and memorable optical silhouette with zero clutter."
    },
    {
        id: "default-logo-9",
        title: "Retro/80s Synthwave Logo",
        category: "design",
        tags: ["logo", "retro", "synthwave", "neon"],
        shortDescription: "Design high-energy retro synthwave logo marks with chrome textures.",
        text: "Create a retro logo design in 1980s synthwave styling. Combine bold italic typography with heavy drop shadows, neon wireframe grids, sunset horizons, and chrome texture reflections. Highlight specific cyan, magenta, and purple color ratios."
    },
    {
        id: "default-logo-10",
        title: "Modern Abstract Tech Icon",
        category: "design",
        tags: ["logo", "abstract", "tech", "app-icon"],
        shortDescription: "Create a modern, abstract logo or app icon for SaaS platforms.",
        text: "Design an abstract logo mark/app icon representing [core_action_e.g.,_synchronization_or_analysis]. The mark should use clean vector lines, gradients, and a modern aesthetic suited for mobile app stores and web headers. Outline shadow depth and grid constraints."
    },

    // --- UI/UX Design (Design Category: 21-30) ---
    {
        id: "default-uiux-1",
        title: "Glassmorphic UI Elements",
        category: "design",
        tags: ["ui-ux", "glassmorphism", "css", "layout"],
        shortDescription: "Create pixel-perfect glassmorphism components with correct shadows and borders.",
        text: "Provide comprehensive design tokens and CSS markup to create a premium glassmorphic UI element. Specify backdrop-filter, border-radius, radial-gradient overlays, double-border glows, and soft dropshadow calculations for light and dark environments to guarantee high accessibility."
    },
    {
        id: "default-uiux-2",
        title: "Responsive Landing Page Grid",
        category: "design",
        tags: ["ui-ux", "responsive", "landing-page", "layout"],
        shortDescription: "Structure landing pages using fluid responsive layout grids.",
        text: "Generate HTML structure and CSS grid layout rules for a responsive landing page. The grid must handle desktop, tablet, and mobile breakpoints seamlessly without layout shifts. Detail sidebar toggle, flex columns, and layout rules."
    },
    {
        id: "default-uiux-3",
        title: "Fluid CSS Grid Layouts",
        category: "design",
        tags: ["ui-ux", "css-grid", "layout", "flexbox"],
        shortDescription: "Create complex, asymmetrical CSS grid layouts for dashboard interfaces.",
        text: "Create an asymmetrical CSS Grid system for a modern web dashboard. Define grid-template-areas, grid columns, responsive scaling properties, and column gaps. Include hover-lift card container shadows and fluid row grids."
    },
    {
        id: "default-uiux-4",
        title: "Sleek Dark Mode Palettes",
        category: "design",
        tags: ["ui-ux", "dark-mode", "colors", "contrast"],
        shortDescription: "Develop high-contrast, accessible dark mode color palettes.",
        text: "Develop a comprehensive, accessible dark mode color palette (backgrounds, card surfaces, border treatments, text colors, and highlights). Provide hex codes, accessibility contrast ratios (WCAG AAA), and transition timings to prevent screen glare."
    },
    {
        id: "default-uiux-5",
        title: "Micro-interactions & Animations",
        category: "design",
        tags: ["ui-ux", "micro-interactions", "transitions", "hover"],
        shortDescription: "Build smooth button transitions and interaction effects using CSS keyframes.",
        text: "Generate CSS keyframe animations and transition rules for micro-interactions (e.g., loading states, button clicks, tab indicators, card hover lift, and checkmark morphs). Keep timing functions natural, rapid, and responsive."
    },
    {
        id: "default-uiux-6",
        title: "Dashboard UX Navigation",
        category: "design",
        tags: ["ui-ux", "dashboard", "navigation", "sidebar"],
        shortDescription: "Design intuitive sidebar navigation menus with collapse and toggle states.",
        text: "Draft the UI/UX architecture for a dashboard navigation sidebar. Incorporate collapse states, icon-only modes, nested accordion menus, active state indicators, and layout adaptation on smaller screens with smooth slide animations."
    },
    {
        id: "default-uiux-7",
        title: "Accessible Form Fields",
        category: "design",
        tags: ["ui-ux", "forms", "accessibility", "validation"],
        shortDescription: "Design accessible input forms with floating labels and inline error helpers.",
        text: "Create a form field design concept prioritizing web accessibility (A11Y). Include floating text labels, aria-describedby structures, inline error states with distinct contrast, focus-state ring styles, and clear keyboard tab ordering."
    },
    {
        id: "default-uiux-8",
        title: "Mobile App Onboarding Flow",
        category: "design",
        tags: ["ui-ux", "onboarding", "mobile", "user-flow"],
        shortDescription: "Structure user onboarding flows with slider cards and action steps.",
        text: "Outline a 3-step mobile app onboarding layout flow. Describe background graphic elements, progression page dots, text spacing, primary call-to-actions, swipe transitions, and options for users to skip onboarding at any point."
    },
    {
        id: "default-uiux-9",
        title: "E-commerce Product Filter Panel",
        category: "design",
        tags: ["ui-ux", "ecommerce", "filters", "components"],
        shortDescription: "Design clean product filters with collapsable accordion tabs.",
        text: "Design the UI/UX layout for an e-commerce side-panel filter. Incorporate price-range double sliders, color-swatch checkboxes, collapsable sections, active filter tags, clear-all actions, and stick-to-bottom mobile actions."
    },
    {
        id: "default-uiux-10",
        title: "Interactive Empty States",
        category: "design",
        tags: ["ui-ux", "empty-state", "illustration", "cta"],
        shortDescription: "Design engaging empty state screens that guide users to make actions.",
        text: "Create an interactive empty-state layout guidelines. Specify illustration scale, header copy structure, empathetic description writing, and primary call-to-actions to prompt users to upload or create content instead of bouncing."
    }
];

// 2. STATE MANAGEMENT
let prompts = [];
let favorites = [];
let activeCategory = "all";
let searchQuery = "";

// DOM Elements
const promptsGrid = document.getElementById("prompts-grid");
const emptyState = document.getElementById("empty-state");
const statsCounter = document.getElementById("stats-counter");
const searchInput = document.getElementById("search-input");
const searchClearBtn = document.getElementById("search-clear-btn");
const themeToggle = document.getElementById("theme-toggle");
const categoryFilterContainer = document.querySelector(".category-filters");
const modal = document.getElementById("prompt-modal");
const openModalBtn = document.getElementById("open-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelModalBtn = document.getElementById("cancel-modal-btn");
const addPromptForm = document.getElementById("add-prompt-form");
const toastContainer = document.getElementById("toast-container");

// 3. INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    loadFavorites();
    loadPrompts();
    setupEventListeners();
    renderPrompts();
});

// 4. THEME CONTROLLER (LIGHT/DARK)
function initTheme() {
    const savedTheme = localStorage.getItem("promptglass-theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute("data-theme", "dark");
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        document.documentElement.setAttribute("data-theme", "light");
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    if (currentTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem("promptglass-theme", "light");
        showToast("Switched to Light Mode", "info");
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        localStorage.setItem("promptglass-theme", "dark");
        showToast("Switched to Dark Mode", "info");
    }
}

// 5. FAVORITES SYSTEM
function loadFavorites() {
    const localFavs = localStorage.getItem("promptglass-favorites");
    if (localFavs) {
        try {
            favorites = JSON.parse(localFavs);
        } catch (e) {
            favorites = [];
        }
    } else {
        favorites = [];
    }
}

function saveFavorites() {
    localStorage.setItem("promptglass-favorites", JSON.stringify(favorites));
}

function toggleFavorite(id, starBtn) {
    const index = favorites.indexOf(id);
    let isAdded = false;
    
    if (index > -1) {
        favorites.splice(index, 1);
        starBtn.classList.remove("active");
        starBtn.innerHTML = '<i class="fa-regular fa-star"></i>';
    } else {
        favorites.push(id);
        starBtn.classList.add("active");
        starBtn.innerHTML = '<i class="fa-solid fa-star"></i>';
        isAdded = true;
    }
    saveFavorites();

    // Visual feedback when unfavoriting on the Favorites view
    if (activeCategory === "favorites") {
        const cardEl = document.querySelector(`.prompt-card[data-id="${id}"]`);
        if (cardEl) {
            cardEl.style.transform = "scale(0.8) translateY(20px)";
            cardEl.style.opacity = "0";
            cardEl.style.transition = "all 0.3s ease";
            setTimeout(() => {
                renderPrompts();
            }, 300);
        }
    } else {
        // Simple scale pop animation
        starBtn.style.transform = "scale(1.4)";
        setTimeout(() => {
            starBtn.style.transform = "";
        }, 200);
    }

    const promptObj = prompts.find(p => p.id === id);
    const title = promptObj ? promptObj.title : "Prompt";
    showToast(isAdded ? `"${title}" added to favorites ⭐` : `"${title}" removed from favorites`, isAdded ? "success" : "info");
}

// 6. PROMPT STORAGE CONTROLLER
function loadPrompts() {
    const localPrompts = localStorage.getItem("promptglass-prompts");
    if (localPrompts) {
        try {
            prompts = JSON.parse(localPrompts);
            
            // Check if we need to migrate to the 30 new defaults or adapt old schema keys
            const defaultPromptsInStorage = prompts.filter(p => p.id.toString().startsWith("default-"));
            const hasNewSchema = prompts.length > 0 && (prompts[0].hasOwnProperty("shortDescription") || prompts[0].hasOwnProperty("text"));
            
            if (defaultPromptsInStorage.length !== 30 || !hasNewSchema) {
                // Keep any custom user prompts, discard old defaults
                const customPrompts = prompts.filter(p => !p.id.toString().startsWith("default-"));
                // Transform any old custom prompts to use new schema keys if necessary
                const migratedCustom = customPrompts.map(p => ({
                    id: p.id,
                    title: p.title,
                    category: p.category,
                    tags: p.tags,
                    shortDescription: p.shortDescription || p.description || "",
                    text: p.text || p.body || ""
                }));
                prompts = [...initialPrompts, ...migratedCustom];
                savePromptsToStorage();
            }
        } catch (e) {
            console.error("Error parsing local prompts, resetting database", e);
            prompts = [...initialPrompts];
            savePromptsToStorage();
        }
    } else {
        prompts = [...initialPrompts];
        savePromptsToStorage();
    }
}

function savePromptsToStorage() {
    localStorage.setItem("promptglass-prompts", JSON.stringify(prompts));
}

// 7. RENDER LOGIC
function renderPrompts() {
    // Clear grid
    promptsGrid.innerHTML = "";

    // Filter prompts based on search and category
    const filteredPrompts = prompts.filter(prompt => {
        // Handle categories filters
        let matchesCategory = false;
        if (activeCategory === "all") {
            matchesCategory = true;
        } else if (activeCategory === "favorites") {
            matchesCategory = favorites.includes(prompt.id);
        } else {
            matchesCategory = prompt.category.toLowerCase() === activeCategory.toLowerCase();
        }
        
        // Handle live text search
        const cleanQuery = searchQuery.trim().toLowerCase();
        const matchesSearch = !cleanQuery || 
            prompt.title.toLowerCase().includes(cleanQuery) ||
            prompt.shortDescription.toLowerCase().includes(cleanQuery) ||
            prompt.text.toLowerCase().includes(cleanQuery) ||
            prompt.tags.some(tag => tag.toLowerCase().includes(cleanQuery));

        return matchesCategory && matchesSearch;
    });

    // Update Counter
    statsCounter.textContent = `Showing ${filteredPrompts.length} prompt${filteredPrompts.length === 1 ? '' : 's'}`;

    // Handle empty state
    if (filteredPrompts.length === 0) {
        promptsGrid.style.display = "none";
        emptyState.style.display = "flex";
        return;
    }

    promptsGrid.style.display = "grid";
    emptyState.style.display = "none";

    // Generate prompt cards
    filteredPrompts.forEach(prompt => {
        const isCustom = !prompt.id.toString().startsWith("default-");
        const card = document.createElement("div");
        card.className = "prompt-card glass-card";
        card.setAttribute("data-category", prompt.category);
        card.setAttribute("data-id", prompt.id);

        // Header Structure (Category Badge & Actions)
        const headerDiv = document.createElement("div");
        headerDiv.className = "card-header";
        
        const categoryBadge = document.createElement("span");
        categoryBadge.className = "card-category";
        categoryBadge.textContent = prompt.category;
        headerDiv.appendChild(categoryBadge);

        const actionsDiv = document.createElement("div");
        actionsDiv.className = "card-actions";

        // Star Favorite toggle button
        const starBtn = document.createElement("button");
        const isFav = favorites.includes(prompt.id);
        starBtn.className = `card-action-btn star-btn ${isFav ? 'active' : ''}`;
        starBtn.setAttribute("aria-label", "Toggle favorite");
        starBtn.innerHTML = isFav ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>';
        starBtn.addEventListener("click", (e) => {
            e.stopPropagation(); // Prevent card trigger copy
            toggleFavorite(prompt.id, starBtn);
        });
        actionsDiv.appendChild(starBtn);

        // Copy button
        const copyBtn = document.createElement("button");
        copyBtn.className = "card-action-btn copy-btn";
        copyBtn.setAttribute("aria-label", "Copy prompt to clipboard");
        copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
        copyBtn.addEventListener("click", (e) => {
            e.stopPropagation(); 
            copyToClipboard(prompt.text, copyBtn);
        });
        actionsDiv.appendChild(copyBtn);

        // Delete button for custom cards
        if (isCustom) {
            const deleteBtn = document.createElement("button");
            deleteBtn.className = "card-action-btn delete-btn";
            deleteBtn.setAttribute("aria-label", "Delete prompt");
            deleteBtn.innerHTML = '<i class="fa-regular fa-trash-can"></i>';
            deleteBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                deletePrompt(prompt.id);
            });
            actionsDiv.appendChild(deleteBtn);
        }

        headerDiv.appendChild(actionsDiv);
        card.appendChild(headerDiv);

        // Card Content
        const titleEl = document.createElement("h3");
        titleEl.className = "card-title";
        titleEl.textContent = prompt.title;
        card.appendChild(titleEl);

        const descEl = document.createElement("p");
        descEl.className = "card-description";
        descEl.textContent = prompt.shortDescription;
        card.appendChild(descEl);

        // Tags
        const tagsContainer = document.createElement("div");
        tagsContainer.className = "card-tags";
        prompt.tags.forEach(tag => {
            const tagSpan = document.createElement("span");
            tagSpan.className = "tag-badge";
            tagSpan.textContent = `#${tag}`;
            tagSpan.addEventListener("click", (e) => {
                e.stopPropagation();
                searchQuery = tag;
                searchInput.value = tag;
                searchClearBtn.style.display = "flex";
                renderPrompts();
            });
            tagsContainer.appendChild(tagSpan);
        });
        card.appendChild(tagsContainer);

        // Hover CTA Indicator
        const ctaIndicator = document.createElement("div");
        ctaIndicator.className = "card-preview-indicator";
        ctaIndicator.innerHTML = 'Copy <i class="fa-solid fa-angle-right"></i>';
        card.appendChild(ctaIndicator);

        // Card click triggers instant copy
        card.addEventListener("click", () => {
            copyToClipboard(prompt.text, null, prompt.title);
        });

        promptsGrid.appendChild(card);
    });
}

// 8. ACTIONS (COPY & DELETE)
async function copyToClipboard(text, element = null, title = "") {
    try {
        await navigator.clipboard.writeText(text);
        
        if (element) {
            const icon = element.querySelector("i");
            icon.className = "fa-solid fa-check";
            element.style.background = "#10b981";
            element.style.borderColor = "transparent";
            element.style.color = "#ffffff";
            
            setTimeout(() => {
                icon.className = "fa-regular fa-copy";
                element.style.background = "";
                element.style.borderColor = "";
                element.style.color = "";
            }, 2000);
        }

        const msgTitle = title ? `"${title}"` : "Prompt";
        showToast(`${msgTitle} copied to clipboard!`, "success");
    } catch (err) {
        console.error("Clipboard failure: ", err);
        showToast("Could not copy text automatically. Please select and copy.", "delete");
    }
}

function deletePrompt(id) {
    if (confirm("Are you sure you want to delete this custom prompt?")) {
        const index = prompts.findIndex(p => p.id === id);
        if (index > -1) {
            const deletedTitle = prompts[index].title;
            
            // Remove from favorites if it exists there
            const favIndex = favorites.indexOf(id);
            if (favIndex > -1) {
                favorites.splice(favIndex, 1);
                saveFavorites();
            }

            prompts.splice(index, 1);
            savePromptsToStorage();
            
            // Render transition
            const cardEl = document.querySelector(`.prompt-card[data-id="${id}"]`);
            if (cardEl) {
                cardEl.style.transform = "scale(0.8) translateY(20px)";
                cardEl.style.opacity = "0";
                cardEl.style.transition = "all 0.3s ease";
                setTimeout(() => {
                    renderPrompts();
                }, 300);
            } else {
                renderPrompts();
            }
            
            showToast(`"${deletedTitle}" deleted successfully.`, "delete");
        }
    }
}

// Function to reset prompts database to default
function resetDatabase() {
    if (confirm("Reset to default prompt library? This will clear custom prompts.")) {
        prompts = [...initialPrompts];
        favorites = [];
        savePromptsToStorage();
        saveFavorites();
        renderPrompts();
        showToast("Database and Favorites reset to defaults.", "info");
    }
}

// 9. TOAST NOTIFICATION CREATOR
function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let iconHTML = '<i class="fa-solid fa-circle-check"></i>';
    if (type === "info") {
        iconHTML = '<i class="fa-solid fa-circle-info"></i>';
    } else if (type === "delete") {
        iconHTML = '<i class="fa-solid fa-circle-xmark"></i>';
    }

    toast.innerHTML = `${iconHTML} <span>${message}</span>`;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add("show");
    }, 50);

    setTimeout(() => {
        toast.classList.remove("show");
        toast.addEventListener("transitionend", () => {
            toast.remove();
        });
    }, 3000);
}

// 10. FORM VALIDATIONS & DYNAMIC SUBMISSION
function handleFormSubmit(e) {
    e.preventDefault();
    
    let isValid = true;

    const titleInput = document.getElementById("prompt-title");
    const categorySelect = document.getElementById("prompt-category");
    const tagsInput = document.getElementById("prompt-tags");
    const descriptionInput = document.getElementById("prompt-description");
    const bodyTextarea = document.getElementById("prompt-body");

    document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("active"));

    if (!titleInput.value.trim()) {
        const err = document.getElementById("title-error");
        err.textContent = "Please enter a descriptive prompt title.";
        err.classList.add("active");
        isValid = false;
    }

    if (!tagsInput.value.trim()) {
        const err = document.getElementById("tags-error");
        err.textContent = "Please add at least one keyword tag.";
        err.classList.add("active");
        isValid = false;
    }

    if (!descriptionInput.value.trim()) {
        const err = document.getElementById("description-error");
        err.textContent = "Please write a short description.";
        err.classList.add("active");
        isValid = false;
    }

    if (!bodyTextarea.value.trim()) {
        const err = document.getElementById("body-error");
        err.textContent = "Prompt body content cannot be empty.";
        err.classList.add("active");
        isValid = false;
    }

    if (!isValid) return;

    const tagsArr = tagsInput.value
        .split(",")
        .map(tag => tag.trim().toLowerCase())
        .filter(tag => tag.length > 0);

    const newPrompt = {
        id: "custom-" + Date.now(),
        title: titleInput.value.trim(),
        category: categorySelect.value,
        shortDescription: descriptionInput.value.trim(),
        tags: tagsArr,
        text: bodyTextarea.value.trim()
    };

    prompts.unshift(newPrompt);
    savePromptsToStorage();
    
    closeAddModal();
    renderPrompts();
    showToast(`Successfully created "${newPrompt.title}"!`, "success");
}

// 11. EVENT LISTENERS SETUP
function setupEventListeners() {
    themeToggle.addEventListener("click", toggleTheme);

    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        if (searchQuery.trim().length > 0) {
            searchClearBtn.style.display = "flex";
        } else {
            searchClearBtn.style.display = "none";
        }
        renderPrompts();
    });

    searchClearBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        searchClearBtn.style.display = "none";
        renderPrompts();
        searchInput.focus();
    });

    categoryFilterContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;

        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        activeCategory = btn.getAttribute("data-category");
        renderPrompts();
    });

    openModalBtn.addEventListener("click", openAddModal);
    closeModalBtn.addEventListener("click", closeAddModal);
    cancelModalBtn.addEventListener("click", closeAddModal);
    
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeAddModal();
        }
    });

    addPromptForm.addEventListener("submit", handleFormSubmit);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            closeAddModal();
        }
    });
}

function openAddModal() {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
    setTimeout(() => {
        document.getElementById("prompt-title").focus();
    }, 100);
}

function closeAddModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
    addPromptForm.reset();
    document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("active"));
}
