pipeline {

    agent any

    stages {

        stage('Checkout') {

            steps {
                git 'https://github.com/MADHU871/rollr-smart-car.git'
            }
        }

        stage('Docker Build') {

            steps {
                sh 'docker build -t rollr-smart-car .'
            }
        }

        stage('Deploy') {

            steps {
                sh '''
                docker stop smart-car || true
                docker rm smart-car || true

                docker run -d \
                --name smart-car \
                -p 3000:3000 \
                rollr-smart-car
                '''
            }
        }
    }
}