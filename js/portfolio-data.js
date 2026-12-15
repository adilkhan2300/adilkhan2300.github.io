/**
 * ADIL KHAN PORTFOLIO — CENTRAL DATA & VIDEO CONFIGURATION
 * ============================================================================
 * To add your real videos:
 * 1. Drop your .mp4 / .webm files inside `assets/videos/`
 *    (e.g., `assets/videos/showreel.mp4`, `assets/videos/work-01.mp4`, etc.)
 * 2. Update `videoSrc` (and optional `posterSrc`) below from `null` to the path:
 *    e.g., videoSrc: "assets/videos/work-01.mp4"
 * 3. For Photography cards, you can also set `imageSrc: "assets/images/photo-01.jpg"`
 *    or keep `videoSrc` if showcasing a motion/grading breakdown reel.
 */

window.PORTFOLIO_CONFIG = {
  owner: "Adil Khan",
  location: "Hyderabad, India",
  email: "adil23092003@gmail.com",
  heroAmbientVideoSrc: "assets/videos/hero-ambient.mp4",
  soundtrack: {
    title: "Harleys in Hawaii",
    artist: "Katy Perry",
    spotifyEmbedUrl: "https://open.spotify.com/embed/track/5nCthAh3jt4xKuLJAifAaR?utm_source=generator&theme=0",
    spotifyUrl: "https://open.spotify.com/track/5nCthAh3jt4xKuLJAifAaR",
    localAudioSrc: null // Optional: drop assets/audio/harleys-in-hawaii.mp3 and set path here
  },

  showreel: {
    id: "showreel-2026",
    title: "Director's Showreel — Lens, Rhythm & AI",
    category: "Showreel 2024–2026",
    duration: "01:42",
    defaultAspect: "16:9",
    videoSrc: null, // Replace with: "assets/videos/showreel.mp4"
    tools: ["Premiere Pro", "CapCut", "Veo", "Lyria", "Nano Banana", "Gemini"],
    palette: { primary: "#E5A93C", secondary: "#2DD4BF", accent: "#F5F2EB" },
    breakdown: {
      concept: "A two-minute kinetic anthology bridging handheld campus energy, award-winning photographic framing, and generative AI cinema.",
      rhythm: "BPM-locked speed ramps and J-cuts accelerating from atmospheric ambient stills into percussive summit montage.",
      colorSound: "Obsidian-teal shadow curves balanced with warm tungsten highlights over a custom Lyria lo-fi percussion bed."
    }
  },

  socials: [
    {
      label: "@directedbyadil",
      platform: "Instagram",
      url: "https://www.instagram.com/directedbyadil/",
      icon: "instagram"
    },
    {
      label: "linkedin.com/in/adilkhan2300",
      platform: "LinkedIn",
      url: "https://linkedin.com/in/adilkhan2300",
      icon: "linkedin"
    },
    {
      label: "500px Gallery",
      platform: "500px",
      url: "https://500px.com/p/adil23092003?type=brand&theme=dark",
      icon: "camera"
    }
  ],

  journeyChapters: [
    {
      id: "chapter-1",
      number: "01",
      era: "Foundation · Scribble Club",
      title: "Campus Visuals & Short-Form Foundations",
      role: "Junior Video Editor & Executive · Woxsen University",
      description:
        "Produced high-energy weekly and monthly campus event recaps, Instagram Reels, and promotional edits—mastering fast-turnaround shooting, hook-first pacing, and vertical storytelling.",
      highlights: ["Weekly Event Recaps", "Instagram Reels", "CapCut & Premiere Pro", "Hook-First Pacing"]
    },
    {
      id: "chapter-2",
      number: "02",
      era: "Craft · Visual Framing",
      title: "Recognition & Composition Mastery",
      role: "1st Prize Winner · Woxsen Campus Photography Workshop",
      description:
        "Earned 1st Prize in the Woxsen University Campus Photography Workshop while refining cinematic framing, natural-light exposure, editorial color grading, and curated storytelling on 500px.",
      highlights: ["1st Prize Winner", "500px Curation", "Cinematic Framing", "Color Science"]
    },
    {
      id: "chapter-3",
      number: "03",
      era: "Direction · Flagship Summits",
      title: "Flagship Event Storytelling & Hosting",
      role: "Promotional Media & Visual Direction Lead",
      description:
        "Led promotional media, live shoot direction, and narrative aftermovies for marquee campus summits including B-क्षेत्र 2026, Polaris, and the School of Business MBA Orientation.",
      highlights: ["B-क्षेत्र 2026", "Polaris Summit", "MBA Orientation", "Creative Direction"]
    },
    {
      id: "chapter-4",
      number: "04",
      era: "Frontier · Google Gemini",
      title: "Generative AI & Next-Gen Video Synthesis",
      role: "Google Gemini Student Ambassador · Hyderabad",
      description:
        "Pioneering AI-driven video synthesis, prompt engineering, and multi-modal storytelling with Veo, Lyria, Nano Banana, and Gemini—including organizing Build Night With Nano Banana (145+ participants) and creative AI audio-visual challenges.",
      highlights: ["145+ Build Night", "Veo & Lyria", "Nano Banana", "Multi-Modal Pipelines"]
    }
  ],

  works: [
    {
      id: "real-reel-01",
      title: "Supercar & Bike Meet — Kinetic Reel",
      category: "Reels & Event Edits",
      filterKey: "reels",
      year: "2026",
      duration: "00:18",
      defaultAspect: "9:16",
      videoSrc: "assets/videos/video-01.mp4",
      tools: ["Premiere Pro", "CapCut"],
      palette: { primary: "#F97316", secondary: "#E5A93C", accent: "#F5F2EB" },
      previewStyle: "kinetic-bars",
      breakdown: {
        concept: "High-octane automotive & superbike showcase edit (@simplyyy_adil) uniting golden-hour supercar arrivals with nocturnal smoke and flame energy.",
        rhythm: "Beat-synced flame wipes, split-frame reveals, and rapid speed-ramped cuts driven by the track's percussion.",
        colorSound: "Warm golden-hour asphalt highlights contrasted with fiery amber overlays and punchy hip-hop bass hits."
      }
    },
    {
      id: "real-reel-02",
      title: "Scribble Club — Artist of the Month (Behind the Curation)",
      category: "Reels & Event Edits",
      filterKey: "reels",
      year: "2025",
      duration: "00:19",
      defaultAspect: "9:16",
      videoSrc: "assets/videos/video-02.mp4",
      tools: ["CapCut", "Premiere Pro"],
      palette: { primary: "#E5A93C", secondary: "#3B82F6", accent: "#F5F2EB" },
      previewStyle: "aperture-film",
      breakdown: {
        concept: "Pre-exhibition campus recap for Woxsen University's Scribble Club (sponsored by @woxsen_thalaivas), spotlighting artwork pinning and gallery prep.",
        rhythm: "Camera-shutter flash transitions and diagonal split-screen cuts building into an animated Skribble Club 3D device outro.",
        colorSound: "Natural glass-atrium daylight tones paired with upbeat plucked strings, shutter clicks, and punchy drum drops."
      }
    },
    {
      id: "real-reel-03",
      title: "Scribble Club — Artist of the Month (Exhibition Recap)",
      category: "Reels & Event Edits",
      filterKey: "reels",
      year: "2025",
      duration: "00:25",
      defaultAspect: "9:16",
      videoSrc: "assets/videos/video-03.mp4",
      tools: ["CapCut", "Premiere Pro"],
      palette: { primary: "#2DD4BF", secondary: "#E5A93C", accent: "#F5F2EB" },
      previewStyle: "kinetic-bars",
      breakdown: {
        concept: "Live campus exhibition aftermovie capturing jury critique, student reactions, and upper-balcony atrium scale at Woxsen University.",
        rhythm: "Hard beat-locked cuts synced to vocal cues ('Okay') transitioning from close-up critiques to overhead crowd sweeps.",
        colorSound: "Warm indoor architectural grade layered over an energetic hip-hop beat and branded Skribble end slate."
      }
    },
    {
      id: "real-reel-04",
      title: "Google Gemini Student Ambassador 2026 — Welcome Kit",
      category: "AI Video & Visuals",
      filterKey: "ai",
      year: "2026",
      duration: "00:13",
      defaultAspect: "9:16",
      videoSrc: "assets/videos/video-04.mp4",
      tools: ["Premiere Pro", "CapCut", "Gemini"],
      palette: { primary: "#2DD4BF", secondary: "#E5A93C", accent: "#F5F2EB" },
      previewStyle: "split-prism",
      breakdown: {
        concept: "Official Google Student Ambassador 2026 welcome kit unboxing reel (@directedbyadil) featuring the Team Gemini keychain, cap, welcome card, and ambassador tee.",
        rhythm: "Negative-invert face reveal into rapid whip-cut unboxing transitions and warm film-burn back-shot outro.",
        colorSound: "Crisp daylight clarity punched up with red kinetic typography and bass-heavy beat drops."
      }
    },
    {
      id: "real-reel-05",
      title: "Jashn × Skribble × Utopia — Horror House BTS",
      category: "Reels & Event Edits",
      filterKey: "reels",
      year: "2025",
      duration: "00:15",
      defaultAspect: "9:16",
      videoSrc: "assets/videos/video-05.mp4",
      tools: ["CapCut", "Premiere Pro"],
      palette: { primary: "#EF4444", secondary: "#E5A93C", accent: "#F5F2EB" },
      previewStyle: "kinetic-bars",
      breakdown: {
        concept: "Collaborative behind-the-scenes build reel for Jashn, Skribble Club, and Utopia—capturing hand-crafted props, giant set pieces, and horror-house prep.",
        rhythm: "Split-screen opener cutting rapidly across prop fabrication, blood-spatter acrylic walls, and studio scale.",
        colorSound: "Gritty workshop tones paired with classic surf-punk rhythm ('Goo Goo Muck') and punchy cross-dissolves."
      }
    }
  ],

  toolkitPillars: [
    {
      title: "Traditional Video & Post",
      badge: "Edit · Grade · Sound",
      description:
        "Precision timeline storytelling built for retention and emotional cadence—from rapid event recaps to narrative brand edits.",
      tools: ["Premiere Pro", "CapCut", "Speed Ramping", "Sound Design", "Lumetri Color"]
    },
    {
      title: "Photography & Framing",
      badge: "Lens · Light · 500px",
      description:
        "Award-winning eye for negative space, practical lighting, and architectural symmetry that grounds both real shoots and AI prompts.",
      tools: ["1st Prize Composition", "500px Curation", "Natural & Practical Light", "35mm Film Emulation"]
    },
    {
      title: "Generative AI Pipeline",
      badge: "Synthesis · Multi-Modal",
      description:
        "End-to-end generative direction combining prompt-engineered storyboards, synthetic cinema shots, and bespoke AI audio scoring.",
      tools: ["Veo (Video Synthesis)", "Lyria (Lo-Fi & Score)", "Nano Banana (Visual Worlds)", "Gemini (Storyboards)"]
    }
  ],

  pipelineSteps: [
    {
      step: "01",
      name: "Prompt-Engineered Storyboard",
      tag: "Gemini + Director Notes",
      title: "Narrative Architecture & Visual Grammar",
      description:
        "Every project starts with shot lists, lens language (focal length, lighting temperature, camera movement), and structured Gemini prompts that lock visual continuity before a single frame renders.",
      output: "DELIVERABLE → Shot-by-shot beat sheet, mood palette & camera prompt spec"
    },
    {
      step: "02",
      name: "Hybrid Capture & AI Synthesis",
      tag: "Camera + Veo + Nano Banana",
      title: "Real Footage Meets Synthetic Cinema",
      description:
        "Live event footage and photography plates are paired with Veo motion sequences and Nano Banana key visuals—expanding production scale without losing directorial signature.",
      output: "DELIVERABLE → 4K camera selects, Nano Banana keyframes & Veo motion plates"
    },
    {
      step: "03",
      name: "Rhythm, Pacing & Cut",
      tag: "Premiere Pro + CapCut",
      title: "Beat-Locked Montage & Retention Arc",
      description:
        "Shots are sculpted around percussive transients, J/L audio bridges, and intentional breathing room—formatted natively for both 9:16 social velocity and 16:9 widescreen immersion.",
      output: "DELIVERABLE → Frame-accurate assembly across 9:16 Reels & 16:9 Master"
    },
    {
      step: "04",
      name: "Color Science & Custom Score",
      tag: "Lyria + Sound Mix",
      title: "Tactile Film Finish & Original Audio",
      description:
        "Custom Lyria lo-fi and atmospheric stems are layered with spatial foley and unified under obsidian-amber-teal color grading for a unmistakable signature finish.",
      output: "DELIVERABLE → Graded master export + stems ready for release"
    }
  ]
};
