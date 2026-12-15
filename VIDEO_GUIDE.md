# Adding Your Videos to the Portfolio

Your portfolio is pre-wired with animated cinema placeholder previews so every card, hover-to-play preview, and the Showreel Theater modal work right out of the box.

## Option 1: Instant Live Preview (No Code Edit)
1. Open the portfolio in your browser.
2. Click **Watch Showreel** or any of the 6 work cards to open the Theater modal.
3. Click **+ Load Local Video to Preview** (or drag and drop an `.mp4` / `.webm` / `.mov` file directly onto the video stage).
4. Both the Theater modal and the grid card's hover-to-play preview will immediately play your footage across both `9:16` and `16:9` aspect toggles.

## Option 2: Permanent Wiring for Deployment
1. Copy your video files into `assets/videos/`, for example:
   - `assets/videos/showreel.mp4`
   - `assets/videos/work-01.mp4` (B-क्षेत्र 2026)
   - `assets/videos/work-02.mp4` (Polaris & MBA Orientation)
   - `assets/videos/work-03.mp4` (Obsidian Drift)
   - `assets/videos/work-04.mp4` (Build Night With Nano Banana)
   - `assets/videos/work-05.mp4` (Monsoon Brutalism)
   - `assets/videos/work-06.mp4` (Hyderabad After Dark)
2. Open `js/portfolio-data.js` and update each `videoSrc: null` to its path, e.g.:
   ```js
   videoSrc: "assets/videos/work-01.mp4",
   ```
3. You can also update your exact `500px` gallery URL in `PORTFOLIO_CONFIG.socials` inside `js/portfolio-data.js`.
