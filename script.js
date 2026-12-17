/* ==========================================================================
   Karan Kumawat — Interactive Portfolio Controller
   ========================================================================== */

(() => {
    'use strict';

    // ----------------------------------------------------------------------
    // 1. Authoritative Resume Data Store (from karankumawat.pdf)
    // ----------------------------------------------------------------------
    const PROJECTS = {
        zeamedic: {
            id: 'zeamedic',
            title: 'ZeaMedic Diagnostics',
            subtitle: 'AI Leaf Disease Detection System',
            date: 'Jan 2026 – March 2026',
            github: 'https://github.com/Karankumawa/ZeaMedic-Diagnostics',
            stack: ['Python', 'TensorFlow/Keras', 'Generative AI', 'Computer Vision'],
            bullets: [
                'Developed a robust Computer Vision system utilizing Convolutional Neural Networks (CNNs) to accurately detect and classify leaf diseases in corn and maize plants.',
                'Integrated Generative AI models to automatically generate comprehensive, easy-to-read diagnostic reports and treatment recommendations based on image predictions.',
                'Managed end-to-end data preprocessing, model training, and evaluation pipelines to ensure high diagnostic accuracy.'
            ]
        },
        sports: {
            id: 'sports',
            title: 'AI-Powered Sports Analytics',
            subtitle: 'Computer Vision & Tactical Player Tracking',
            date: 'Aug 2025 – Dec 2025',
            github: 'https://github.com/Karankumawa/AI-Powered-Sports-Analytics',
            stack: ['Python', 'Computer Vision', 'Deep Learning'],
            bullets: [
                'Collaborated with a team to develop an advanced sports analytics tool utilizing Computer Vision for in-depth tactical analysis.',
                'Engineered visual tracking algorithms to assess player positioning and movement, contributing to technical outlines, video scripts, and presentation materials.'
            ]
        },
        mental: {
            id: 'mental',
            title: 'Mental Health Prediction',
            subtitle: 'AI-Driven Risk Assessment Web Application',
            date: 'June 2025 – July 2025',
            github: 'https://github.com/Karankumawa/mental-health-prediction',
            stack: ['Python', 'Streamlit', 'Scikit-learn', 'TensorFlow'],
            bullets: [
                'Built an AI-driven mental health risk assessment web application featuring an interactive user interface built with Streamlit.',
                'Implemented machine learning algorithms and deep learning models to predict risk based on survey and demographic input data.'
            ]
        }
    };

    const SKILL_MAP = {
        'Deep Learning': {
            summary: 'Core foundation across CNN leaf classification, visual tracking, and deep neural risk assessment.',
            links: [{ label: 'ZeaMedic Diagnostics', project: 'zeamedic' }, { label: 'Sports Analytics', project: 'sports' }, { label: 'Mental Health App', project: 'mental' }]
        },
        'Computer Vision (CNNs)': {
            summary: 'Applied in leaf disease image classification and player positioning & movement tracking.',
            links: [{ label: 'ZeaMedic Diagnostics', project: 'zeamedic' }, { label: 'Sports Analytics', project: 'sports' }]
        },
        'Generative AI & LLMs': {
            summary: 'Generates structured diagnostic reports & treatment guidance from vision predictions, plus LLM-powered sentiment analysis.',
            links: [{ label: 'ZeaMedic Diagnostics', project: 'zeamedic' }, { label: 'Profile Summary', section: '#about' }]
        },
        'Reinforcement Learning': {
            summary: 'Studied and practiced as part of B.Tech CSE (Specialization in AI & ML) curriculum and research.',
            links: [{ label: 'Education', section: '#experience' }]
        },
        'TensorFlow': {
            summary: 'Used for building and training CNN and Deep Learning architectures across agriculture and healthcare apps.',
            links: [{ label: 'ZeaMedic Diagnostics', project: 'zeamedic' }, { label: 'Mental Health App', project: 'mental' }]
        },
        'Keras': {
            summary: 'High-level neural network API powering CNN model construction and evaluation in ZeaMedic Diagnostics.',
            links: [{ label: 'ZeaMedic Diagnostics', project: 'zeamedic' }]
        },
        'Scikit-learn': {
            summary: 'Applied for classical ML modeling, preprocessing, and model evaluation in Mental Health Prediction and Xebia internship workflows.',
            links: [{ label: 'Mental Health App', project: 'mental' }, { label: 'Xebia Internship', section: '#experience' }]
        },
        'Pandas': {
            summary: 'Data cleaning, tabular preprocessing, and survey feature engineering across ML pipelines.',
            links: [{ label: 'Mental Health App', project: 'mental' }, { label: 'Xebia Internship', section: '#experience' }]
        },
        'NumPy': {
            summary: 'Tensor manipulation, array transformations, and numerical computing across CV and ML models.',
            links: [{ label: 'ZeaMedic Diagnostics', project: 'zeamedic' }, { label: 'Sports Analytics', project: 'sports' }]
        },
        'Python': {
            summary: 'Primary language across all AI/ML models, Computer Vision pipelines, Streamlit apps, and Xebia internship work.',
            links: [{ label: 'ZeaMedic Diagnostics', project: 'zeamedic' }, { label: 'Sports Analytics', project: 'sports' }, { label: 'Mental Health App', project: 'mental' }]
        },
        'C++': {
            summary: 'Core systems and algorithmic problem-solving language during B.Tech Computer Science studies.',
            links: [{ label: 'Education', section: '#experience' }]
        },
        'Flask': {
            summary: 'Lightweight Python web framework for serving ML inference APIs and diagnostic web interfaces.',
            links: [{ label: 'About & Delivery', section: '#about' }]
        },
        'Streamlit': {
            summary: 'Powers the interactive user interface for the Mental Health Prediction risk assessment web application.',
            links: [{ label: 'Mental Health App', project: 'mental' }]
        },
        'HTML/CSS': {
            summary: 'Frontend structure and responsive styling for web-accessible AI tools and this portfolio.',
            links: [{ label: 'About & Delivery', section: '#about' }]
        },
        'MongoDB': {
            summary: 'Document database experience for storing application data, predictions, and user workflows.',
            links: [{ label: 'About & Delivery', section: '#about' }]
        },
        'Git': {
            summary: 'Version control across collaborative AI/ML repositories and internship deliverables.',
            links: [{ label: 'Xebia Internship', section: '#experience' }]
        },
        'GitHub': {
            summary: 'Hosts open-source project repositories under github.com/Karankumawa.',
            links: [{ label: 'Visit GitHub', url: 'https://github.com/Karankumawa' }]
        },
        'Render': {
            summary: 'Cloud deployment platform for hosting Python and ML web applications.',
            links: [{ label: 'About & Delivery', section: '#about' }]
        },
        'MongoDB Atlas': {
            summary: 'Managed cloud database service paired with web-deployed intelligent applications.',
            links: [{ label: 'About & Delivery', section: '#about' }]
        },
        'Responsive Design': {
            summary: 'Adaptive layout engineering across desktop, tablet, and mobile viewports.',
            links: [{ label: 'About & Delivery', section: '#about' }]
        }
    };

    const LIFECYCLE_STEPS = [
        'Cleaned, transformed, and structured raw datasets to establish reliable training and validation pipelines across the ML lifecycle.',
        'Researched and implemented innovative AI-driven models targeting practical industry challenges with focus on robust performance and scalability.',
        'Evaluated model behavior rigorously and collaborated within a team to deliver project objectives with high code quality and documentation.'
    ];

    // ----------------------------------------------------------------------
    // 2. DOM Helpers & Toast
    // ----------------------------------------------------------------------
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    const toastEl = $('#toast');
    let toastTimer = null;

    function showToast(msg) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
    }

    async function copyToClipboard(text, label = 'Value') {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            showToast(`${label} copied: ${text}`);
        } catch {
            showToast(`Could not copy automatically. Value: ${text}`);
        }
    }

    // ----------------------------------------------------------------------
    // 3. Theme Toggle (Dark / Light)
    // ----------------------------------------------------------------------
    const rootEl = document.documentElement;
    const themeToggleBtn = $('#themeToggle');

    function setTheme(theme) {
        rootEl.setAttribute('data-theme', theme);
        try {
            localStorage.setItem('kk-portfolio-theme', theme);
        } catch {
            // ignore storage restriction
        }
    }

    (function initTheme() {
        try {
            const saved = localStorage.getItem('kk-portfolio-theme');
            if (saved === 'light' || saved === 'dark') {
                setTheme(saved);
            }
        } catch {
            // default dark
        }
    })();

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            setTheme(next);
            showToast(`Switched to ${next === 'dark' ? 'Midnight Sapphire' : 'Studio Azure'} theme`);
        });
    }

    // ----------------------------------------------------------------------
    // 4. Mobile Drawer & Smooth Nav + Scroll Progress + Active Link
    // ----------------------------------------------------------------------
    const mobileMenuBtn = $('#mobileMenuBtn');
    const mobileDrawer = $('#mobileDrawer');

    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.toggle('open');
            mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
            mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
        });

        $$('.mobile-link', mobileDrawer).forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileDrawer.setAttribute('aria-hidden', 'true');
            });
        });
    }

    // Smooth scroll only for interactive in-page anchor clicks (instant on initial URL hash)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $$('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                history.replaceState(null, '', href);
            }
        });
    });

    const scrollProgressEl = $('#scrollProgress');
    const navLinks = $$('.nav-link');
    const sections = ['about', 'projects', 'experience', 'skills', 'contact']
        .map(id => document.getElementById(id))
        .filter(Boolean);

    function updateScrollUI() {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        if (scrollProgressEl) {
            scrollProgressEl.style.width = `${pct}%`;
        }

        let currentId = '';
        const offset = window.scrollY + 140;
        for (const sec of sections) {
            if (offset >= sec.offsetTop) {
                currentId = sec.id;
            }
        }
        navLinks.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
        });
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    // Progressive WAAPI scroll-reveal (never hides content at opacity: 0)
    const revealEls = $$('.reveal');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reducedMotion && !location.hash && 'IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const rect = entry.target.getBoundingClientRect();
                    if (rect.top > 120) {
                        entry.target.animate(
                            [
                                { opacity: 0.35, transform: 'translateY(14px)' },
                                { opacity: 1, transform: 'translateY(0)' }
                            ],
                            { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                        );
                    }
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.06 });

        revealEls.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.95) {
                io.observe(el);
            }
        });
    }

    // ----------------------------------------------------------------------
    // 5. Role Typewriter (Zero external CDN dependency)
    // ----------------------------------------------------------------------
    const roleRotatorEl = $('#roleRotator');
    const ROLES = [
        'Intelligent AI Systems',
        'Computer Vision Pipelines',
        'Generative AI & LLM Apps',
        'End-to-End ML Solutions'
    ];

    if (roleRotatorEl) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reduced) {
            let roleIdx = 0;
            let charIdx = ROLES[0].length;
            let deleting = true;

            const tickRole = () => {
                const current = ROLES[roleIdx];
                if (deleting) {
                    charIdx--;
                    roleRotatorEl.textContent = current.slice(0, Math.max(0, charIdx));
                    if (charIdx <= 0) {
                        deleting = false;
                        roleIdx = (roleIdx + 1) % ROLES.length;
                        setTimeout(tickRole, 320);
                        return;
                    }
                    setTimeout(tickRole, 34);
                } else {
                    charIdx++;
                    roleRotatorEl.textContent = current.slice(0, charIdx);
                    if (charIdx >= current.length) {
                        deleting = true;
                        setTimeout(tickRole, 2000);
                        return;
                    }
                    setTimeout(tickRole, 58);
                }
            };
            setTimeout(tickRole, 2200);
        }
    }

    // ----------------------------------------------------------------------
    // 6. Interactive Neural Canvas Background
    // ----------------------------------------------------------------------
    const canvas = $('#neuralCanvas');
    if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const ctx = canvas.getContext('2d');
        const hero = $('#home');
        let width = 0;
        let height = 0;
        let nodes = [];
        const mouse = { x: -9999, y: -9999 };
        let animId = null;

        function initNodes() {
            width = canvas.width = hero.clientWidth;
            height = canvas.height = hero.clientHeight;
            const count = Math.min(54, Math.max(24, Math.floor((width * height) / 22000)));
            nodes = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                r: 1.4 + Math.random() * 1.6
            }));
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);
            const isLight = rootEl.getAttribute('data-theme') === 'light';
            const nodeColors = isLight
                ? ['rgba(37, 99, 235, 0.45)', 'rgba(99, 102, 241, 0.45)']
                : ['rgba(56, 189, 248, 0.5)', 'rgba(129, 140, 248, 0.5)'];
            const lineBase = isLight ? '37, 99, 235' : '56, 189, 248';
            const cursorLine = isLight ? '99, 102, 241' : '129, 140, 248';

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx;
                n.y += n.vy;
                if (n.x < 0 || n.x > width) n.vx *= -1;
                if (n.y < 0 || n.y > height) n.vy *= -1;

                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fillStyle = nodeColors[i % 2];
                ctx.fill();

                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const dx = n.x - m.x;
                    const dy = n.y - m.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 130) * 0.22})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }

                const mdx = n.x - mouse.x;
                const mdy = n.y - mouse.y;
                const mdist = Math.hypot(mdx, mdy);
                if (mdist < 165) {
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(${cursorLine}, ${(1 - mdist / 165) * 0.42})`;
                    ctx.lineWidth = 1.3;
                    ctx.stroke();
                }
            }
            animId = requestAnimationFrame(draw);
        }

        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });

        hero.addEventListener('mouseleave', () => {
            mouse.x = -9999;
            mouse.y = -9999;
        });

        window.addEventListener('resize', initNodes);
        initNodes();
        draw();

        document.addEventListener('visibilitychange', () => {
            if (document.hidden && animId) {
                cancelAnimationFrame(animId);
                animId = null;
            } else if (!document.hidden && !animId) {
                draw();
            }
        });
    }

    // ----------------------------------------------------------------------
    // 7. Hero Engineer Model Card Tabs
    // ----------------------------------------------------------------------
    const mcTabs = $$('.mc-tab');
    const mcPanels = $$('.mc-panel');

    mcTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.mcTab;
            mcTabs.forEach(t => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });
            mcPanels.forEach(p => {
                p.classList.toggle('active', p.dataset.mcPanel === target);
            });
        });
    });

    // ----------------------------------------------------------------------
    // 8. Copy Buttons
    // ----------------------------------------------------------------------
    $$('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            copyToClipboard(btn.dataset.copy, btn.dataset.label || 'Copied');
        });
    });

    // ----------------------------------------------------------------------
    // 9. Project Filtering
    // ----------------------------------------------------------------------
    const projectFilterBtns = $$('[data-project-filter]');
    const projectCards = $$('.project-card');

    projectFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.projectFilter;
            projectFilterBtns.forEach(b => b.classList.toggle('active', b === btn));
            projectCards.forEach(card => {
                const cats = (card.dataset.categories || '').split(' ');
                const show = cat === 'all' || cats.includes(cat);
                card.classList.toggle('hidden-card', !show);
            });
        });
    });

    // ----------------------------------------------------------------------
    // 10. Timeline Filter & Xebia Lifecycle Stepper
    // ----------------------------------------------------------------------
    const timelineFilterBtns = $$('[data-timeline-filter]');
    const timelineCards = $$('.timeline-card');

    timelineFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const kind = btn.dataset.timelineFilter;
            timelineFilterBtns.forEach(b => b.classList.toggle('active', b === btn));
            timelineCards.forEach(card => {
                const show = kind === 'all' || card.dataset.timelineType === kind;
                card.classList.toggle('hidden-card', !show);
            });
        });
    });

    const lcSteps = $$('.lc-step');
    const lcDetail = $('#lcDetail');
    lcSteps.forEach(step => {
        step.addEventListener('click', () => {
            const idx = Number(step.dataset.lc);
            lcSteps.forEach(s => s.classList.toggle('active', s === step));
            if (lcDetail && LIFECYCLE_STEPS[idx]) {
                lcDetail.textContent = LIFECYCLE_STEPS[idx];
            }
        });
    });

    // ----------------------------------------------------------------------
    // 11. Interactive Skills Filter, Search & Cross-Linker
    // ----------------------------------------------------------------------
    const skillCatBtns = $$('[data-skill-cat]');
    const skillGroups = $$('.skill-group');
    const skillChips = $$('.skill-chip');
    const skillSearch = $('#skillSearch');
    const inspectorText = $('#skillInspectorText');
    const inspectorLinks = $('#skillInspectorLinks');

    let activeSkillCat = 'all';

    function applySkillFilters() {
        const query = (skillSearch ? skillSearch.value : '').trim().toLowerCase();

        skillGroups.forEach(group => {
            const matchesCat = activeSkillCat === 'all' || group.dataset.cat === activeSkillCat;
            const chips = $$('.skill-chip', group);
            let groupHasMatch = false;

            chips.forEach(chip => {
                const name = chip.dataset.skill.toLowerCase();
                const matchesSearch = !query || name.includes(query);
                chip.classList.toggle('dimmed', !matchesSearch);
                if (matchesSearch) groupHasMatch = true;
            });

            group.classList.toggle('hidden-card', !matchesCat || (query && !groupHasMatch));
        });
    }

    skillCatBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            activeSkillCat = btn.dataset.skillCat;
            skillCatBtns.forEach(b => b.classList.toggle('active', b === btn));
            applySkillFilters();
        });
    });

    if (skillSearch) {
        skillSearch.addEventListener('input', applySkillFilters);
    }

    skillChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const skill = chip.dataset.skill;
            skillChips.forEach(c => c.classList.toggle('selected', c === chip));
            const info = SKILL_MAP[skill];
            if (!info || !inspectorText || !inspectorLinks) return;

            inspectorText.innerHTML = `<strong>${skill}:</strong> ${info.summary}`;
            inspectorLinks.innerHTML = '';

            info.links.forEach(item => {
                if (item.project) {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'btn btn-sm btn-secondary';
                    b.textContent = `Inspect ${item.label}`;
                    b.addEventListener('click', () => openProjectModal(item.project));
                    inspectorLinks.appendChild(b);
                } else if (item.section) {
                    const a = document.createElement('a');
                    a.href = item.section;
                    a.className = 'btn btn-sm btn-secondary';
                    a.textContent = `Go to ${item.label}`;
                    inspectorLinks.appendChild(a);
                } else if (item.url) {
                    const a = document.createElement('a');
                    a.href = item.url;
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                    a.className = 'btn btn-sm btn-secondary';
                    a.textContent = `${item.label} ↗`;
                    inspectorLinks.appendChild(a);
                }
            });
        });
    });

    // ----------------------------------------------------------------------
    // 12. Project Interactive Case Study & Architecture Simulator Modal
    // ----------------------------------------------------------------------
    const projectModal = $('#projectModal');
    const modalTitle = $('#modalTitle');
    const modalDate = $('#modalDate');
    const projectModalBody = $('#projectModalBody');
    const closeProjectModalBtn = $('#closeProjectModal');

    function buildZeaMedicDemo() {
        return `
            <div class="demo-box">
                <div class="demo-header">
                    <div>
                        <h4>Interactive Workflow Demo: CNN + GenAI Pipeline</h4>
                        <p class="text-muted" style="font-size:0.82rem;color:var(--text-secondary);">Select a sample maize leaf condition to preview the diagnostic pipeline stages.</p>
                    </div>
                    <span class="demo-badge">FRONTEND SIMULATION</span>
                </div>
                <div class="demo-controls" id="zeaControls">
                    <button type="button" class="demo-btn active" data-leaf="healthy">Healthy Maize Leaf</button>
                    <button type="button" class="demo-btn" data-leaf="blight">Northern Leaf Blight</button>
                    <button type="button" class="demo-btn" data-leaf="rust">Common Rust</button>
                </div>
                <div class="demo-output-grid" id="zeaOutput"></div>
            </div>
        `;
    }

    const ZEA_STATES = {
        healthy: {
            stage: 'CNN Classification: Healthy Maize Foliage',
            visual: 'No lesion bounding clusters detected across leaf venation.',
            reportTitle: 'GenAI Diagnostic Report',
            items: [
                'Status: Healthy foliar tissue observed.',
                'Action: Continue standard irrigation and periodic field inspection.',
                'Prevention: Maintain balanced nitrogen and crop rotation schedule.'
            ]
        },
        blight: {
            stage: 'CNN Classification: Northern Corn Leaf Blight',
            visual: 'Elongated grayish-green cigar-shaped lesion pattern flagged by CNN feature map.',
            reportTitle: 'GenAI Treatment Plan Output',
            items: [
                'Condition: Fungal foliar blight indicators detected on lower/mid leaves.',
                'Action: Isolate severely affected foliage and evaluate targeted fungicide schedule.',
                'Prevention: Rotate with non-host crops and select blight-tolerant maize hybrids.'
            ]
        },
        rust: {
            stage: 'CNN Classification: Common Rust',
            visual: 'Scattered cinnamon-brown pustule regions highlighted along upper leaf surface.',
            reportTitle: 'GenAI Treatment Plan Output',
            items: [
                'Condition: Early-stage Puccinia sorghi pustule characteristics identified.',
                'Action: Monitor humidity levels and apply recommended foliar management early.',
                'Prevention: Avoid late planting windows and inspect neighboring rows.'
            ]
        }
    };

    function renderZeaState(key) {
        const out = $('#zeaOutput');
        if (!out) return;
        const d = ZEA_STATES[key];
        out.innerHTML = `
            <div class="demo-panel">
                <h4>1. Computer Vision Stage</h4>
                <p><strong>${d.stage}</strong></p>
                <p style="margin-top:8px;">${d.visual}</p>
            </div>
            <div class="demo-panel">
                <h4>2. ${d.reportTitle}</h4>
                <ul>${d.items.map(i => `<li>${i}</li>`).join('')}</ul>
            </div>
        `;
    }

    function buildSportsDemo() {
        return `
            <div class="demo-box">
                <div class="demo-header">
                    <div>
                        <h4>Interactive Workflow Demo: Tactical Pitch Tracker</h4>
                        <p style="font-size:0.82rem;color:var(--text-secondary);">Toggle Computer Vision overlay layers and tactical phases.</p>
                    </div>
                    <span class="demo-badge">FRONTEND SIMULATION</span>
                </div>
                <div class="demo-controls">
                    <button type="button" class="demo-btn active" data-phase="press">High Press Phase</button>
                    <button type="button" class="demo-btn" data-phase="transition">Counter Transition</button>
                    <button type="button" class="demo-btn active" id="toggleVectors">Vectors: ON</button>
                    <button type="button" class="demo-btn active" id="toggleZones">Zones: ON</button>
                </div>
                <div class="demo-output-grid">
                    <div class="demo-panel">
                        <svg id="tacticalSvg" viewBox="0 0 320 170" style="width:100%;height:auto;display:block;" aria-label="Tactical pitch visualization"></svg>
                    </div>
                    <div class="demo-panel" id="sportsReadout"></div>
                </div>
            </div>
        `;
    }

    function initSportsInteractive() {
        let phase = 'press';
        let showVectors = true;
        let showZones = true;

        const svg = $('#tacticalSvg');
        const readout = $('#sportsReadout');
        const phaseBtns = $$('[data-phase]', projectModalBody);
        const vecBtn = $('#toggleVectors');
        const zoneBtn = $('#toggleZones');

        const PHASES = {
            press: {
                title: 'High Press Positioning',
                desc: 'Visual tracking monitors forward pressing triggers and compact midfield spacing.',
                teamA: [[80, 50], [115, 85], [85, 120], [140, 65]],
                teamB: [[195, 55], [220, 85], [200, 118], [260, 85]],
                vectors: [[80, 50, 130, 52], [115, 85, 165, 84], [85, 120, 135, 112]]
            },
            transition: {
                title: 'Counter-Attack Transition',
                desc: 'Movement vectors highlight sprint corridors and defensive recovery lines.',
                teamA: [[125, 45], [175, 78], [150, 128], [215, 62]],
                teamB: [[160, 58], [190, 95], [235, 116], [275, 86]],
                vectors: [[175, 78, 240, 62], [215, 62, 272, 70], [150, 128, 210, 118]]
            }
        };

        function render() {
            const p = PHASES[phase];
            if (!svg || !readout) return;
            const zonesMarkup = showZones
                ? `<rect x="20" y="16" width="90" height="138" fill="rgba(34,211,238,0.06)"/>
                   <rect x="110" y="16" width="100" height="138" fill="rgba(16,185,129,0.06)"/>
                   <rect x="210" y="16" width="90" height="138" fill="rgba(245,158,11,0.06)"/>`
                : '';
            const vecMarkup = showVectors
                ? p.vectors.map(([x1, y1, x2, y2]) =>
                    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#22d3ee" stroke-width="1.8" stroke-dasharray="4 3"/>`
                ).join('')
                : '';
            const playersA = p.teamA.map(([x, y]) =>
                `<rect x="${x - 8}" y="${y - 10}" width="16" height="20" rx="3" fill="none" stroke="#22d3ee" stroke-width="1.4"/>
                 <circle cx="${x}" cy="${y}" r="4" fill="#22d3ee"/>`
            ).join('');
            const playersB = p.teamB.map(([x, y]) =>
                `<rect x="${x - 8}" y="${y - 10}" width="16" height="20" rx="3" fill="none" stroke="#f59e0b" stroke-width="1.4"/>
                 <circle cx="${x}" cy="${y}" r="4" fill="#f59e0b"/>`
            ).join('');

            svg.innerHTML = `
                <rect x="10" y="10" width="300" height="150" rx="8" fill="rgba(9,9,11,0.65)" stroke="rgba(255,255,255,0.14)"/>
                ${zonesMarkup}
                <rect x="20" y="16" width="280" height="138" fill="none" stroke="rgba(16,185,129,0.4)" stroke-width="1.2"/>
                <line x1="160" y1="16" x2="160" y2="154" stroke="rgba(16,185,129,0.4)" stroke-width="1.2"/>
                <circle cx="160" cy="85" r="22" fill="none" stroke="rgba(16,185,129,0.4)" stroke-width="1.2"/>
                ${vecMarkup}
                ${playersA}
                ${playersB}
            `;

            readout.innerHTML = `
                <h4>${p.title}</h4>
                <p>${p.desc}</p>
                <ul>
                    <li>Tracking boxes: 8 active players localized</li>
                    <li>Movement vectors: ${showVectors ? 'Enabled' : 'Hidden'}</li>
                    <li>Tactical pitch thirds: ${showZones ? 'Enabled' : 'Hidden'}</li>
                </ul>
            `;
        }

        phaseBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                phase = btn.dataset.phase;
                phaseBtns.forEach(b => b.classList.toggle('active', b === btn));
                render();
            });
        });

        if (vecBtn) {
            vecBtn.addEventListener('click', () => {
                showVectors = !showVectors;
                vecBtn.classList.toggle('active', showVectors);
                vecBtn.textContent = `Vectors: ${showVectors ? 'ON' : 'OFF'}`;
                render();
            });
        }

        if (zoneBtn) {
            zoneBtn.addEventListener('click', () => {
                showZones = !showZones;
                zoneBtn.classList.toggle('active', showZones);
                zoneBtn.textContent = `Zones: ${showZones ? 'ON' : 'OFF'}`;
                render();
            });
        }

        render();
    }

    function buildMentalDemo() {
        return `
            <div class="demo-box">
                <div class="demo-header">
                    <div>
                        <h4>Interactive Workflow Demo: Streamlit Survey Risk Pipeline</h4>
                        <p style="font-size:0.82rem;color:var(--text-secondary);">Adjust illustrative survey inputs to preview how features flow through the ML/DL pipeline.</p>
                    </div>
                    <span class="demo-badge">FRONTEND SIMULATION</span>
                </div>
                <div class="demo-output-grid">
                    <div class="demo-panel slider-group">
                        <div class="slider-item">
                            <label for="slSleep"><span>Sleep Consistency</span><span id="valSleep">7 hrs</span></label>
                            <input type="range" id="slSleep" min="3" max="9" value="7">
                        </div>
                        <div class="slider-item">
                            <label for="slStress"><span>Work / Academic Stress</span><span id="valStress">4 / 10</span></label>
                            <input type="range" id="slStress" min="1" max="10" value="4">
                        </div>
                        <div class="slider-item">
                            <label for="slSupport"><span>Social &amp; Peer Support</span><span id="valSupport">7 / 10</span></label>
                            <input type="range" id="slSupport" min="1" max="10" value="7">
                        </div>
                    </div>
                    <div class="demo-panel" id="mentalReadout"></div>
                </div>
            </div>
        `;
    }

    function initMentalInteractive() {
        const slSleep = $('#slSleep');
        const slStress = $('#slStress');
        const slSupport = $('#slSupport');
        const valSleep = $('#valSleep');
        const valStress = $('#valStress');
        const valSupport = $('#valSupport');
        const readout = $('#mentalReadout');

        function update() {
            if (!slSleep || !slStress || !slSupport || !readout) return;
            const sleep = Number(slSleep.value);
            const stress = Number(slStress.value);
            const support = Number(slSupport.value);

            valSleep.textContent = `${sleep} hrs`;
            valStress.textContent = `${stress} / 10`;
            valSupport.textContent = `${support} / 10`;

            // Illustrative frontend scoring to demonstrate pipeline stages (not clinical diagnosis)
            const burden = stress * 10 + (9 - sleep) * 7 + (10 - support) * 5;
            let tier = 'Low Stress Indicators';
            let cls = 'risk-low';
            let rec = 'Pipeline shows balanced survey inputs; maintain healthy sleep and routine.';

            if (burden > 105) {
                tier = 'Elevated Attention Tier';
                cls = 'risk-high';
                rec = 'Multiple elevated strain indicators in survey vector; recommend supportive outreach.';
            } else if (burden > 65) {
                tier = 'Moderate Watch Tier';
                cls = 'risk-mod';
                rec = 'Moderate workload & sleep variability detected; monitor recovery habits.';
            }

            readout.innerHTML = `
                <span class="risk-pill ${cls}">${tier}</span>
                <h4>Pipeline Stage Trace</h4>
                <ul>
                    <li>1. Streamlit form captures demographic &amp; survey vector</li>
                    <li>2. Feature scaling &amp; encoding via Scikit-learn</li>
                    <li>3. Classification output via Scikit-learn / TensorFlow</li>
                </ul>
                <p style="margin-top:8px;">${rec}</p>
            `;
        }

        [slSleep, slStress, slSupport].forEach(el => {
            if (el) el.addEventListener('input', update);
        });
        update();
    }

    function openProjectModal(projectId) {
        const proj = PROJECTS[projectId];
        if (!proj || !projectModal) return;

        modalDate.textContent = proj.date;
        modalTitle.textContent = `${proj.title} — ${proj.subtitle}`;

        let demoHTML = '';
        if (projectId === 'zeamedic') demoHTML = buildZeaMedicDemo();
        if (projectId === 'sports') demoHTML = buildSportsDemo();
        if (projectId === 'mental') demoHTML = buildMentalDemo();

        projectModalBody.innerHTML = `
            <div class="tech-pills" style="margin-bottom:16px;">
                ${proj.stack.map(t => `<span class="tech-pill">${t}</span>`).join('')}
            </div>
            <h4 style="margin-bottom:10px;">Verified Resume Highlights</h4>
            <ul class="project-bullets" style="margin-bottom:18px;">
                ${proj.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
                    View Repository on GitHub ↗
                </a>
                <button type="button" class="btn btn-sm btn-secondary" id="copyRepoBtn">Copy GitHub URL</button>
            </div>
            ${demoHTML}
        `;

        const copyRepoBtn = $('#copyRepoBtn');
        if (copyRepoBtn) {
            copyRepoBtn.addEventListener('click', () => copyToClipboard(proj.github, 'GitHub URL'));
        }

        if (projectId === 'zeamedic') {
            renderZeaState('healthy');
            const btns = $$('[data-leaf]', projectModalBody);
            btns.forEach(btn => {
                btn.addEventListener('click', () => {
                    btns.forEach(b => b.classList.toggle('active', b === btn));
                    renderZeaState(btn.dataset.leaf);
                });
            });
        } else if (projectId === 'sports') {
            initSportsInteractive();
        } else if (projectId === 'mental') {
            initMentalInteractive();
        }

        projectModal.classList.add('open');
        projectModal.setAttribute('aria-hidden', 'false');
    }

    function closeModal(modalEl) {
        if (!modalEl) return;
        modalEl.classList.remove('open');
        modalEl.setAttribute('aria-hidden', 'true');
    }

    $$('.open-project-modal').forEach(btn => {
        btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
    });

    if (closeProjectModalBtn) {
        closeProjectModalBtn.addEventListener('click', () => closeModal(projectModal));
    }

    // ----------------------------------------------------------------------
    // 13. Resume PDF Modal
    // ----------------------------------------------------------------------
    const resumeModal = $('#resumeModal');
    const openResumeBtn = $('#openResumeModal');
    const mobileViewResumeBtn = $('#mobileViewResume');
    const closeResumeBtn = $('#closeResumeModal');

    function openResumeModal() {
        if (!resumeModal) return;
        resumeModal.classList.add('open');
        resumeModal.setAttribute('aria-hidden', 'false');
    }

    if (openResumeBtn) openResumeBtn.addEventListener('click', openResumeModal);
    if (mobileViewResumeBtn) {
        mobileViewResumeBtn.addEventListener('click', () => {
            if (mobileDrawer) mobileDrawer.classList.remove('open');
            openResumeModal();
        });
    }
    if (closeResumeBtn) closeResumeBtn.addEventListener('click', () => closeModal(resumeModal));

    // Backdrop click close for all modals
    [projectModal, resumeModal].forEach(m => {
        if (!m) return;
        m.addEventListener('click', (e) => {
            if (e.target === m) closeModal(m);
        });
    });

    // ----------------------------------------------------------------------
    // 14. Command Palette (Ctrl+K / Cmd+K)
    // ----------------------------------------------------------------------
    const cmdModal = $('#cmdModal');
    const cmdInput = $('#cmdInput');
    const cmdList = $('#cmdList');
    const openCmdBtn = $('#openCmdPalette');
    const cardCmdBtn = $('#cardCmdBtn');

    const COMMANDS = [
        { title: 'Go to About & Summary', cat: 'Section', run: () => location.assign('#about') },
        { title: 'Go to Key AI Projects', cat: 'Section', run: () => location.assign('#projects') },
        { title: 'Go to Experience & Education', cat: 'Section', run: () => location.assign('#experience') },
        { title: 'Go to Technical Skills', cat: 'Section', run: () => location.assign('#skills') },
        { title: 'Go to Contact', cat: 'Section', run: () => location.assign('#contact') },
        { title: 'Launch ZeaMedic Diagnostics Demo', cat: 'Interactive Demo', run: () => openProjectModal('zeamedic') },
        { title: 'Launch AI-Powered Sports Analytics Demo', cat: 'Interactive Demo', run: () => openProjectModal('sports') },
        { title: 'Launch Mental Health Prediction Demo', cat: 'Interactive Demo', run: () => openProjectModal('mental') },
        { title: 'Preview Resume PDF (karankumawat.pdf)', cat: 'Resume', run: () => openResumeModal() },
        { title: 'Copy Email (karankumawat640@gmail.com)', cat: 'Contact', run: () => copyToClipboard('karankumawat640@gmail.com', 'Email address') },
        { title: 'Copy Phone (+91 6376893780)', cat: 'Contact', run: () => copyToClipboard('+91 6376893780', 'Phone number') },
        { title: 'Open GitHub Profile (Karankumawa)', cat: 'External', run: () => window.open('https://github.com/Karankumawa', '_blank', 'noopener,noreferrer') },
        { title: 'Open LinkedIn Profile', cat: 'External', run: () => window.open('https://www.linkedin.com/in/karan-kumawat-066b9324b', '_blank', 'noopener,noreferrer') },
        { title: 'Toggle Dark / Light Theme', cat: 'Preference', run: () => themeToggleBtn && themeToggleBtn.click() }
    ];

    let filteredCommands = COMMANDS.slice();
    let selectedCmdIdx = 0;

    function renderCommands() {
        if (!cmdList) return;
        cmdList.innerHTML = '';
        if (filteredCommands.length === 0) {
            const empty = document.createElement('li');
            empty.className = 'cmd-item';
            empty.textContent = 'No matching commands found.';
            cmdList.appendChild(empty);
            return;
        }
        filteredCommands.forEach((cmd, idx) => {
            const li = document.createElement('li');
            li.className = `cmd-item${idx === selectedCmdIdx ? ' selected' : ''}`;
            li.setAttribute('role', 'option');
            li.innerHTML = `<span>${cmd.title}</span><span class="cmd-item-cat">${cmd.cat}</span>`;
            li.addEventListener('click', () => {
                closeModal(cmdModal);
                cmd.run();
            });
            cmdList.appendChild(li);
        });
    }

    function openCmdPalette() {
        if (!cmdModal) return;
        cmdModal.classList.add('open');
        cmdModal.setAttribute('aria-hidden', 'false');
        if (cmdInput) {
            cmdInput.value = '';
            filteredCommands = COMMANDS.slice();
            selectedCmdIdx = 0;
            renderCommands();
            setTimeout(() => cmdInput.focus(), 20);
        }
    }

    if (openCmdBtn) openCmdBtn.addEventListener('click', openCmdPalette);
    if (cardCmdBtn) cardCmdBtn.addEventListener('click', openCmdPalette);

    if (cmdModal) {
        cmdModal.addEventListener('click', (e) => {
            if (e.target === cmdModal) closeModal(cmdModal);
        });
    }

    if (cmdInput) {
        cmdInput.addEventListener('input', () => {
            const q = cmdInput.value.trim().toLowerCase();
            filteredCommands = COMMANDS.filter(c =>
                c.title.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q)
            );
            selectedCmdIdx = 0;
            renderCommands();
        });

        cmdInput.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                selectedCmdIdx = (selectedCmdIdx + 1) % Math.max(1, filteredCommands.length);
                renderCommands();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                selectedCmdIdx = (selectedCmdIdx - 1 + Math.max(1, filteredCommands.length)) % Math.max(1, filteredCommands.length);
                renderCommands();
            } else if (e.key === 'Enter' && filteredCommands[selectedCmdIdx]) {
                e.preventDefault();
                const chosen = filteredCommands[selectedCmdIdx];
                closeModal(cmdModal);
                chosen.run();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdModal && cmdModal.classList.contains('open')) {
                closeModal(cmdModal);
            } else {
                openCmdPalette();
            }
        } else if (e.key === 'Escape') {
            closeModal(cmdModal);
            closeModal(projectModal);
            closeModal(resumeModal);
        }
    });

    // ----------------------------------------------------------------------
    // 15. Interactive Contact Form
    // ----------------------------------------------------------------------
    const contactForm = $('#contactForm');
    const messageBody = $('#messageBody');
    const messageSubject = $('#messageSubject');
    const charCount = $('#charCount');
    const copyDraftBtn = $('#copyDraftBtn');

    if (messageBody && charCount) {
        messageBody.addEventListener('input', () => {
            charCount.textContent = `${messageBody.value.length} chars`;
        });
    }

    $$('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (messageSubject) {
                messageSubject.value = btn.dataset.subject;
                messageSubject.focus();
            }
        });
    });

    function buildFormattedDraft() {
        const name = ($('#senderName')?.value || '').trim();
        const email = ($('#senderEmail')?.value || '').trim();
        const subject = (messageSubject?.value || '').trim();
        const body = (messageBody?.value || '').trim();
        return {
            subject: subject || 'Portfolio Inquiry',
            text: `Hi Karan,\n\n${body}\n\nBest regards,\n${name}${email ? ` (${email})` : ''}`
        };
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const draft = buildFormattedDraft();
            const mailtoUrl = `mailto:karankumawat640@gmail.com?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.text)}`;
            window.location.href = mailtoUrl;
            showToast('Opening your email client with pre-filled message...');
        });
    }

    if (copyDraftBtn) {
        copyDraftBtn.addEventListener('click', () => {
            const draft = buildFormattedDraft();
            if (!$('#messageBody')?.value.trim()) {
                showToast('Write a message first before copying.');
                return;
            }
            copyToClipboard(`Subject: ${draft.subject}\n\n${draft.text}`, 'Draft message');
        });
    }
})();
