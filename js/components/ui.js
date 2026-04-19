import { planets, exoplanets, deepSkyObjects, agencies, timelineEvents, facts } from '../data/data.js';

export function initUI() {
    initNavigation();
    renderPlanets();
    renderExoplanets();
    renderDeepSky();
    renderAgencies();
    renderTimeline();
    initFactWidget();
    initScrollAnimations();
    initParallax();
}

function initNavigation() {
    const nav = document.getElementById('main-nav');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    // Sticky nav
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Smooth scroll and active link
    navLinksItems.forEach(link => {
        link.addEventListener('click', (e) => {
            navLinksItems.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
            }
        });
    });
}

function renderPlanets() {
    const track = document.getElementById('planets-track');
    if (!track) return;

    track.innerHTML = planets.map((planet, index) => `
        <div class="planet-card glass-card">
            <div class="planet-visual">
                <div class="planet-sphere" style="background: ${planet.color};"></div>
            </div>
            <h3 class="planet-name">${planet.name}</h3>
            <span class="planet-type" style="border-color: var(--color-${planet.type.split(' ')[0].toLowerCase()}); color: var(--color-${planet.type.split(' ')[0].toLowerCase()});">${planet.type}</span>
            <div class="planet-stats">
                <div><span class="stat-label">Diameter</span><span class="stat-value">${planet.diameter}</span></div>
                <div><span class="stat-label">Distance</span><span class="stat-value">${planet.distance}</span></div>
                <div><span class="stat-label">Moons</span><span class="stat-value">${planet.moons}</span></div>
                <div><span class="stat-label">Temp</span><span class="stat-value">${planet.temp}</span></div>
            </div>
            <p class="planet-desc">${planet.desc}</p>
            <button class="accordion-toggle" aria-expanded="false" aria-controls="content-${index}">
                Learn More <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
            </button>
            <div class="accordion-content" id="content-${index}">
                <p>Orbital Period: <span class="mono">${planet.period}</span></p>
                <p style="margin-top: 10px;">More detailed exploration data about ${planet.name} is currently being gathered by ongoing missions.</p>
            </div>
        </div>
    `).join('');

    // Accordion Logic
    document.querySelectorAll('.accordion-toggle').forEach(btn => {
        btn.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isOpen = content.classList.contains('open');
            
            // Close all
            document.querySelectorAll('.accordion-content').forEach(c => c.classList.remove('open'));
            document.querySelectorAll('.accordion-toggle').forEach(b => {
                b.setAttribute('aria-expanded', 'false');
                b.innerHTML = `Learn More <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>`;
            });

            // Open clicked
            if (!isOpen) {
                content.classList.add('open');
                this.setAttribute('aria-expanded', 'true');
                this.innerHTML = `Show Less <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>`;
            }
        });
    });
}

function renderExoplanets() {
    const grid = document.getElementById('exoplanets-grid');
    const tabs = document.querySelectorAll('#exo-tabs .tab-btn');
    if (!grid) return;

    function buildBadge(status) {
        if (status === 'Habitable Zone') return '<span class="badge badge-habitable">Habitable</span>';
        if (status === 'Hot Jupiter') return '<span class="badge badge-hot">Hot Jupiter</span>';
        if (status === 'Super-Earth') return '<span class="badge badge-super">Super-Earth</span>';
        return '<span class="badge badge-default">Confirmed</span>';
    }

    function render(filter) {
        let filtered = exoplanets;
        if (filter !== 'all') {
            if (filter === 'Confirmed') {
                // All are confirmed, just show all
            } else {
                filtered = exoplanets.filter(p => p.status === filter || p.type === filter);
            }
        }

        grid.innerHTML = filtered.map(planet => `
            <div class="exo-card glass-card">
                <div class="exo-visual">
                    <div class="exo-orb" style="--orb-color: ${planet.color};"></div>
                    ${buildBadge(planet.status || planet.type)}
                </div>
                <div class="exo-header">
                    <h3 class="exo-name">${planet.name}</h3>
                    <div class="exo-star">Star: <span class="mono">${planet.star}</span></div>
                    <div class="exo-star">Constellation: <span class="mono">${planet.constellation}</span></div>
                </div>
                <p class="planet-desc">${planet.desc}</p>
                <div class="exo-info">
                    <div class="planet-stats" style="margin-bottom:0">
                        <div><span class="stat-label">Distance</span><span class="stat-value">${planet.distance}</span></div>
                        <div><span class="stat-label">Discovered</span><span class="stat-value">${planet.year}</span></div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    render('all');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            render(tab.dataset.filter);
        });
    });
}

function renderDeepSky() {
    const masonry = document.getElementById('deep-sky-masonry');
    if (!masonry) return;

    masonry.innerHTML = deepSkyObjects.map(obj => `
        <div class="deep-sky-card glass-card" data-type="${obj.type}">
            <span class="ds-type">${obj.type}</span>
            <h3 class="ds-name">${obj.name}</h3>
            <div class="planet-stats" style="margin-bottom: 1rem;">
                <div><span class="stat-label">ID</span><span class="stat-value">${obj.id}</span></div>
                <div><span class="stat-label">Constellation</span><span class="stat-value">${obj.constellation}</span></div>
                <div><span class="stat-label">Distance</span><span class="stat-value">${obj.distance}</span></div>
                <div><span class="stat-label">Size</span><span class="stat-value">${obj.size}</span></div>
            </div>
            <p class="planet-desc" style="font-size: 0.85rem; margin-bottom: 0;">${obj.desc}</p>
        </div>
    `).join('');
}

function renderAgencies() {
    const tabsContainer = document.getElementById('agency-tabs');
    const contentContainer = document.getElementById('agency-content');
    if (!tabsContainer || !contentContainer) return;

    const agencyKeys = Object.keys(agencies);
    
    tabsContainer.innerHTML = agencyKeys.map((key, i) => `
        <div class="agency-tab ${i === 0 ? 'active' : ''}" data-agency="${key}">
            <h3>${key}</h3>
        </div>
    `).join('');

    function renderAgencyContent(key) {
        const agency = agencies[key];
        
        // Remove old animation
        contentContainer.style.animation = 'none';
        contentContainer.offsetHeight; // trigger reflow
        contentContainer.style.animation = 'fadeIn 0.5s ease-out';

        let missionsHTML = agency.missions.map(m => {
            let statusClass = 'status-active';
            if (m.status === 'Completed') statusClass = 'status-completed';
            if (m.status === 'Upcoming') statusClass = 'status-upcoming';

            return `
            <div class="mission-card glass-card">
                <span class="mission-status ${statusClass}">${m.status}</span>
                <h4 class="mission-name">${m.name}</h4>
                <div class="mission-year">${m.year} | ${m.type}</div>
                <p class="planet-desc" style="margin-bottom:0">${m.desc}</p>
            </div>
            `;
        }).join('');

        contentContainer.innerHTML = `
            <div class="agency-header">
                <div class="agency-logo-placeholder">${key}</div>
                <div class="agency-details">
                    <h3>${agency.name}</h3>
                    <div class="agency-meta">Founded: ${agency.founded} | ${agency.region}</div>
                </div>
            </div>
            <div class="mission-tabs">
                <button class="mission-tab active">Featured Missions</button>
            </div>
            <div class="grid-3-col">
                ${missionsHTML}
            </div>
        `;
    }

    renderAgencyContent(agencyKeys[0]);

    document.querySelectorAll('.agency-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.agency-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderAgencyContent(tab.dataset.agency);
        });
    });
}

function renderTimeline() {
    const container = document.getElementById('timeline-container');
    if (!container) return;

    container.innerHTML = timelineEvents.map((evt, i) => {
        const futureClass = evt.future ? 'timeline-future' : '';
        return `
        <div class="timeline-item ${evt.side} fade-in-up" style="transition-delay: ${i * 0.1}s">
            <div class="timeline-content glass-card ${futureClass}">
                <div class="timeline-date">${evt.year}</div>
                <h3 style="margin-bottom: 5px;">${evt.title}</h3>
                <div style="font-size: 0.8rem; color: var(--accent-blue); font-family: 'Space Mono', monospace; margin-bottom: 10px;">${evt.agency}</div>
                <p style="font-size: 0.9rem; color: var(--text-muted);">${evt.desc}</p>
                ${evt.future ? '<div class="badge badge-hot" style="position:static; display:inline-block; margin-top:10px;">Projected</div>' : ''}
            </div>
        </div>
        `;
    }).join('');
}

function initFactWidget() {
    const widget = document.getElementById('fact-widget');
    const textEl = document.getElementById('fact-text');
    if (!widget || !textEl) return;

    let currentFact = 0;
    
    setTimeout(() => {
        widget.classList.add('show');
    }, 3000);

    setInterval(() => {
        widget.classList.remove('show');
        setTimeout(() => {
            currentFact = (currentFact + 1) % facts.length;
            textEl.innerText = facts[currentFact];
            widget.classList.add('show');
        }, 500); // Wait for hide animation
    }, 8000);
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.fade-in-up, .timeline-item').forEach(el => {
        observer.observe(el);
    });
}

function initParallax() {
    const heroContent = document.querySelector('.hero-content');
    if (!heroContent) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrollY * 0.4}px)`;
            heroContent.style.opacity = 1 - (scrollY / window.innerHeight) * 1.5;
        }
    });
}
