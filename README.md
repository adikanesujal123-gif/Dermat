# Feather Touch Clinic Luxury Website

This is a premium, custom-designed, editorial dermatology clinic website for **Feather Touch Clinic** (Dr. Vaishali Lokhande) in Pune, India. It is designed to match the high-end, luxury skinceuticals branding aesthetic (like Aesop, Chanel, or Apple), incorporating custom fonts, buttery-smooth scrolling, asymmetrical magazine grids, and interactive features.

## Project Structure

* **`index.html`**: Defines the clean, semantic markup of the page, references typography, imports Lenis scroll and GSAP libraries, and specifies the booking modal and sections.
* **`styles.css`**: Defines the premium design system (ivory background, charcoal text, gold accents), responsive media queries, grid systems, custom buttons, and smooth hover micro-animations.
* **`main.js`**: Integrates Lenis smooth scrolling with GSAP ScrollTrigger, animations (staggered hero text entrance, image masks reveal, and parallax), and implements custom JS widgets (Before/After slider, testimonials carousel, and accordion).
* **`images/`**: Contains generated high-end dermatology and skincare imagery:
  * `hero_cinematic.png` - Luxury skin texture close-up.
  * `dr_vaishali.png` - Editorial dermatologist portrait.
  * `treatment_laser.png` - Laser rejuvenation clinical closeup.
  * `treatment_peel.png` - Chemical peel / skin care session.
  * `before_acne.png` - Clinical acne skin closeup.
  * `after_acne.png` - Clinical clear skin closeup.

## How to View and Run

Since the website is built using modern, standard, lightweight Vanilla HTML5, CSS3, and JavaScript, it is fully self-contained and **does not require an active build/compiler step**.

### Option 1: Direct File Open
1. Navigate to the project folder `e:\dr vaishali`.
2. Double-click **`index.html`** or right-click and choose **Open with Web Browser** (Chrome, Edge, Safari, Firefox).
3. Ensure that JavaScript is enabled in your browser to run the smooth-scrolling and page transition animations.

### Option 2: Live Local Server (Recommended for Smooth Scroll triggers)
If you want to view the page via a local web server (which helps browsers handle media assets and triggers more reliably):

* **Python Server (Installed by default on many machines):**
  1. Open a terminal (PowerShell, Command Prompt, or Bash) in this directory.
  2. Run the command:
     ```bash
     python -m http.server 8000
     ```
  3. Open your browser and navigate to `http://localhost:8000`.

* **VS Code Extension (Live Server):**
  1. Open the project folder in VS Code.
  2. Click the **"Go Live"** button in the bottom right corner of the status bar.
