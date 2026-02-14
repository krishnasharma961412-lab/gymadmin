# Dream Fit - Premium Gym Website

A modern, feature-rich gym website with 3D elements, admin panel, and member management system.

## Features

### Public Website
- 🎨 **Premium Design** - Orange/yellow gradient theme with glassmorphism effects
- 🎭 **3D Interactive Elements** - Three.js powered animated background with dumbbell and particles
- 📱 **Fully Responsive** - Optimized for all devices
- ⚡ **Performance Optimized** - Fast loading with smooth 60 FPS animations
- 🔄 **Real-time Updates** - Offers and plans update automatically

### Admin Panel
- 👥 **Member Management** - Full CRUD operations for gym members
- 💳 **Plan Management** - Create and manage membership plans
- 🎁 **Offer Management** - Dynamic promotional offers with real-time website updates
- 📊 **Dashboard** - Statistics and overview of gym operations
- 🔐 **Secure Login** - Supabase authentication for admin access
- 🔍 **Search & Filter** - Easy member lookup and filtering

## Getting Started

### 1. Set Up Supabase (Required for Full Functionality)

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Set up your **Database Tables**:
   Create tables for `members`, `plans`, and `offers` with appropriate columns.
   
4. Enable **Authentication**:
   - Go to Authentication > Providers
   - Ensure "Email/Password" is enabled
   - Create your first admin user in the "Users" tab

5. Get your Supabase credentials:
   - Go to Project Settings > API
   - Copy your `Project URL` and `anon public` key

6. Update `js/supabase-config.js`:
   Replace the placeholders with your actual credentials.

### 2. Run Locally

```bash
# Navigate to project directory
cd /Users/krishna/Documents/Gym

# Start a local server (Python 3)
python3 -m http.server 8000
```

Open browser and navigate to:
- Public Website: `http://localhost:8000/index.html`
- Admin Panel: `http://localhost:8000/admin.html`

### 3. Demo Mode

If Supabase is not configured, the website runs in **demo mode** with sample data. All features work except data persistence.

## Project Structure

All files are located directly in the root directory for easiest management:

```
/Users/krishna/Documents/Gym/
├── index.html              # Main website
├── admin.html              # Admin dashboard
├── variables.css           # Design system
├── style.css               # Main styles
├── admin.css               # Admin styles
├── animations.css          # Animation styles
├── scroll-indicator.css    # Scroll effects
├── main.js                 # Main website logic
├── three-scene.js          # 3D graphics
├── admin.js                # Admin operations
├── supabase-config.js      # Supabase setup
├── auth.js                 # Authentication
├── animations.js           # GSAP controller
├── logo.png                # Dream Fit logo
└── README.md
```

## Key Features Explained

### Member Management
- Add new members with automatic expiry calculation
- Edit member details and extend memberships
- Search by name, email, or phone
- Filter by status (Active/Expiring/Inactive)

### Plan Management
- Create custom membership plans
- Set duration (in months) and pricing
- Add unlimited features per plan
- Toggle plan visibility on website

### Offer Management
- Create time-limited promotional offers
- Automatic expiry handling
- Real-time updates to public website

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Animations**: GSAP, ScrollTrigger, Lenis
- **3D Graphics**: Three.js
- **Backend**: Supabase (PostgreSQL + Auth)
- **Design**: Custom CSS with variables

## License

© 2026 Dream Fit. All Rights Reserved.
