// Sample distinct tools data
// In a real scenario, this could be fetched from an API or a JSON file.
const toolsData = [
    {
        id: "spot-id-mapper",
        name: "Spot ID Mapper",
        description: "Automatically map incorrect CSV Spot IDs to correct verified CSV IDs using 3D tolerance for BIW.",
        icon: "📍",
        category: "utility",
        url: "tools/spot-id-mapper.html"
    },
    {
        id: "shop-bill-tracker",
        name: "Shop Bill Tracker",
        description: "Track room expenses, manage roommates, and auto-calculate individual shares.",
        icon: "🛒",
        category: "utility",
        url: "tools/shop-bill-tracker.html"
    },
    {
        id: "color-picker",
        name: "Color Palette Gen",
        description: "Generate beautiful, harmonious color palettes and export them instantly.",
        icon: "🎨",
        category: "design",
        url: "#"
    },
    {
        id: "pdf-to-ppt",
        name: "PDF to PPT Converter",
        description: "Securely convert PDF presentations into editable PowerPoint slides fully offline.",
        icon: "📑",
        category: "utility",
        url: "tools/pdf-to-ppt.html"
    },
    {
        id: "hash-gen",
        name: "Hash Generator",
        description: "Generate MD5, SHA-1, SHA-256 and other hashes securely in the browser.",
        icon: "🔐",
        category: "utility",
        url: "#"
    },
    {
        id: "svg-optim",
        name: "SVG Optimizer",
        description: "Clean up and minify SVG files to reduce file size without losing quality.",
        icon: "✨",
        category: "design",
        url: "#"
    }
];

// DOM Elements
const gridContainer = document.getElementById('toolsGrid');
const searchInput = document.getElementById('toolSearch');
const filterTags = document.querySelectorAll('.filter-tag');
const noResultsMsg = document.getElementById('noResults');
const currentYearSpan = document.getElementById('currentYear');

// Set current year in footer
currentYearSpan.textContent = new Date().getFullYear();

// Initialize
function init() {
    renderTools(toolsData);
    setupEventListeners();
}

// Generate HTML for a single tool card
function createToolCardHtml(tool) {
    return `
        <a href="${tool.url}" class="tool-card" data-category="${tool.category}">
            <div class="card-header">
                <div class="card-icon">${tool.icon}</div>
                <h3 class="card-title">${tool.name}</h3>
            </div>
            <p class="card-desc">${tool.description}</p>
            <div class="card-footer">
                <span class="card-tag">${getCategoryName(tool.category)}</span>
                <span class="card-link">
                    Open Tool
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </span>
            </div>
        </a>
    `;
}

// Helper: Get user-friendly category name
function getCategoryName(categoryId) {
    const map = {
        'dev': 'Developer',
        'design': 'Design',
        'utility': 'Utility'
    };
    return map[categoryId] || categoryId;
}

// Render tools to DOM
function renderTools(tools) {
    if (tools.length === 0) {
        gridContainer.innerHTML = '';
        noResultsMsg.classList.remove('hidden');
        return;
    }

    noResultsMsg.classList.add('hidden');
    gridContainer.innerHTML = tools.map(tool => createToolCardHtml(tool)).join('');

    // Setup dynamic hover card effect (mouse tracking)
    setupCardHoverEffects();
}

// Interactive Hover Lighting Effect
function setupCardHoverEffects() {
    const cards = document.querySelectorAll('.tool-card');

    for (const card of cards) {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    }
}

// Setup all event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleFilter);

    // Category filter tags
    filterTags.forEach(tag => {
        tag.addEventListener('click', (e) => {
            // Update active state
            filterTags.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');

            // Trigger filter
            handleFilter();
        });
    });
}

// Handle both text search and category filtering together
function handleFilter() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const activeCategory = document.querySelector('.filter-tag.active').dataset.filter;

    const filteredTools = toolsData.filter(tool => {
        const matchesSearch = tool.name.toLowerCase().includes(searchTerm) ||
            tool.description.toLowerCase().includes(searchTerm);
        const matchesCategory = activeCategory === 'all' || tool.category === activeCategory;

        return matchesSearch && matchesCategory;
    });

    renderTools(filteredTools);
}

// Run initial setup on load
document.addEventListener('DOMContentLoaded', init);
