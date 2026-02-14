/* ==========================================
   Dream Fit - Authentication Module
   Handles admin login/logout and session management
   ========================================== */

import { supabase } from './supabase-config.js';

// Check if user is authenticated
export async function checkAuth(redirectIfNot = true) {
  if (!supabase) {
    console.warn('Supabase not configured - running in demo mode');
    return null;
  }

  const { data: { session }, error } = await supabase.auth.getSession();

  if (session) {
    return session.user;
  } else {
    if (redirectIfNot) {
      showLoginModal();
    }
    throw new Error('Not authenticated');
  }
}

// Admin login function
export async function adminLogin(email, password) {
  if (!supabase) {
    throw new Error('Supabase not configured');
  }

  const { data: { user }, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return user;
}

// Admin logout function
export async function adminLogout() {
  if (!supabase) {
    return;
  }

  try {
    await supabase.auth.signOut();
    window.location.href = 'index.html'; // Flat structure
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
}

// Show login modal (for admin access)
function showLoginModal() {
  // Create modal overlay
  const overlay = document.createElement('div');
  overlay.id = 'loginModalOverlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
  `;

  // Create login form
  const modal = document.createElement('div');
  modal.style.cssText = `
    background: var(--glass-bg);
    backdrop-filter: var(--glass-blur);
    border: 2px solid var(--glass-border);
    border-radius: var(--radius-2xl);
    padding: var(--space-10);
    max-width: 400px;
    width: 90%;
    box-shadow: var(--shadow-2xl);
  `;

  modal.innerHTML = `
    <h2 style="color: var(--color-primary); margin-bottom: var(--space-6); text-align: center; font-size: var(--font-size-3xl);">
      🔐 Admin Login
    </h2>
    <form id="loginForm">
      <div style="margin-bottom: var(--space-6);">
        <label style="display: block; margin-bottom: var(--space-2); color: var(--color-white);">Email</label>
        <input 
          type="email" 
          id="loginEmail" 
          required
          style="width: 100%; padding: var(--space-4); background: var(--color-black-lighter); border: 1px solid var(--glass-border); border-radius: var(--radius-lg); color: var(--color-white); font-size: var(--font-size-base);"
          placeholder="admin@dreamfit.com"
        />
      </div>
      <div style="margin-bottom: var(--space-8);">
        <label style="display: block; margin-bottom: var(--space-2); color: var(--color-white);">Password</label>
        <input 
          type="password" 
          id="loginPassword" 
          required
          style="width: 100%; padding: var(--space-4); background: var(--color-black-lighter); border: 1px solid var(--glass-border); border-radius: var(--radius-lg); color: var(--color-white); font-size: var(--font-size-base);"
          placeholder="••••••••"
        />
      </div>
      <div id="loginError" style="color: var(--color-error); margin-bottom: var(--space-4); text-align: center; display: none;"></div>
      <button 
        type="submit"
        style="width: 100%; padding: var(--space-4); background: var(--gradient-primary); color: var(--color-black-primary); border: none; border-radius: var(--radius-xl); font-size: var(--font-size-lg); font-weight: var(--font-weight-bold); cursor: pointer; text-transform: uppercase; letter-spacing: 1px;"
      >
        Login
      </button>
      <button 
        type="button"
        id="cancelLogin"
        style="width: 100%; margin-top: var(--space-4); padding: var(--space-4); background: transparent; color: var(--color-gray-light); border: 1px solid var(--glass-border); border-radius: var(--radius-xl); font-size: var(--font-size-base); cursor: pointer;"
      >
        Cancel
      </button>
    </form>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  // Handle form submission
  const form = document.getElementById('loginForm');
  const errorDiv = document.getElementById('loginError');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
      errorDiv.style.display = 'none';
      await adminLogin(email, password);

      // Success - redirect to admin page
      overlay.remove();
      window.location.href = 'admin.html';

    } catch (error) {
      errorDiv.textContent = error.message || 'Invalid email or password';
      errorDiv.style.display = 'block';
    }
  });

  // Handle cancel
  document.getElementById('cancelLogin').addEventListener('click', () => {
    overlay.remove();
  });
}

// Get current user
export async function getCurrentUser() {
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

