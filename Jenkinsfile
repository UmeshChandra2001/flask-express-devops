pipeline {
    agent any

    stages {

        stage('Restart Flask') {
            steps {
                sh '''
                sudo su - ubuntu -c "pm2 restart flask-app"
                '''
            }
        }

        stage('Restart Express') {
            steps {
                sh '''
                sudo su - ubuntu -c "pm2 restart express-app"
                '''
            }
        }

        stage('Restart Nginx') {
            steps {
                sh '''
                sudo systemctl restart nginx
                '''
            }
        }

    }
}
