// data.js content
const planets = [
    { name: "Mercury", type: "Terrestrial", diameter: "4,880 km", distance: "57.9M km", moons: 0, period: "88 days", temp: "167°C", desc: "The smallest planet in our solar system and closest to the Sun.", color: "linear-gradient(135deg, #a8b2b9, #5e6469)" },
    { name: "Venus", type: "Terrestrial", diameter: "12,104 km", distance: "108.2M km", moons: 0, period: "225 days", temp: "464°C", desc: "Spinning in the opposite direction to most planets, Venus is the hottest planet.", color: "linear-gradient(135deg, #e3cd96, #b88d40)" },
    { name: "Earth", type: "Terrestrial", diameter: "12,742 km", distance: "149.6M km", moons: 1, period: "365.2 days", temp: "15°C", desc: "Our home planet is the only place we know of so far that's inhabited by living things.", color: "linear-gradient(135deg, #4b8cc1, #25583b)" },
    { name: "Mars", type: "Terrestrial", diameter: "6,779 km", distance: "227.9M km", moons: 2, period: "687 days", temp: "-65°C", desc: "A dusty, cold, desert world with a very thin atmosphere.", color: "linear-gradient(135deg, #c1440e, #e77d11)" },
    { name: "Jupiter", type: "Gas Giant", diameter: "139,820 km", distance: "778.5M km", moons: 95, period: "11.9 years", temp: "-110°C", desc: "More than twice as massive than the other planets of our solar system combined.", color: "linear-gradient(135deg, #c88b3a, #e0c8b0, #c88b3a)" },
    { name: "Saturn", type: "Gas Giant", diameter: "116,460 km", distance: "1.4B km", moons: 146, period: "29.5 years", temp: "-140°C", desc: "Adorned with a dazzling, complex system of icy rings.", color: "linear-gradient(135deg, #ead6b8, #ceb8b8)" },
    { name: "Uranus", type: "Ice Giant", diameter: "50,724 km", distance: "2.9B km", moons: 28, period: "84 years", temp: "-195°C", desc: "Rotates at a nearly 90-degree angle from the plane of its orbit.", color: "linear-gradient(135deg, #d1e7e7, #b2d6d6)" },
    { name: "Neptune", type: "Ice Giant", diameter: "49,244 km", distance: "4.5B km", moons: 16, period: "165 years", temp: "-200°C", desc: "Dark, cold, and whipped by supersonic winds. Ice giant.", color: "linear-gradient(135deg, #3f54ba, #274687)" }
];

const exoplanets = [
    { name: "Kepler-452b", star: "Kepler-452", constellation: "Cygnus", distance: "1,800 ly", type: "Super-Earth", status: "Habitable Zone", year: "2015", method: "Transit", desc: "Sometimes called Earth 2.0, orbiting a sun-like star.", color: "#2a9d8f" },
    { name: "Proxima Centauri b", star: "Proxima Centauri", constellation: "Centaurus", distance: "4.2 ly", type: "Terrestrial", status: "Habitable Zone", year: "2016", method: "Radial Velocity", desc: "The closest known exoplanet to the Solar System.", color: "#e9c46a" },
    { name: "TRAPPIST-1e", star: "TRAPPIST-1", constellation: "Aquarius", distance: "39 ly", type: "Terrestrial", status: "Habitable Zone", year: "2017", method: "Transit", desc: "One of seven Earth-sized planets in this system.", color: "#f4a261" },
    { name: "HD 209458 b", star: "HD 209458", constellation: "Pegasus", distance: "159 ly", type: "Gas Giant", status: "Hot Jupiter", year: "1999", method: "Radial Velocity", desc: "The first transiting exoplanet discovered.", color: "#e76f51" },
    { name: "51 Pegasi b", star: "51 Pegasi", constellation: "Pegasus", distance: "50 ly", type: "Gas Giant", status: "Hot Jupiter", year: "1995", method: "Radial Velocity", desc: "The first exoplanet discovered orbiting a main-sequence star.", color: "#ff9f1c" },
    { name: "TOI-700 d", star: "TOI-700", constellation: "Dorado", distance: "101 ly", type: "Terrestrial", status: "Habitable Zone", year: "2020", method: "Transit", desc: "First Earth-sized habitable-zone planet found by TESS.", color: "#457b9d" }
];

const deepSkyObjects = [
    { name: "Orion Nebula", id: "M42", constellation: "Orion", distance: "1,344 ly", size: "65 × 60 arcmin", type: "Nebula", desc: "A diffuse nebula situated south of Orion's Belt." },
    { name: "Andromeda Galaxy", id: "M31", constellation: "Andromeda", distance: "2.5M ly", size: "190 × 60 arcmin", type: "Galaxy", desc: "A barred spiral galaxy and our closest major galactic neighbor." },
    { name: "Pleiades", id: "M45", constellation: "Taurus", distance: "444 ly", size: "110 arcmin", type: "Cluster", desc: "An open star cluster containing middle-aged, hot B-type stars." },
    { name: "Crab Nebula", id: "M1", constellation: "Taurus", distance: "6,500 ly", size: "7 × 5 arcmin", type: "Nebula", desc: "A pulsar wind nebula associated with the 1054 supernova." },
    { name: "Whirlpool Galaxy", id: "M51", constellation: "Canes Venatici", distance: "31M ly", size: "11 × 7 arcmin", type: "Galaxy", desc: "An interacting grand-design spiral galaxy." },
    { name: "Eagle Nebula", id: "M16", constellation: "Serpens", distance: "7,000 ly", size: "7 arcmin", type: "Nebula", desc: "Contains the famous 'Pillars of Creation'." },
    { name: "Omega Centauri", id: "NGC 5139", constellation: "Centaurus", distance: "15,800 ly", size: "36 arcmin", type: "Cluster", desc: "The largest globular cluster in the Milky Way." },
    { name: "Sagittarius A*", id: "Sgr A*", constellation: "Sagittarius", distance: "26,670 ly", size: "N/A", type: "Black Hole", desc: "The supermassive black hole at the Galactic Center." }
];

const agencies = {
    NASA: {
        name: "National Aeronautics and Space Administration",
        founded: 1958,
        region: "United States",
        missions: [
            { name: "Apollo 11", status: "Completed", year: "1969", type: "Lunar", desc: "First humans on the Moon." },
            { name: "Voyager 1", status: "Active", year: "1977", type: "Deep Space", desc: "Farthest human-made object." },
            { name: "James Webb", status: "Active", year: "2021", type: "Deep Space", desc: "Premier space observatory." },
            { name: "Perseverance", status: "Active", year: "2020", type: "Mars", desc: "Searching for ancient life signs." },
            { name: "Artemis III", status: "Upcoming", year: "2026", type: "Lunar", desc: "Return crewed mission to the Moon." },
            { name: "Europa Clipper", status: "Upcoming", year: "2024", type: "Deep Space", desc: "Exploring Jupiter's moon Europa." }
        ]
    },
    ESA: {
        name: "European Space Agency",
        founded: 1975,
        region: "Europe",
        missions: [
            { name: "Rosetta", status: "Completed", year: "2004", type: "Asteroid", desc: "First to orbit and land on a comet." },
            { name: "Gaia", status: "Active", year: "2013", type: "Deep Space", desc: "Mapping the Milky Way." },
            { name: "JUICE", status: "Active", year: "2023", type: "Deep Space", desc: "Jupiter Icy Moons Explorer." },
            { name: "Euclid", status: "Active", year: "2023", type: "Deep Space", desc: "Investigating dark energy and dark matter." },
            { name: "Hera", status: "Upcoming", year: "2024", type: "Asteroid", desc: "Planetary defense mission." }
        ]
    },
    ISRO: {
        name: "Indian Space Research Organisation",
        founded: 1969,
        region: "India",
        missions: [
            { name: "Mangalyaan", status: "Completed", year: "2013", type: "Mars", desc: "First Asian nation to reach Mars orbit." },
            { name: "Chandrayaan-3", status: "Completed", year: "2023", type: "Lunar", desc: "Landed near the lunar south pole." },
            { name: "Aditya-L1", status: "Active", year: "2023", type: "Solar", desc: "Observing the Sun's corona." },
            { name: "Gaganyaan", status: "Upcoming", year: "2025", type: "Crewed", desc: "India's first crewed orbital spacecraft." },
            { name: "Shukrayaan-1", status: "Upcoming", year: "2028", type: "Venus", desc: "Orbiter to Venus." }
        ]
    },
    SpaceX: {
        name: "Space Exploration Technologies Corp.",
        founded: 2002,
        region: "United States (Private)",
        missions: [
            { name: "Falcon 9", status: "Active", year: "2010", type: "Earth Orbit", desc: "First orbital class reusable rocket." },
            { name: "Crew Dragon", status: "Active", year: "2020", type: "ISS", desc: "Ferrying astronauts to the ISS." },
            { name: "Starlink", status: "Active", year: "2019", type: "Earth Orbit", desc: "Satellite internet constellation." },
            { name: "Starship", status: "Active", year: "2023", type: "Deep Space", desc: "Fully reusable super heavy-lift launch vehicle." },
            { name: "Polaris Dawn", status: "Upcoming", year: "2024", type: "Earth Orbit", desc: "Private crewed spaceflight." }
        ]
    }
};

const timelineEvents = [
    { year: "1957", title: "Sputnik 1", agency: "Roscosmos", desc: "First artificial Earth satellite.", type: "robotic", side: "left" },
    { year: "1961", title: "Vostok 1", agency: "Roscosmos", desc: "Yuri Gagarin becomes the first human in space.", type: "human", side: "right" },
    { year: "1969", title: "Apollo 11", agency: "NASA", desc: "First humans walk on the Moon.", type: "human", side: "left" },
    { year: "1977", title: "Voyager 1 & 2 Launch", agency: "NASA", desc: "Grand tour of the outer planets.", type: "robotic", side: "right" },
    { year: "1990", title: "Hubble Space Telescope", agency: "NASA/ESA", desc: "Launched into low Earth orbit.", type: "robotic", side: "left" },
    { year: "1998", title: "ISS First Module", agency: "International", desc: "Zarya module launched.", type: "human", side: "right" },
    { year: "2012", title: "Curiosity Rover", agency: "NASA", desc: "Lands on Mars in Gale Crater.", type: "robotic", side: "left" },
    { year: "2021", title: "James Webb Telescope", agency: "NASA/ESA/CSA", desc: "Most powerful space telescope launched.", type: "robotic", side: "right" },
    { year: "2026", title: "Artemis III", agency: "NASA", desc: "Planned return of humans to the lunar surface.", type: "human", side: "left", future: true },
    { year: "2030s", title: "Crewed Mars Mission", agency: "Various", desc: "Proposed missions to send humans to Mars.", type: "human", side: "right", future: true }
];

const facts = [
    "Space is completely silent. Sound waves need a medium to travel.",
    "One million Earths could fit inside the Sun.",
    "A day on Venus is longer than a year on Venus.",
    "There are more trees on Earth than stars in the Milky Way.",
    "Neutron stars can spin 600 times per second.",
    "The Apollo astronauts' footprints on the moon will probably stay there for at least 100 million years.",
    "If two pieces of the same type of metal touch in space, they will bond and be permanently stuck together."
];

// starfield.js content
class Starfield {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.numStars = 250;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        this.init();
        this.animate();
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    init() {
        this.stars = [];
        for (let i = 0; i < this.numStars; i++) {
            this.stars.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                radius: Math.random() * 1.5 + 0.5,
                alpha: Math.random() * 0.8 + 0.2,
                velocity: Math.random() * 0.05 + 0.01,
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                twinkleDir: Math.random() > 0.5 ? 1 : -1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        this.stars.forEach(star => {
            // Draw star
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
            this.ctx.fill();
            
            // Move star up (parallax scroll effect handled partially here, but mostly CSS/scroll)
            star.y -= star.velocity;
            
            // Twinkle
            star.alpha += star.twinkleSpeed * star.twinkleDir;
            if (star.alpha >= 1) {
                star.alpha = 1;
                star.twinkleDir = -1;
            } else if (star.alpha <= 0.2) {
                star.alpha = 0.2;
                star.twinkleDir = 1;
            }
            
            // Reset position if it goes off top
            if (star.y < 0) {
                star.y = this.height;
                star.x = Math.random() * this.width;
            }
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// ui.js content
function initUI() {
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

// main.js execution
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Canvas Starfield Background
    const starfield = new Starfield('starfield');
    
    // Initialize UI components, animations, and data rendering
    initUI();
});
