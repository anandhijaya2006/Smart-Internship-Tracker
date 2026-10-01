# Smart Internship Tracker

## Project Overview

Smart Internship Tracker is a web-based application developed to help students manage and track their internship applications in one centralized platform. The system allows students to maintain their personal and academic profile, manage internship applications, monitor application status, manage resume details, and view their internship progress through a dashboard.

The main purpose of this project is to make internship application management simple, organized, and efficient. Instead of maintaining internship details manually in different places, students can use a single platform to store, update, and monitor their internship-related information.

The application provides separate functionalities for students and administrators. Students can manage their internship applications and profile information, while administrators can manage and monitor relevant application and student information.

---

## Features

- Student Registration and Login
- Secure Authentication using JWT
- Student Profile Management
- Internship Application Management
- Add Internship Applications
- Update Internship Applications
- Delete Internship Applications
- Track Internship Application Status
- Dashboard with Application Statistics
- Recent Internship Applications
- Internship Search and Filtering
- Resume Management
- Notification Management
- Student and Admin Roles
- REST API Communication
- MongoDB Database Integration

---

## Technologies Used

### Frontend

- React.js
- HTML5
- CSS3
- JavaScript
- Material UI

### Backend

- Java
- Spring Boot
- REST APIs
- Spring Security
- JWT Authentication

### Database

- MongoDB

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Postman

---

## System Architecture

The Smart Internship Tracker follows a client-server architecture. The React frontend provides the user interface, while the Spring Boot backend handles business logic, authentication, REST APIs, and communication with the MongoDB database.

```text
User
  ↓
Web Browser
  ↓
React Frontend
  ↓
REST API
  ↓
Spring Boot Backend
  ↓
Business Logic
  ↓
MongoDB Database
  ↓
Backend Response
  ↓
React Frontend
  ↓
Web Browser
  ↓
User
```

## Main Modules

### 1. Authentication Module

The authentication module provides student registration and login functionality. Users can create an account and log in using their credentials. JWT-based authentication is used to secure communication between the frontend and backend.

### 2. Student Profile Module

The student profile module allows users to view and update their personal and academic information. Students can maintain details required for internship applications and manage their resume information.

### 3. Internship Management Module

The internship management module allows students to manage their internship applications. Students can add new internship applications, update existing information, delete applications, and track the current status of each application.

The internship information can include details such as company name, role, internship type, application status, application date, deadline, and other relevant information.

### 4. Dashboard Module

The dashboard provides an overview of the student's internship application activities. It displays important statistics such as total applications, active applications, rejected applications, selection rate, and recent applications.

The dashboard helps students quickly understand their current internship application progress.

### 5. Notification Module

The notification module helps students keep track of important internship-related updates. Notifications can be displayed within the application to provide information about relevant activities.

### 6. Admin Module

The admin module provides administrative access for managing and monitoring student and internship-related information. Different roles are supported through the authentication system.

### 7. Resume Management Module

The resume management functionality allows students to maintain their resume information. Students can update their resume details through their profile.
---

## Database

MongoDB is used as the database for storing application data.

The main information handled by the system includes:

- Student information
- Student profile details
- Authentication information
- Internship applications
- Internship application status
- Internship type
- Application dates
- Deadline information
- Resume information
- Notification information

The backend communicates with MongoDB using Spring Boot data access functionality.

---

## API Communication

The React frontend communicates with the Spring Boot backend using REST APIs.

Some of the authentication and student-related API operations include:

```text
POST   /auth/register
POST   /auth/login
POST   /auth/logout
GET    /students/{id}
PUT    /students/{id}/profile
PUT    /students/{id}/resume

---

## Application Flow

The general application flow of the Smart Internship Tracker is:

```text
Student
   ↓
Registration / Login
   ↓
Authentication
   ↓
Dashboard
   ↓
View Internship Applications
   ↓
Add / Update / Delete Internship
   ↓
Track Application Status
   ↓
View Profile and Resume
   ↓
Monitor Internship Progress