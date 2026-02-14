/* ==========================================
   Dream Fit - Main Website JavaScript
   Handles interactions, scroll effects, and Supabase data
   ========================================== */

import { supabase } from './supabase-config.js';
import { refreshAnimations } from './animations.js';

// ===== Burger Menu Toggle =====
const burgerMenu = document.getElementById('burgerMenu');
const sideMenu = document.getElementById('sideMenu');
const menuOverlay = document.getElementById('menuOverlay');
const menuLinks = document.querySelectorAll('.menu-link');

burgerMenu.addEventListener('click', toggleMenu);
menuOverlay.addEventListener('click', closeMenu);

menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        closeMenu();
        setTimeout(() => {
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    });
});

function toggleMenu() {
    burgerMenu.classList.toggle('active');
    sideMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    document.body.style.overflow = sideMenu.classList.contains('active') ? 'hidden' : '';
}

function closeMenu() {
    burgerMenu.classList.remove('active');
    sideMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Header Scroll Effect =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== Smooth Scroll for All Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== Load Membership Plans from Supabase =====
async function loadPlans() {
    const plansGrid = document.getElementById('plansGrid');
    if (!supabase) return;

    try {
        const { data, error } = await supabase
            .from('plans')
            .select('*')
            .eq('isActive', true)
            .order('price', { ascending: true });

        if (error) throw error;

        if (!data || data.length === 0) {
            plansGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: var(--space-12);">
          <p style="color: var(--color-gray);">No membership plans available at the moment.</p>
        </div>
      `;
            return;
        }

        plansGrid.innerHTML = data.map(plan => createPlanCard(plan)).join('');

        // Refresh GSAP animations for new content
        setTimeout(() => refreshAnimations(), 100);

    } catch (error) {
        console.error('Error loading plans:', error);
        plansGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: var(--space-12);">
        <p style="color: var(--color-error);">Unable to load plans. Please try again later.</p>
      </div>
    `;
    }
}

function createPlanCard(plan) {
    const features = Array.isArray(plan.features) ? plan.features : [];
    const featuresHTML = features.map(feature => `<li>${feature}</li>`).join('');

    return `
    <div class="plan-card">
      <h3 class="plan-name">${plan.name}</h3>
      <div class="plan-price">₹${plan.price.toLocaleString()}</div>
      <div class="plan-duration">${plan.duration} Month${plan.duration > 1 ? 's' : ''}</div>
      <ul class="plan-features">
        ${featuresHTML}
      </ul>
      <button class="plan-button" onclick="window.location.href='#contact'">Get Started</button>
    </div>
  `;
}

// ===== Load Special Offers from Supabase =====
async function loadOffers() {
    const offersGrid = document.getElementById('offersGrid');
    if (!supabase) return;

    try {
        const { data, error } = await supabase
            .from('offers')
            .select('*')
            .eq('isActive', true)
            .gt('validUntil', new Date().toISOString());

        if (error) throw error;

        if (!data || data.length === 0) {
            offersGrid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: var(--space-12);">
            <p style="color: var(--color-gray);">No special offers available at the moment.</p>
          </div>
        `;
            return;
        }

        offersGrid.innerHTML = data.map(offer => createOfferCard(offer, new Date(offer.validUntil))).join('');

        // Refresh GSAP animations for new content
        setTimeout(() => refreshAnimations(), 100);

        // Set up real-time listener
        supabase
            .channel('public_offers')
            .on('postgres_changes', { event: '*', table: 'offers' }, () => {
                loadOffers();
            })
            .subscribe();

    } catch (error) {
        console.error('Error loading offers:', error);
        offersGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: var(--space-12);">
          <p style="color: var(--color-error);">Unable to load offers. Please try again later.</p>
        </div>
      `;
    }
}

function createOfferCard(offer, validUntil) {
    const daysLeft = Math.ceil((validUntil - new Date()) / (1000 * 60 * 60 * 24));

    return `
    <div class="offer-card">
      <div class="offer-badge">Limited Time</div>
      <h3 class="offer-title">${offer.title}</h3>
      <p class="offer-description">${offer.description}</p>
      <p class="offer-validity">Valid for ${daysLeft} more day${daysLeft !== 1 ? 's' : ''}</p>
    </div>
  `;
}

// ===== Initialize Data Loading =====
document.addEventListener('DOMContentLoaded', () => {
    if (supabase) {
        loadPlans();
        loadOffers();
    } else {
        console.warn('Supabase not configured. Using demo data.');
        loadDemoData();
    }
});

// ===== Demo Data (Fallback) =====
function loadDemoData() {
    const plansGrid = document.getElementById('plansGrid');
    const offersGrid = document.getElementById('offersGrid');

    const demoPlans = [
        { name: 'Basic', price: 1999, duration: 1, features: ['Access to gym equipment', 'Locker facility', 'Group classes'] },
        { name: 'Pro', price: 4999, duration: 3, features: ['All Basic features', 'Personal trainer', 'Nutrition guidance', 'Steam & sauna access'] },
        { name: 'Elite', price: 15999, duration: 12, features: ['All Pro features', 'Unlimited personal training', 'Custom diet plan', 'Guest passes'] }
    ];

    plansGrid.innerHTML = demoPlans.map(plan => createPlanCard(plan)).join('');

    const demoOffers = [
        { title: '🎉 New Member Special', description: 'Join now and get 20% off!', validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) },
        { title: '💪 Refer & Earn', description: 'Bring a friend and get 1 month extension free!', validUntil: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000) }
    ];

    offersGrid.innerHTML = demoOffers.map(offer => createOfferCard(offer, offer.validUntil)).join('');
    setTimeout(() => refreshAnimations(), 100);
}

// ===== Performance Monitoring =====
window.addEventListener('load', () => {
    const perfData = performance.getEntriesByType('navigation')[0];
    if (perfData) {
        console.log('Page Load Time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
    }
});

