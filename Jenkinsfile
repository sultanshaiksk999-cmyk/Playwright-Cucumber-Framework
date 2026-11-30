
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Execute Tests') {
            steps {
                bat 'npm test'
            }
        }

        stage('Publish HTML Report') {
            steps {
               publishHTML([
                           reportDir: 'UI_AUTOMATION/reports',
                           reportFiles: 'cucumber-report.html',
                           reportName: 'Cucumber HTML Report',
                           keepAll: true,
                           alwaysLinkToLastBuild: true,
                           allowMissing: true
                        ])
                   }
            }
    }
}