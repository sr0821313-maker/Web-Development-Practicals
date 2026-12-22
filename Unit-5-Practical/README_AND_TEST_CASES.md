# Practical 5 – Personal Portfolio Website and Deployment

## Folder structure
- `index.html` – webpage content
- `css/style.css` – styles and responsive layout
- `js/script.js` – interactive button and current year

## Run locally
Open `index.html` in a browser. No build tools are required.

## GitHub upload
1. Create a new public repository on GitHub, for example `student-portfolio`.
2. Open a terminal in this project folder.
3. Run:
   ```bash
   git init
   git add .
   git commit -m "Add personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/student-portfolio.git
   git push -u origin main
   ```
4. Replace `YOUR-USERNAME` with your GitHub username and use your repository URL.

## Deploy using GitHub Pages
1. Open the repository on GitHub.
2. Go to Settings → Pages.
3. Under Build and deployment, choose “Deploy from a branch”.
4. Select branch `main` and folder `/ (root)`, then Save.
5. Wait for the published URL shown in the Pages section and open it.

You may alternatively import the GitHub repository into Netlify or Vercel and follow their deployment prompts.

## Manual test cases
| ID | Test | Steps | Expected result |
|---|---|---|---|
| P5-TC01 | Local page | Open `index.html` | Portfolio home page loads |
| P5-TC02 | Navigation | Click About, Skills, Projects, Contact | Browser moves to the matching section |
| P5-TC03 | Skills | View Skills section | Skill tags are displayed |
| P5-TC04 | Projects | View Projects section | Three project cards are displayed |
| P5-TC05 | Contact email | Click email address | Email application opens a message |
| P5-TC06 | JavaScript button | Click Say Hello | Confirmation message appears |
| P5-TC07 | Current year | View footer | Current year is inserted automatically |
| P5-TC08 | Mobile layout | Use a narrow viewport | Navigation wraps and project cards become one column |
| P5-TC09 | Asset paths | Load page after moving folders unchanged | CSS and JavaScript load without missing-file errors |
| P5-TC10 | Live deployment | Open published URL | Page, styles, navigation, and button work online |

## Before submission
Update your contact details and project descriptions. Push all files to GitHub. Submit the public repository link and live deployed URL to your teacher.
