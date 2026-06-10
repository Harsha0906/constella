# ✦ Constella

> *a galaxy of human thoughts*

Constella is an immersive, real-time 3D web experience where every thought shared by a user becomes a star in a living galaxy. Built with React Three Fiber, it renders a fully navigable deep-space environment — complete with constellations, shooting stars, nebula clouds, and bloom post-processing — all powered by a Supabase backend.

---

## 🌌 Overview

When a user submits a thought, it is:
1. Persisted to **Supabase**
2. Animated as a **shooting star / comet** flying across the galaxy
3. Placed permanently as a **glowing star** inside a thematic **constellation** (e.g., Philosophy, Science, Art)
4. Accessible by any visitor who clicks on it — revealing the original thought in a floating card

The result is a shared, ever-growing galaxy of human ideas, beautifully visualised in 3D.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| 3D Rendering | Three.js · `@react-three/fiber` · `@react-three/drei` |
| Post-Processing | `@react-three/postprocessing` (Bloom) |
| Animation | Framer Motion · GSAP |
| Smooth Scroll | Lenis (`@studio-freight/lenis`) |
| Noise / Procedural | `simplex-noise` |
| Backend / DB | Supabase (`@supabase/supabase-js`) |
| Routing | React Router DOM v7 |
| Styling | Tailwind CSS v3 + Vanilla CSS |

---

## 📁 Project Structure

```
src/
├── pages/
│   ├── LandingPage.jsx      # Animated hero with particle title & scroll sections
│   └── GalaxyPage.jsx       # Main interactive galaxy view
├── components/
│   ├── Galaxy/
│   │   ├── GalaxyCanvas.jsx         # Scene root: lights, controls, post-processing
│   │   ├── StarField.jsx            # Primary procedural star point cloud
│   │   ├── DeepStarField.jsx        # Large-scale background star layer
│   │   ├── NebulaClouds.jsx         # Sprite-based procedural nebulae
│   │   ├── ConstellationSystem.jsx  # Data layer: merges DB thoughts → constellations
│   │   ├── ConstellationCluster.jsx # Renders individual constellation with custom shader
│   │   ├── ShootingStarSystem.jsx   # Lifecycle state machine for comet animations
│   │   ├── ShootingStar.jsx         # Single comet trail animation
│   │   ├── CometTrail.jsx           # Trail geometry & animation
│   │   ├── Explosion.jsx            # Ring-burst effect on comet impact
│   │   └── StarRing.jsx             # Orbital ring highlighting the user's new star
│   ├── Landing/
│   │   ├── HeroUI.jsx               # Top-bar UI (logo, sound toggle)
│   │   ├── TextParticles.jsx        # Canvas-based particle title animation
│   │   ├── MeteorSection.jsx        # Scroll-snap feature sections
│   │   └── AsteroidPanel.jsx        # Detail panel overlay
│   └── UI/
│       ├── ThoughtPortal.jsx        # Floating form to submit a thought
│       ├── ThoughtCard.jsx          # Popup card for clicked star
│       ├── ThoughtCounter.jsx       # Live count of thoughts in the galaxy
│       └── GalaxyLoader.jsx         # Animated loading screen transition
├── hooks/
│   └── useThoughts.js               # Supabase realtime subscription + CRUD
└── data/
    └── constellations.js            # Static constellation definitions (positions, colors)
```

---

## ✨ Key Features

- **Immersive 3D Galaxy** — Navigable deep-space scene with orbit controls, auto-rotation, damping, and zoom
- **Procedural Visuals** — Multi-layer star fields generated with `simplex-noise`; sprite-based nebula clouds rendered via `CanvasTexture`
- **Custom GLSL Shaders** — `StarGlowMaterial` with per-vertex colour, size attenuation and additive blending for realistic star glow
- **Bloom Post-Processing** — HDR-style bloom via `@react-three/postprocessing` for a cinematic look
- **Shooting Star Lifecycle** — Full comet animation state machine: idle → traveling → exploding → landed
- **Camera Flight** — When a user's thought lands, the camera smoothly lerps to that star and highlights it with a `StarRing`
- **Real-time Data** — Supabase realtime subscriptions keep the galaxy synced across all connected clients
- **Smooth Landing Page** — Scroll-snap hero with particle text animation, Lenis smooth scroll, and Framer Motion transitions

---

## 🛠 Getting Started

### Prerequisites
- Node.js ≥ 18
- A [Supabase](https://supabase.com) project with a `thoughts` table

### Installation

```bash
git clone https://github.com/Harsha0906/constella.git
cd constella
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to explore the galaxy.

### Build

```bash
npm run build
```

---

## 🗄 Supabase Schema

```sql
create table thoughts (
  id uuid primary key default gen_random_uuid(),
  content text not null,
  category text not null,
  author text,
  created_at timestamptz default now()
);
```

Enable **Realtime** on the `thoughts` table in your Supabase dashboard.

---

## 🎨 Design Philosophy

Constella draws inspiration from the idea that every human thought, no matter how fleeting, deserves a permanent place in the universe. The deep-black background (`#00000f`), Cormorant Garamond serif typography, and carefully tuned bloom combine to create an experience that feels both vast and intimate.

---

## 📜 License

MIT
