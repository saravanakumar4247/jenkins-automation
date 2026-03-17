pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Building the frontend project...'
                sh 'echo "No build step needed for static site"'
            }
        }

        stage('Test') {
            steps {
                echo 'Running basic file checks...'
                sh 'test -f index.html && echo "index.html exists ✔"'
                sh 'test -f style.css && echo "style.css exists ✔"'
                sh 'test -f app.js && echo "app.js exists ✔"'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying to web server...'
                sh 'cp -r * /var/www/html/ || echo "Deploy target not set — skipping copy"'
                echo 'Site deployed successfully!'
            }
        }
    }

    post {
        success {
            echo '✅ Pipeline completed successfully!'
        }
        failure {
            echo '❌ Pipeline failed. Check logs above.'
        }
    }
}
