# Karan Kumawat — AI & ML Engineer Portfolio

An interactive, responsive personal portfolio built with vanilla HTML5, CSS3, and JavaScript, showcasing Karan Kumawat's AI/ML projects, Xebia internship experience, academic background, and technical toolkit based on `assest/karankumawat.pdf`.

## Key Interactive Features
- **Interactive Neural Mesh Hero**: Mouse-reactive HTML5 Canvas vector network alongside a tabbed Candidate Profile Card (`Overview`, `AI Focus`, `Connect`).
- **Project Showcase & Interactive Workflow Simulators**:
  - **ZeaMedic Diagnostics** (`Jan 2026 – March 2026`): Project preview card and interactive maize leaf condition switcher demonstrating the CNN classification + Generative AI treatment report pipeline.
  - **AI-Powered Sports Analytics** (`Aug 2025 – Dec 2025`): Project preview card and interactive tactical pitch visualization with toggleable movement vectors, zone overlays, and match phases.
  - **Mental Health Prediction** (`June 2025 – July 2025`): Project preview card and interactive survey sliders showing how inputs move through the Scikit-learn / TensorFlow assessment pipeline.
- **Domain Filtering**: Filter projects by `All`, `Computer Vision`, `Generative AI`, and `Healthcare & ML`.
- **Dedicated Work Experience & Education Sections**: Separate, recruiter-friendly sections covering the **Xebia IT Architects Pvt Ltd** AI/ML Internship (`June 2025 – July 2025`) with an interactive ML lifecycle inspector, followed by B.Tech CSE (AI & ML) at Sir Padampat Singhania University and Class 12 education.
- **Interactive Technical Skills Matrix**: Category filters and a Skill Inspector bar cross-linking skills to projects and experience.
- **Resume Preview & Download**: Built-in PDF preview modal and one-click download for `assest/karankumawat.pdf`.
- **Contact Composer**: Quick copy actions for email/phone, subject templates, and email draft generation.
- **Clean Professional Light Design**: Soft cool-slate canvas (`#f8fafc`), crisp white cards, deep navy typography, and royal blue accents.

## Project Structure
```text
portfolio/
├── index.html                        # Semantic page structure, project cards, resume content, and modals
├── css/
│   └── style.css                     # Design tokens, light-theme styles, responsive layouts, and motion rules
├── js/
│   └── script.js                     # Neural canvas, project modals/demos, skill cross-linking, and contact helpers
├── assest/
│   ├── karankumawat.pdf              # Source resume PDF (linked for download and modal preview)
│   ├── developer.png                 # Additional profile graphic asset
│   ├── pg.jpg                        # Additional profile graphic asset
│   └── projects/
│       ├── zeamedic.jpg              # ZeaMedic Diagnostics card preview image
│       ├── sports-analytics.jpg      # AI-Powered Sports Analytics card preview image
│       └── mental-health.jpg         # Mental Health Prediction card preview image
└── README.md                         # Project documentation
```

## Updating Project Section Images
Project cards render standard `<img>` elements styled to a consistent `16:9` aspect ratio (`object-fit: cover`), so you can swap any project image simply by updating its path:

1. Place your new image (`.jpg`, `.png`, `.webp`, or `.svg`) inside `assest/projects/`.
2. Open `index.html` and locate `<div class="projects-grid" id="projectsGrid">`.
3. Change only the `src="..."` path on the corresponding `<img class="project-image">` tag (and optionally update the `alt` description):
   ```html
   <div class="project-media">
       <img class="project-image" src="assest/projects/your-new-image.png"
           alt="Your project preview" loading="lazy">
   </div>
   ```
4. Both the project card on the page and the project's **Interactive Demo** modal automatically display the new image from that single `src` path.

## Running Locally
Since the site uses zero build steps or external frameworks, you can run it directly with any static server:

```bash
# Python 3
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Connect
- **GitHub**: [github.com/Karankumawa](https://github.com/Karankumawa)
- **LinkedIn**: [Karan Kumawat](https://www.linkedin.com/in/karan-kumawat-066b9324b)
- **Email**: `karankumawat640@gmail.com`
