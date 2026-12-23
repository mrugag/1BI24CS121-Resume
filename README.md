# Marnungsang — Personal Resume & Bio-data Website

A responsive, multi-page static personal resume and bio-data website built with HTML5, CSS3, JavaScript, and jQuery for **Marnungsang**, a third-year B.Tech Computer Science and Engineering student at Bangalore Institute of Technology.

## Project Structure

```text
Marnungsang-Resume/
├── index.html                    # Home / Portfolio introduction, overview, interests & strengths
├── resume.html                   # Academic qualifications, technical skills & core CS subjects
├── biodata.html                  # Personal details, languages, and formal declaration
├── contact.html                  # Contact details (email, phone) and social links (GitHub, LinkedIn)
├── css/
│   └── style.css                 # Central stylesheet (Modern Creative theme, responsive layout)
├── js/
│   └── script.js                 # jQuery interactions (mobile menu, skill filter, copy-to-clipboard, reveal)
├── assets/
│   └── profile.jpeg   # Placeholder profile portrait image
└── README.md                     # Project documentation
```

## Running Locally

Because this is a static website, you can open it directly or serve it over a local HTTP server:

1. **Using Python (recommended):**
   ```bash
   cd Marnungsang-Resume
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

2. **Using VS Code Live Server:**
   Open the `Marnungsang-Resume` folder in Visual Studio Code, right-click `index.html`, and select **Open with Live Server**.

3. **Direct File Open:**
   Double-click `index.html` to open it in your default web browser.

## Replacing the Placeholder Profile Image

To replace the placeholder portrait with an actual photograph:

1. Prepare a square or near-square photograph (recommended size: `800x800` pixels or similar, in `.jpg` or `.png` format).
2. Save it inside the `assets/` directory as `profile.jpeg` (replacing the existing file), **or** save it with a new filename (e.g., `assets/marnungsang.jpg`) and update the `src` attribute in `index.html`:
   ```html
   <img
     class="profile-img"
     src="assets/marnungsang.jpg"
     alt="Portrait of Marnungsang"
     width="360"
     height="360"
   />
   ```
