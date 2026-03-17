# 🚀 Jenkins CI/CD Frontend Demo

A simple static frontend website used to demonstrate Jenkins automation pipeline.

## 📁 Project Structure

```
jenkins-demo-site/
├── index.html      # Main portfolio/home page
├── login.html      # Colourful login page
├── style.css       # Stylesheet
├── app.js          # JavaScript
├── Jenkinsfile     # Jenkins pipeline definition
└── README.md       # This file
```

## ⚙️ Jenkins Pipeline Stages

| Stage    | Description                            |
|----------|----------------------------------------|
| Checkout | Pulls latest code from GitHub          |
| Build    | Build step (static site = no compile)  |
| Test     | Verifies required files exist          |
| Deploy   | Copies files to `/var/www/html/`       |

## 🛠️ Setup Instructions

### 1. Push this repo to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/jenkins-demo-site.git
git push -u origin main
```

### 2. Create a Jenkins Pipeline Job
- New Item → Pipeline
- Pipeline Definition → Pipeline script from SCM
- SCM → Git → Enter your repo URL
- Script Path → `Jenkinsfile`

### 3. Add GitHub Webhook (optional)
- GitHub repo → Settings → Webhooks
- Payload URL: `http://YOUR_JENKINS_URL/github-webhook/`
- Content type: `application/json`
- Trigger: Just the push event

### 4. Run the Pipeline
- Click **Build Now** in Jenkins
- Watch all 4 stages pass ✅

## 👤 Submitted By
- **Name**: Your Name
- **Batch**: DevOps 2025
- **Mentor**: Mentor Name
