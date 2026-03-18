cat > Jenkinsfile << 'EOF'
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
                sh 'test -f index.html && echo "index.html exists"'
                sh 'test -f style.css && echo "style.css exists"'
                sh 'test -f app.js && echo "app.js exists"'
                sh 'test -f login.html && echo "login.html exists"'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying to Nginx...'
                sh 'sudo cp -r * /var/www/html/'
                sh 'sudo systemctl restart nginx'
                echo 'Site deployed successfully!'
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
EOF
