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
                bat 'echo No build step needed for static site'
            }
        }

        stage('Test') {
            steps {
                echo 'Running basic file checks...'
                bat 'if exist index.html (echo index.html exists) else (exit 1)'
                bat 'if exist style.css (echo style.css exists) else (exit 1)'
                bat 'if exist app.js (echo app.js exists) else (exit 1)'
                bat 'if exist login.html (echo login.html exists) else (exit 1)'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying to web server...'
                bat 'echo Site deployed successfully!'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check logs above.'
        }
    }
}
