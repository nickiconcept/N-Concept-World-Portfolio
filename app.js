/* ==========================================================================
   N Concept World Portfolio - Core Application Logic & Admin Engine
   ========================================================================== */

// --- Default Mock Projects (Fallback / Source Code Database) ---
const DEFAULT_PROJECTS = [
  {
    id: "proj_1",
    title: "Zenith Analytics Dashboard",
    category: "webapp",
    demoUrl: "https://zenith-dashboard.nconceptworld.com",
    codeUrl: "https://github.com/nickiconcept/zenith-dashboard",
    icon: "fa-chart-line",
    color1: "#00f0ff",
    color2: "#6366f1",
    desc: "A high-fidelity SaaS metrics dashboard featuring real-time stream simulation, dynamic widgets, interactive charts, and accessible dark modes.",
    tags: ["React", "Chart.js", "Node.js", "WebSockets"]
  },
  {
    id: "proj_2",
    title: "Nebula Branding System",
    category: "graphic",
    demoUrl: "https://behance.net/nconceptworld/nebula",
    codeUrl: "",
    icon: "fa-palette",
    color1: "#ff007f",
    color2: "#8b5cf6",
    desc: "A futuristic visual brand identity package designed for Nebula AI. Includes detailed corporate vector logos, color systems, and typographic grids.",
    tags: ["Figma", "Illustrator", "Vector Art", "Branding"]
  },
  {
    id: "proj_3",
    title: "Apex Kanban Board",
    category: "webapp",
    demoUrl: "https://apex-planner.nconceptworld.com",
    codeUrl: "https://github.com/nickiconcept/apex-planner",
    icon: "fa-list-check",
    color1: "#00ff88",
    color2: "#00f0ff",
    desc: "A lightweight collaborative workspace planner featuring HTML5 native drag-and-drop operations, card tags, search filters, and persistent storage.",
    tags: ["Vanilla JS", "HTML5 DnD", "CSS Grid", "localStorage"]
  },
  {
    id: "proj_4",
    title: "Horizon 3D Art Concepts",
    category: "graphic",
    demoUrl: "https://artstation.com/nconceptworld/horizon",
    codeUrl: "",
    icon: "fa-cube",
    color1: "#a855f7",
    color2: "#ff007f",
    desc: "A stunning showcase of futuristic low-poly 3D spacescapes and cyberpunk room layouts rendered using custom Blender shaders, cycles lighting, and post-effects.",
    tags: ["Blender", "3D Rendering", "Cycles", "Materials"]
  }
];

// --- App State ---
let projects = [];
const ADMIN_PASSWORD = "admin123";

// --- DOM Query Selectors ---
const header = document.querySelector('.header');
const navMenu = document.getElementById('nav-menu');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const projectsGrid = document.getElementById('projects-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const contactForm = document.getElementById('contact-form');
const dynamicGreeting = document.getElementById('dynamic-greeting');
const localTimeIndicator = document.getElementById('local-time-indicator');
const backToTop = document.getElementById('back-to-top');

// Admin Elements
const adminTrigger = document.getElementById('admin-trigger');
const adminAuthOverlay = document.getElementById('admin-auth-overlay');
const adminAuthClose = document.getElementById('admin-auth-close');
const adminLoginForm = document.getElementById('admin-login-form');
const adminPasswordInput = document.getElementById('admin-password');

const adminDashOverlay = document.getElementById('admin-dash-overlay');
const adminDashClose = document.getElementById('admin-dash-close');
const adminLogoutBtn = document.getElementById('admin-logout-btn');
const adminProjectsList = document.getElementById('admin-projects-list');
const adminNewBtn = document.getElementById('admin-new-btn');
const adminExportBtn = document.getElementById('admin-export-btn');
const jsonExportOutput = document.getElementById('json-export-output');

// Admin Project Form Elements
const adminProjectForm = document.getElementById('admin-project-form');
const formActionTitle = document.getElementById('form-action-title');
const editProjectId = document.getElementById('edit-project-id');
const projectTitleInput = document.getElementById('project-title-input');
const projectCategoryInput = document.getElementById('project-category-input');
const projectDemoInput = document.getElementById('project-demo-input');
const projectCodeInput = document.getElementById('project-code-input');
const projectIconInput = document.getElementById('project-icon-input');
const projectColor1Input = document.getElementById('project-color1-input');
const projectColor2Input = document.getElementById('project-color2-input');
const projectDescInput = document.getElementById('project-desc-input');
const projectTagsInput = document.getElementById('project-tags-input');
const projectFormSubmit = document.getElementById('project-form-submit');
const projectFormCancel = document.getElementById('project-form-cancel');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  initProjects();
  initDynamicComponents();
  setupEventListeners();
  checkAdminSession();
});

// --- Project Storage and Rendering Engine ---
function initProjects() {
  const stored = localStorage.getItem('ncw_portfolio_projects');
  if (stored) {
    try {
      projects = JSON.parse(stored);
    } catch (e) {
      console.error("Error parsing stored projects, reverting to defaults.", e);
      projects = [...DEFAULT_PROJECTS];
      saveProjectsToStorage();
    }
  } else {
    projects = [...DEFAULT_PROJECTS];
    saveProjectsToStorage();
  }
  renderPortfolio('all');
}

function saveProjectsToStorage() {
  localStorage.setItem('ncw_portfolio_projects', JSON.stringify(projects));
}

function renderPortfolio(filterCategory = 'all') {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = '';
  
  const filtered = projects.filter(proj => {
    if (filterCategory === 'all') return true;
    return proj.category === filterCategory;
  });
  
  if (filtered.length === 0) {
    projectsGrid.innerHTML = `
      <div class="glass-panel" style="grid-column: 1/-1; padding: 3rem; text-align: center; color: var(--text-secondary);">
        <i class="fa-solid fa-folder-open" style="font-size: 2.5rem; color: var(--accent-cyan); margin-bottom: 1rem; display: block;"></i>
        <p>No projects found in this category.</p>
      </div>
    `;
    return;
  }
  
  filtered.forEach(proj => {
    const card = document.createElement('div');
    card.className = 'project-card glass-panel';
    card.setAttribute('data-id', proj.id);
    
    // Convert tags array to layout HTML
    const tagsHtml = proj.tags.map(t => `<span class="project-tag">${escapeHtml(t)}</span>`).join('');
    
    // Double safeguard for Github links
    const codeBtn = proj.codeUrl 
      ? `<a href="${escapeHtml(proj.codeUrl)}" target="_blank" class="project-link-btn" title="GitHub Source"><i class="fa-brands fa-github"></i></a>` 
      : '';
      
    card.innerHTML = `
      <div class="project-image">
        <div class="project-graphics-fallback" style="--gradient-color-1: ${proj.color1 || '#00f0ff'}33; --accent-color: ${proj.color1 || '#00f0ff'};">
          <i class="fa-solid ${escapeHtml(proj.icon || 'fa-code')} project-gfx-symbol" style="color: ${proj.color1 || '#00f0ff'}; text-shadow: 0 0 15px ${proj.color1 || '#00f0ff'};"></i>
        </div>
        <div class="project-overlay">
          <div class="project-links">
            <a href="${escapeHtml(proj.demoUrl)}" target="_blank" class="project-link-btn" title="Live Preview"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            ${codeBtn}
          </div>
        </div>
      </div>
      <div class="project-content">
        <div class="project-meta">
          <span class="project-category">${proj.category === 'webapp' ? 'Web Application' : 'Graphic Design'}</span>
        </div>
        <h3 class="project-title">${escapeHtml(proj.title)}</h3>
        <p class="project-desc">${escapeHtml(proj.desc)}</p>
        <div class="project-tags">
          ${tagsHtml}
        </div>
      </div>
    `;
    projectsGrid.appendChild(card);
  });
}

// Helper to escape HTML tags to prevent XSS in client storage
function escapeHtml(unsafe) {
  if (!unsafe) return '';
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// --- Dynamic Core Components ---
function initDynamicComponents() {
  // 1. Local Time Clock (GMT+1 Offset)
  function updateClock() {
    if (!localTimeIndicator) return;
    const now = new Date();
    // UTC time + 1 hour for GMT+1 (WAT)
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const watTime = new Date(utc + (3600000 * 1)); 
    
    let hours = watTime.getHours();
    const minutes = String(watTime.getMinutes()).padStart(2, '0');
    const seconds = String(watTime.getSeconds()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    const hoursStr = String(hours).padStart(2, '0');
    
    localTimeIndicator.innerHTML = `<i class="fa-solid fa-clock"></i> Local Time: ${hoursStr}:${minutes}:${seconds} ${ampm} (WAT)`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 2. Greeting generator
  if (dynamicGreeting) {
    const hour = new Date().getHours();
    let text = "";
    if (hour >= 5 && hour < 12) {
      text = "Good Morning! We are N Concept World";
    } else if (hour >= 12 && hour < 18) {
      text = "Good Afternoon! We are N Concept World";
    } else {
      text = "Good Evening! We are N Concept World";
    }
    dynamicGreeting.textContent = text;
  }
}

// --- Toast Alerts Engine ---
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type} glass-panel`;
  
  let icon = 'fa-check-circle';
  if (type === 'error') icon = 'fa-circle-xmark';
  if (type === 'info') icon = 'fa-circle-info';
  
  toast.innerHTML = `
    <i class="fa-solid ${icon}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Animation delay trigger
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// --- Event Listeners Setup ---
function setupEventListeners() {
  // Mobile responsive nav toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const spans = menuToggle.querySelectorAll('span');
      spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
      spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
      spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
    });
  }

  // Close nav on click of links in mobile
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('active')) {
        menuToggle.click();
      }
    });
  });

  // Header background fade on scroll & Back to Top activation
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      backToTop.classList.add('visible');
    } else {
      header.classList.remove('scrolled');
      backToTop.classList.remove('visible');
    }
    
    // Scroll Spy active tracking
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.clientHeight;
      if (window.scrollY >= (top - 120)) {
        current = sec.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // Back to top scroll execution
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Portfolio categories filter click
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      
      // Visual transitions
      projectsGrid.style.opacity = '0';
      projectsGrid.style.transform = 'translateY(15px)';
      
      setTimeout(() => {
        renderPortfolio(filter);
        projectsGrid.style.opacity = '1';
        projectsGrid.style.transform = 'translateY(0)';
      }, 300);
    });
  });

  // Contact Form Submission
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();
      
      if (!name || !email || !subject || !message) {
        showToast("Please fill in all details.", "error");
        return;
      }
      
      // Simulate form submission
      showToast(`Thank you, ${name}! Your message has been sent successfully.`);
      contactForm.reset();
    });
  }

  // --- Admin Portal Trigger and Modals Events ---
  if (adminTrigger) {
    adminTrigger.addEventListener('click', () => {
      if (isLoggedIn()) {
        openAdminDashboard();
      } else {
        openAdminAuth();
      }
    });
  }

  if (adminAuthClose) {
    adminAuthClose.addEventListener('click', closeAdminAuth);
  }

  if (adminDashClose) {
    adminDashClose.addEventListener('click', closeAdminDashboard);
  }

  // Password submission login
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pwd = adminPasswordInput.value;
      if (pwd === ADMIN_PASSWORD) {
        sessionStorage.setItem('ncw_admin_logged_in', 'true');
        adminPasswordInput.value = '';
        closeAdminAuth();
        showToast("Access Granted. Welcome Administrator.", "success");
        setTimeout(openAdminDashboard, 400);
      } else {
        showToast("Access Denied. Incorrect Password.", "error");
        adminPasswordInput.value = '';
        adminPasswordInput.focus();
      }
    });
  }

  // Logout click
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('ncw_admin_logged_in');
      closeAdminDashboard();
      showToast("Logged out successfully.", "info");
    });
  }

  // Open Form to Create Project
  if (adminNewBtn) {
    adminNewBtn.addEventListener('click', () => {
      resetAdminForm();
      projectTitleInput.focus();
    });
  }

  // Export JSON source
  if (adminExportBtn) {
    adminExportBtn.addEventListener('click', () => {
      if (jsonExportOutput.style.display === 'block') {
        jsonExportOutput.style.display = 'none';
        adminExportBtn.innerHTML = '<i class="fa-solid fa-code"></i> Generate Export Array';
      } else {
        const cleanProjects = projects.map(p => ({
          id: p.id,
          title: p.title,
          category: p.category,
          demoUrl: p.demoUrl,
          codeUrl: p.codeUrl,
          icon: p.icon,
          color1: p.color1,
          color2: p.color2,
          desc: p.desc,
          tags: p.tags
        }));
        
        jsonExportOutput.textContent = `const DEFAULT_PROJECTS = ${JSON.stringify(cleanProjects, null, 2)};`;
        jsonExportOutput.style.display = 'block';
        adminExportBtn.innerHTML = '<i class="fa-solid fa-eye-slash"></i> Hide Export Array';
        
        // Select Text automatically for easy copying
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(jsonExportOutput);
        selection.removeAllRanges();
        selection.addRange(range);
        showToast("Text selected! Copy using Ctrl+C", "info");
      }
    });
  }

  // Handle Admin Project Submit (Create / Update CRUD)
  if (adminProjectForm) {
    adminProjectForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const title = projectTitleInput.value.trim();
      const category = projectCategoryInput.value;
      const demoUrl = projectDemoInput.value.trim();
      const codeUrl = projectCodeInput.value.trim();
      const icon = projectIconInput.value.trim();
      const color1 = projectColor1Input.value;
      const color2 = projectColor2Input.value;
      const desc = projectDescInput.value.trim();
      const tagsString = projectTagsInput.value.trim();
      const targetId = editProjectId.value;
      
      if (!title || !demoUrl || !icon || !desc || !tagsString) {
        showToast("Missing required field contents.", "error");
        return;
      }
      
      // Parse tags
      const tags = tagsString.split(',').map(t => t.trim()).filter(t => t.length > 0);
      
      if (targetId) {
        // Edit existing project
        const index = projects.findIndex(p => p.id === targetId);
        if (index !== -1) {
          projects[index] = {
            id: targetId,
            title,
            category,
            demoUrl,
            codeUrl,
            icon,
            color1,
            color2,
            desc,
            tags
          };
          showToast("Portfolio item updated.");
        }
      } else {
        // Create new project
        const newProj = {
          id: 'proj_' + Date.now(),
          title,
          category,
          demoUrl,
          codeUrl,
          icon,
          color1,
          color2,
          desc,
          tags
        };
        projects.push(newProj);
        showToast("New portfolio item added.");
      }
      
      saveProjectsToStorage();
      renderPortfolio('all');
      renderAdminProjectsList();
      resetAdminForm();
      
      // Reset filter button highlight back to ALL
      filterBtns.forEach(btn => {
        if (btn.getAttribute('data-filter') === 'all') btn.classList.add('active');
        else btn.classList.remove('active');
      });
    });
  }

  // Cancel edit form action
  if (projectFormCancel) {
    projectFormCancel.addEventListener('click', resetAdminForm);
  }
}

// --- Admin Portal Helpers ---
function isLoggedIn() {
  return sessionStorage.getItem('ncw_admin_logged_in') === 'true';
}

function checkAdminSession() {
  // If already logged in, no need to do anything. If page is refreshed, we stay logged in.
}

function openAdminAuth() {
  if (adminAuthOverlay) {
    adminAuthOverlay.classList.add('active');
    adminPasswordInput.focus();
  }
}

function closeAdminAuth() {
  if (adminAuthOverlay) {
    adminAuthOverlay.classList.remove('active');
  }
}

function openAdminDashboard() {
  if (adminDashOverlay) {
    renderAdminProjectsList();
    resetAdminForm();
    adminDashOverlay.classList.add('active');
  }
}

function closeAdminDashboard() {
  if (adminDashOverlay) {
    adminDashOverlay.classList.remove('active');
    // Hide json code block if left open
    if (jsonExportOutput) {
      jsonExportOutput.style.display = 'none';
      adminExportBtn.innerHTML = '<i class="fa-solid fa-code"></i> Generate Export Array';
    }
  }
}

// Render Admin Panel list of projects with CRUD triggers
function renderAdminProjectsList() {
  if (!adminProjectsList) return;
  adminProjectsList.innerHTML = '';
  
  if (projects.length === 0) {
    adminProjectsList.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">No projects in inventory.</p>';
    return;
  }
  
  projects.forEach(proj => {
    const item = document.createElement('div');
    item.className = 'admin-proj-item';
    
    item.innerHTML = `
      <div class="admin-proj-info">
        <div class="admin-proj-img-mock" style="background: linear-gradient(135deg, ${proj.color1 || '#00f0ff'}, ${proj.color2 || '#6366f1'}); color: #000;">
          <i class="fa-solid ${escapeHtml(proj.icon || 'fa-code')}"></i>
        </div>
        <div class="admin-proj-meta-text">
          <h4>${escapeHtml(proj.title)}</h4>
          <span>${proj.category === 'webapp' ? 'Web App' : 'Graphic Design'}</span>
        </div>
      </div>
      <div class="admin-proj-actions">
        <button class="btn-icon btn-icon-edit" onclick="triggerEditProject('${proj.id}')" title="Edit Item">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="btn-icon btn-icon-delete" onclick="triggerDeleteProject('${proj.id}')" title="Delete Item">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
    adminProjectsList.appendChild(item);
  });
}

// Reset the project forms
function resetAdminForm() {
  if (!adminProjectForm) return;
  adminProjectForm.reset();
  editProjectId.value = '';
  formActionTitle.textContent = "Create New Portfolio Item";
  projectFormSubmit.innerHTML = '<i class="fa-solid fa-save"></i> Save Portfolio Item';
  projectFormCancel.style.display = 'none';
  projectColor1Input.value = '#00f0ff';
  projectColor2Input.value = '#6366f1';
}

// --- Inline Global Callback functions for Admin Actions ---
window.triggerEditProject = function(id) {
  const proj = projects.find(p => p.id === id);
  if (!proj) return;
  
  // Populate Form Fields
  editProjectId.value = proj.id;
  projectTitleInput.value = proj.title;
  projectCategoryInput.value = proj.category;
  projectDemoInput.value = proj.demoUrl;
  projectCodeInput.value = proj.codeUrl || '';
  projectIconInput.value = proj.icon;
  projectColor1Input.value = proj.color1 || '#00f0ff';
  projectColor2Input.value = proj.color2 || '#6366f1';
  projectDescInput.value = proj.desc;
  projectTagsInput.value = proj.tags.join(', ');
  
  // Form updates
  formActionTitle.textContent = `Edit: ${proj.title}`;
  projectFormSubmit.innerHTML = '<i class="fa-solid fa-save"></i> Update Portfolio Item';
  projectFormCancel.style.display = 'inline-flex';
  
  // Scroll form into view (helpful on narrow viewports)
  adminProjectForm.scrollIntoView({ behavior: 'smooth' });
};

window.triggerDeleteProject = function(id) {
  const proj = projects.find(p => p.id === id);
  if (!proj) return;
  
  const proceed = confirm(`Are you sure you want to delete "${proj.title}" from the portfolio?`);
  if (!proceed) return;
  
  projects = projects.filter(p => p.id !== id);
  saveProjectsToStorage();
  
  renderPortfolio('all');
  renderAdminProjectsList();
  
  // If we were currently editing the deleted project, reset form
  if (editProjectId.value === id) {
    resetAdminForm();
  }
  
  showToast(`Deleted "${proj.title}".`, "info");
};
