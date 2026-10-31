🏥 Medi Assist – Biometric Emergency Healthcare Assistant

Secure and Rapid Access to Emergency Medical Records

📌 About the Project

Medi Assist is a biometric-based healthcare application designed to improve access to patient medical records during emergency situations. The system aims to help authorized healthcare professionals identify patients using fingerprint authentication and retrieve essential medical information when patients are unconscious or unable to communicate.

The project combines web technologies, REST APIs, database management, and biometric identification to support secure medical information access and improve coordination between participating healthcare facilities.

🎯 Problem Statement

During medical emergencies, patients may be unconscious or unable to provide important information about their medical history, allergies, medications, and existing health conditions. Obtaining these details can delay treatment.

Medi Assist aims to address this problem by enabling biometric patient identification and secure access to available medical records, helping authorized healthcare professionals make informed decisions more efficiently.

✨ Key Features

- Biometric Identification: Fingerprint-based patient identification using compatible biometric hardware.
- Patient Management: Maintain patient profiles and medical information.
- Doctor Module: Support authorized doctors in accessing relevant patient records.
- Emergency Access: Retrieve available medical information during emergency situations.
- Medical Record Management: Organize and retrieve essential patient information.
- Secure Authentication: Use JWT-based authentication for API access.
- Hospital Data Sharing: Designed to support secure medical-record exchange between participating hospitals.

🛠️ Technology Stack

Component| Technology
Frontend| React.js
Frontend Build Tool| Vite
Mobile Application| React Native with Expo
Backend| Python, Django REST Framework
Database| MongoDB
Database Tools| MongoDB Compass / MongoDB Atlas
Authentication| JSON Web Tokens (JWT)
API Documentation| Swagger, drf-yasg
Biometric Hardware| R307 fingerprint sensor (planned integration)
Version Control| Git and GitHub

🏗️ System Architecture

        Patient / Doctor / Administrator
                       |
              +------------------+
              |   React.js UI    |
              |  React Native    |
              +------------------+
                       |
                   REST APIs
                       |
              +------------------+
              | Django REST      |
              | Framework        |
              +------------------+
                       |
              +------------------+
              | MongoDB Database |
              +------------------+
                       |
              Medical Record Access
                       |
             Participating Hospitals

Note: The diagram represents the intended architecture. Hardware integration and inter-hospital data synchronization depend on implementation.

🧩 System Modules

1. Patient Module

- Patient registration and profile management.
- Storage and retrieval of medical information.
- Fingerprint enrollment and identification, where supported.

2. Doctor Module

- Doctor authentication.
- Authorized access to patient medical records.
- Retrieval of relevant medical history and medication information.

3. Emergency Module

- Patient identification during emergencies.
- Rapid retrieval of available medical information.
- Support for emergency treatment decisions.

4. Dashboard Module

- Overview of patients and system activities.
- User and access management.
- Navigation between application modules.

🔐 Security

- JWT-based API authentication.
- Access control for authorized users.
- Protection of sensitive patient information.
- Secure handling of biometric templates where implemented.
- HTTPS for secure communication in production deployments.

🚀 Installation and Setup

Prerequisites

- Python 3.x
- Node.js and npm
- MongoDB
- Git

1. Clone the Repository

git clone <YOUR_GITHUB_REPOSITORY_URL>
cd <YOUR_PROJECT_FOLDER>

2. Set Up the Backend

Navigate to the Django backend directory:

cd backend
python -m venv venv

Activate the virtual environment.

Windows:

venv\Scripts\Activate.ps1

Install the dependencies:

pip install -r requirements.txt

Configure your environment variables and MongoDB connection according to your project settings.

Run database migrations if required by your configured Django database:

python manage.py migrate

Start the development server:

python manage.py runserver

3. Set Up the Frontend

Open a new terminal and navigate to the frontend directory:

cd frontend
npm install
npm run dev

Open the local URL displayed by Vite in your browser.

Note: Update the directory names and setup commands to match your actual repository structure. Django's standard ORM migrations do not automatically configure MongoDB; follow the database integration used in your project.

🔮 Future Enhancements

- Complete fingerprint sensor integration.
- Secure synchronization of patient records between hospitals.
- Mobile application support for authorized healthcare professionals.
- Multi-factor authentication and comprehensive audit logging.
- Secure backup and disaster recovery.
- Interoperability with healthcare standards such as HL7 FHIR.

🌍 Applications

- Hospital emergency departments.
- Emergency medical response services.
- Healthcare networks requiring secure medical-record exchange.
- Patient identification when individuals cannot communicate.

📌 Project Information

- Project Name: Medi Assist
- Domain: Healthcare Technology and Biometric Authentication
- Project Type: Healthcare Information Management System
- Backend: Django REST Framework
- Database: MongoDB
- Frontend: React.js

🏁 Conclusion

Medi Assist aims to improve emergency healthcare information access through biometric patient identification and secure medical-record management. The project explores how modern web technologies and biometric authentication can support healthcare professionals in retrieving essential patient information when time is critical.

---

Developed as an academic project exploring biometric authentication and emergency healthcare information systems.
For more details or clarifications, feel free to email me at: dhanushcenagoku@gmail.com
