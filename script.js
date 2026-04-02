/* ZVsecurity — Interactive Script
   Designer: Arthur H. Loua
   ============================= */

'use strict';

// ---- Navbar scroll state ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ---- Mobile hamburger ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', open);
    });
    navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburger.setAttribute('aria-expanded', false);
        });
    });
}

// ---- Metric counter animation ----
function animateMetric(el) {
    const target   = parseFloat(el.dataset.target);
    const suffix   = el.dataset.suffix || '';
    const duration = 1600;
    const steps    = 60;
    const step     = duration / steps;
    let current    = 0;
    let count      = 0;

    const timer = setInterval(() => {
        count++;
        current = target * (count / steps);
        if (count >= steps) {
            current = target;
            clearInterval(timer);
        }
        // Format: keep one decimal if needed
        const display = Number.isInteger(target) ? Math.floor(current) : current.toFixed(1);
        el.textContent = display + suffix;
    }, step);
}

const metricObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            animateMetric(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.metric-value[data-target]').forEach(el => {
    metricObserver.observe(el);
});

// ---- Scroll reveal ----
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Stagger children inside grids
            entry.target.style.transitionDelay = `${i * 0.04}s`;
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.cap-card, .tier-card, .intel-card, .proto-step').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
});

// ---- Live threat feed cycling ----
const threatData = [
    { type: 'blocked', tag: 'BLOCK', text: 'SQL Injection — 185.176.x.x' },
    { type: 'warn',    tag: 'WARN',  text: 'Port Scan — 94.102.x.x' },
    { type: 'blocked', tag: 'BLOCK', text: 'Brute Force — 45.33.x.x' },
    { type: 'info',    tag: 'INFO',  text: 'New ML Model v3.14 deployed' },
    { type: 'blocked', tag: 'BLOCK', text: 'XSS Attempt — 203.0.x.x' },
    { type: 'warn',    tag: 'WARN',  text: 'Suspicious login — Nigeria' },
    { type: 'blocked', tag: 'BLOCK', text: 'RCE probe — 91.121.x.x' },
    { type: 'info',    tag: 'INFO',  text: 'Threat intel feed updated' },
    { type: 'blocked', tag: 'BLOCK', text: 'Path traversal — 162.x.x.x' },
    { type: 'warn',    tag: 'WARN',  text: 'Anomalous API usage detected' },
];

const feedContainer = document.getElementById('threat-feed');
if (feedContainer) {
    let feedIndex = threatData.length; // start after preloaded items

    setInterval(() => {
        const item = threatData[feedIndex % threatData.length];
        feedIndex++;

        const el = document.createElement('div');
        el.className = `feed-item ${item.type}`;
        el.innerHTML = `<span class="mono feed-tag">${item.tag}</span><span>${item.text}</span>`;

        feedContainer.insertBefore(el, feedContainer.firstChild);

        // Cap at 6 items
        while (feedContainer.children.length > 6) {
            feedContainer.removeChild(feedContainer.lastChild);
        }
    }, 2800);
}

// ---- Deploy form ----
const deployForm = document.getElementById('deploy-form');
const successMsg = document.getElementById('form-success');

if (deployForm) {
    deployForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = deployForm.querySelector('.btn-primary');
        const textSpan = btn.querySelector('.btn-text');
        const loadSpan = btn.querySelector('.btn-loading');

        textSpan.hidden = true;
        loadSpan.hidden = false;
        btn.disabled = true;

        // Simulate async deployment init
        setTimeout(() => {
            textSpan.hidden = false;
            loadSpan.hidden = true;
            btn.disabled = false;
            deployForm.reset();
            if (successMsg) {
                successMsg.hidden = false;
                setTimeout(() => { successMsg.hidden = true; }, 5000);
            }
        }, 1800);
    });
}

// ---- Smooth scroll for anchor buttons ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

console.log('[ZVsecurity] Systems operational. Version 2.0.0');
