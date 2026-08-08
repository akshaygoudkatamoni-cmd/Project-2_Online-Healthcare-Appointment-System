<div align="center">

# 🏥 Online Healthcare Appointment System

### A modern, secure and responsive healthcare appointment platform built for small clinics.

<p>
  <strong>Patients</strong> can discover doctors and book appointments,
  <strong>Doctors</strong> can manage appointments and prescriptions,
  and <strong>Clinic Owners</strong> can manage their clinic and doctors.
</p>

<br/>

<img src="https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React"/>
<img src="https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
<img src="https://img.shields.io/badge/Database-MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL"/>
<img src="https://img.shields.io/badge/ORM-Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma"/>
<img src="https://img.shields.io/badge/AI-Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini"/>

<br/><br/>

<img src="https://img.shields.io/badge/Responsive-Mobile%20First-0F766E?style=flat-square" alt="Mobile First"/>
<img src="https://img.shields.io/badge/Auth-JWT%20%2B%20HTTP--Only%20Cookies-334155?style=flat-square" alt="Authentication"/>
<img src="https://img.shields.io/badge/Email-OTP%20Verification-7C3AED?style=flat-square" alt="OTP"/>
<img src="https://img.shields.io/badge/License-MIT-16A34A?style=flat-square" alt="License"/>

</div>

---

## 🌿 About the Project

The **Online Healthcare Appointment System** is a full-stack web application designed specifically for **small and independent clinics** that may have only a few doctors and a clinic owner/administrator.

Large hospitals often have dedicated appointment platforms. Small clinics, however, may still depend on phone calls, messaging applications, or manual appointment registers.

This project provides those clinics with a centralized digital platform where:

- 👤 Patients can discover doctors and book appointments.
- 👨‍⚕️ Doctors can manage their appointments and patient history.
- 🏥 Clinic owners can manage doctors and clinic information.
- 💊 Doctors can create prescriptions for completed consultations.
- 🤖 Patients can interact with an AI-powered healthcare assistant.
- 🔐 Users and administrators can securely register using email OTP verification.

The application follows a **mobile-first design philosophy** while also providing a polished desktop experience.

---

## 🎯 Project Goals

| Goal | Description |
|---|---|
| 🏥 Small Clinic Support | Provide a practical digital system for clinics with a small number of doctors |
| 📅 Appointment Management | Make doctor discovery, slot selection and booking simple |
| 👨‍⚕️ Doctor Management | Allow clinic owners to add, edit, remove and restore doctors |
| 🔐 Secure Authentication | Protect accounts with password hashing, JWT and OTP verification |
| 💊 Digital Prescriptions | Allow doctors to create prescriptions linked to completed appointments |
| 🤖 AI Assistance | Provide patients with a basic symptom-oriented AI assistant |
| 📱 Responsive UX | Deliver a mobile-first experience without CSS frameworks |

---

# ✨ Key Features

## 👤 Patient Features

### 🔐 Account & Authentication
- Patient registration
- Email format validation
- Password hashing
- Email OTP verification
- Secure login
- JWT-based authentication
- HTTP-only authentication cookies
- Role-based access control

### 🏠 Patient Dashboard

The patient dashboard provides an overview of:

- Upcoming appointments
- Appointment statistics
- Profile information
- Quick access to booking
- Healthcare AI assistant

### 🔎 Doctor Search

Patients can search doctors using:

- 📍 City
- 🩺 Specialization

The city and specialization values are loaded dynamically from the backend and displayed as dropdowns.

### 📅 Appointment Booking

Complete booking workflow:

```text
Select City
      ↓
Select Specialization
      ↓
Search Doctors
      ↓
View Doctor & Clinic Details
      ↓
Select Appointment Date
      ↓
View Available Slots
      ↓
Select 15-Minute Slot
      ↓
Confirm Booking
```

Appointment cards provide information such as:

- Doctor name
- Specialization
- Doctor profile image
- Clinic name
- Clinic city
- Clinic location/address
- Experience
- Consultation fee
- Available appointment slots

### ⏰ Smart Appointment Slots

The system supports **15-minute appointment intervals**.

Example:

```text
10:00
10:15
10:30
10:45
11:00
11:15
```

The booking system automatically:

- Hides already-booked slots
- Hides past slots when booking for today
- Shows future slots
- Prevents duplicate booking of the same slot
- Refreshes slot selection when the patient changes date

### 📱 Mobile Booking UX

The booking page includes smooth automatic scrolling:

```text
View Slots
    ↓
Automatically scroll to slots
    ↓
Select Slot
    ↓
Automatically scroll to Confirm Booking
```

This prevents mobile users from getting lost while navigating a long booking page.

### 📜 Appointment History

Patients can view:

- Doctor
- Specialization
- Clinic
- Clinic location
- Appointment date
- Appointment time
- Appointment status

Supported statuses include:

- `PENDING`
- `CONFIRMED`
- `COMPLETED`
- `CANCELLED`
- `NO_SHOW`

### ❌ Appointment Cancellation

Patients can cancel their own pending appointments.

After cancellation:

```text
PENDING
   ↓
CANCELLED
```

The UI updates immediately and the cancel button disappears.

Completed and already-cancelled appointments cannot be cancelled.

### 💊 Prescriptions

Patients can access prescriptions associated with their completed appointments.

### 🤖 AI Healthcare Assistant

The application includes a basic AI chatbot powered by the **Google Gemini API**.

The conversation begins with:

> "Say the symptoms of your illness here. Let's figure it out !"

The chatbot supports:

- Conversational interaction
- Symptom-oriented questions
- Google Search grounding through Gemini tools
- Streaming responses
- Automatic chat scrolling

> **Important:** The chatbot is an informational assistant and is not a replacement for professional medical diagnosis or emergency care.

---

# 👨‍⚕️ Doctor Features

## 🔐 Doctor Authentication

Doctors do **not** have a public signup page.

Their account is created by the clinic administrator.

```text
Admin creates doctor
        ↓
Doctor receives email/password credentials
        ↓
Doctor logs in
```

If a doctor has been removed from the clinic:

```text
isActive = false
```

login is blocked with an appropriate message.

---

## 📊 Doctor Dashboard

The dashboard provides useful statistics such as:

### Today's Appointments

Shows the number of appointments scheduled for the doctor today.

### Patients Viewed

Shows the total number of unique patients associated with the doctor's appointments.

---

## 📅 Doctor Appointment Management

Doctors can view patient appointments with:

- Patient profile image
- Patient name
- Appointment date
- Appointment time
- Appointment status

Appointments are organized:

```text
Date → Descending
Time → Ascending
```

Example:

```text
23 May
  09:00
  10:15
  11:30

22 May
  09:15
  12:00
  14:30
```

### Status-Based Actions

For a `PENDING` appointment:

```text
Mark Completed
```

For a `COMPLETED` appointment:

```text
Create Prescription
```

For cancelled/no-show appointments:

```text
No inappropriate action buttons
```

---

## 💊 Prescription Management

After completing an appointment, the doctor can create a prescription.

The appointment automatically provides:

- Appointment ID
- Patient/User ID
- Patient name

The doctor only needs to enter:

- Medicines
- Instructions

This avoids manually copying database IDs.

---

## ⏱️ Automatic No-Show Detection

The system automatically detects missed appointments.

If:

```text
Appointment time passes
        +
Appointment remains PENDING
```

then the appointment becomes:

```text
NO_SHOW
```

A background scheduled job checks appointments periodically.

---

# 🏥 Admin / Clinic Owner Features

## 🔐 Admin Registration

Clinic owners can register with information such as:

- Owner name
- Clinic name
- Email
- Password
- Phone
- Address
- City
- State
- Pincode
- Clinic image

Email OTP verification is required before the account is created.

---

## 📊 Admin Dashboard

The administrator can monitor clinic-level information and manage the clinic's doctors and appointments.

---

## 👨‍⚕️ Doctor Management

Admins can:

- Add doctors
- Edit doctor details
- View doctors
- Remove doctors
- Restore removed doctors

Doctor information can include:

- Name
- Email
- Password
- Specialization
- Qualification
- Experience
- Consultation fee
- Availability
- Profile image

---

## ♻️ Soft Delete / Doctor Restoration

Doctors are **not permanently deleted**.

Instead:

```text
isActive = true
```

means the doctor is active.

When removed:

```text
isActive = false
```

This preserves:

- Appointment history
- Prescription relationships
- Doctor records
- Healthcare data integrity

Admins can later open:

```text
Removed Doctors
```

and use:

```text
Rejoin
```

to restore a doctor:

```text
false → true
```

---

## 🛡️ Future Appointment Protection

If an administrator removes a doctor, future appointments associated with that doctor can be handled without deleting historical records.

This preserves the integrity of medical and appointment history.

---

# 🔐 Authentication & Security

The project implements multiple security layers.

### Password Security

Passwords are hashed using:

```text
bcrypt
```

### Authentication

JWT tokens are used for authentication.

Authentication tokens are stored using:

```text
HTTP-only cookies
```

### Role-Based Access Control

The system supports:

```text
PATIENT
DOCTOR
ADMIN
```

Each role receives access only to its relevant resources.

### Email Verification

Patient and admin registration uses:

```text
Registration Form
      ↓
Generate OTP
      ↓
Send OTP by Email
      ↓
Verify OTP
      ↓
Create Account
```

### Additional Security

The backend also uses security middleware such as:

- Helmet
- CORS
- Rate limiting
- Cookie parser
- Environment variables
- Centralized error handling

---

# 🧠 AI Healthcare Assistant

The chatbot uses:

```text
Google Gemini API
```

Model:

```text
gemini-2.5-flash
```

The Gemini integration supports streaming responses and Google Search tooling.

Example architecture:

```text
Patient
   ↓
Chatbot UI
   ↓
React Frontend
   ↓
Express Backend
   ↓
Gemini API
   ↓
Streaming Response
   ↓
Patient
```

---

# 🗄️ Database Design

The application uses:

```text
MySQL
   +
Prisma ORM
```

Main models:

```text
User
Admin
Doctor
Appointment
Prescription
DoctorAvailability
```

### Relationships

```text
Admin
 │
 ├── Doctors
 │      │
 │      ├── Appointments
 │      ├── Prescriptions
 │      └── Availability
 │
 └── Appointments

User
 │
 ├── Appointments
 └── Prescriptions
```

### Appointment Relationship

```text
User ───────┐
            │
Doctor ─────┼── Appointment
            │
Admin ──────┘
                 │
                 └── Prescription
```

---

# 🛠️ Technology Stack

## Frontend

| Technology | Purpose |
|---|---|
| React | UI development |
| Vite | Development/build tooling |
| React Router | Client-side routing |
| Axios | API communication |
| React Hot Toast | Notifications |
| React Icons | Interface icons |
| CSS | Responsive styling |

## Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API server |
| Prisma | ORM |
| MySQL | Relational database |
| bcrypt | Password hashing |
| JSON Web Token | Authentication |
| Cookie Parser | Cookie handling |
| Multer | File uploads |
| ImageKit | Image storage |
| Nodemailer / Email service | OTP delivery |
| node-cron | Automated appointment checks |
| Helmet | HTTP security |
| Express Rate Limit | API protection |
| Morgan | Request logging |

## AI

| Technology | Purpose |
|---|---|
| Google Gemini API | AI healthcare assistant |
| Gemini 2.5 Flash | Conversational model |
| Google Search Tool | Grounded information |

---

# 📁 Project Structure

```text
Online-Healthcare-Appointment-System/
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   │   └── images/
│   │   │
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── doctor/
│   │   │   └── patient/
│   │   │
│   │   ├── routes/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── cron/
│   │   ├── utils/
│   │   └── app.js
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   └── package.json
│
├── .gitignore
└── README.md
```

---

# 🚀 Getting Started

## 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Online-Healthcare-Appointment-System
```

---

# 2. Backend Setup

```bash
cd backend
npm install
```

Create:

```text
.env
```

Example:

```env
PORT=5000

DATABASE_URL="mysql://USERNAME:PASSWORD@localhost:3306/healthcare_db"

JWT_SECRET="your_secure_jwt_secret"

CLIENT_URL="http://localhost:5173"

GEMINI_API_KEY="your_gemini_api_key"

IMAGEKIT_PUBLIC_KEY="your_imagekit_public_key"
IMAGEKIT_PRIVATE_KEY="your_imagekit_private_key"
IMAGEKIT_URL_ENDPOINT="your_imagekit_url_endpoint"

EMAIL_USER="your_email"
EMAIL_PASSWORD="your_email_app_password"

NODE_ENV="development"
```

> Never commit `.env` to GitHub.

---

# 3. Database Setup

Create a MySQL database using MySQL Workbench or MySQL CLI.

Then run:

```bash
npx prisma generate
```

and:

```bash
npx prisma migrate dev
```

To inspect your database:

```bash
npx prisma studio
```

---

# 4. Start Backend

```bash
npm run dev
```

Backend:

```text
http://localhost:5000
```

---

# 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create:

```text
.env
```

Example:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# 🔄 Main Application Workflow

## Patient

```text
Landing Page
      ↓
User Sign Up
      ↓
Email OTP Verification
      ↓
User Login
      ↓
Patient Dashboard
      ↓
Search Doctor
      ↓
Select City + Specialization
      ↓
Choose Doctor
      ↓
Choose Date
      ↓
Choose 15-Minute Slot
      ↓
Confirm Appointment
      ↓
Appointment History
      ↓
Consultation
      ↓
Prescription
```

---

## Clinic Owner

```text
Admin Sign Up
      ↓
Email OTP Verification
      ↓
Admin Login
      ↓
Admin Dashboard
      ↓
Add Doctors
      ↓
Manage Doctors
      ↓
Edit Clinic
      ↓
Remove Doctor
      ↓
Removed Doctors
      ↓
Rejoin Doctor
```

---

## Doctor

```text
Doctor Created by Admin
      ↓
Doctor Login
      ↓
Doctor Dashboard
      ↓
View Appointments
      ↓
Patient Attends
      ↓
Mark Completed
      ↓
Create Prescription
```

If the patient does not attend:

```text
Appointment Time Passes
        ↓
Automatic Cron Check
        ↓
NO_SHOW
```

---

# 📌 Appointment Status Lifecycle

```text
                    ┌──────────────┐
                    │    PENDING   │
                    └──────┬───────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
              ▼            ▼            ▼
        ┌──────────┐ ┌───────────┐ ┌───────────┐
        │COMPLETED │ │ CANCELLED │ │  NO_SHOW  │
        └──────────┘ └───────────┘ └───────────┘
```

`CONFIRMED` is retained in the schema for future clinic approval workflows.

---

# 📱 Responsive Design

The UI follows a **mobile-first approach**.

The application is designed for:

- 📱 Mobile phones
- 📲 Tablets
- 💻 Laptops
- 🖥️ Desktop screens

Patient navigation includes a mobile sidebar that can be opened and closed from the menu button.

The UI uses standard CSS rather than Tailwind, Bootstrap or other CSS frameworks.

---

# 🧪 Testing

Recommended API testing workflow:

```text
Authentication
    ↓
Patient Registration
    ↓
OTP Verification
    ↓
Patient Login
    ↓
Admin Registration
    ↓
OTP Verification
    ↓
Admin Login
    ↓
Doctor Creation
    ↓
Doctor Login
    ↓
Appointment Search
    ↓
Slot Availability
    ↓
Appointment Booking
    ↓
Appointment Cancellation
    ↓
Doctor Appointment Management
    ↓
Prescription Creation
```

API testing can be performed using:

- Postman
- Thunder Client
- REST Client
- Browser developer tools

---

# 🔒 Security Notes

Never commit:

```text
.env
database passwords
JWT secrets
Gemini API keys
ImageKit private keys
email passwords
```

Add them to `.gitignore`:

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
coverage/
```

---

# 🌐 Deployment

The application can be deployed as separate frontend and backend services.

### Frontend

Recommended platforms:

- Vercel
- Netlify

### Backend

Recommended platforms:

- Render
- Railway
- Other Node.js-compatible hosting

### Database

Use a hosted MySQL-compatible database for production.

Before deployment, update:

```env
DATABASE_URL
CLIENT_URL
VITE_API_BASE_URL
JWT_SECRET
GEMINI_API_KEY
```

and all other production credentials.

---

# 🚧 Future Enhancements

The project can be extended with:

- 📧 Appointment confirmation emails
- 🔔 SMS/WhatsApp reminders
- 💊 Medication reminders
- 📄 Prescription PDF generation
- 💳 Online payment
- ⭐ Doctor/clinic ratings
- 📍 Google Maps integration
- 📏 Distance-based clinic sorting
- 🏥 Multiple clinic branches
- 📊 Advanced clinic analytics
- 📆 Doctor-specific availability calendars
- 🔄 Rescheduling appointments
- 🔔 Real-time notifications
- 🧑‍⚕️ Doctor availability management
- 🧾 Medical report uploads
- 📋 Patient medical history
- 🛡️ Audit logs
- 📈 Admin analytics dashboard
- 🗓️ Calendar integration

---

# 🧑‍💻 Development Philosophy

This project focuses on:

```text
Clean Architecture
        +
Secure Authentication
        +
Responsive UI
        +
Reliable Database Relationships
        +
Practical Healthcare Workflow
        +
Good User Experience
```

The system is intentionally designed around the needs of **small clinics**, rather than large hospital networks.

---

# ⚠️ Medical Disclaimer

The AI healthcare assistant is intended only for **general informational and educational purposes**.

It should not be considered a medical diagnosis, treatment recommendation, or emergency medical service.

Users should consult a qualified healthcare professional for medical decisions.

---

# 🤝 Contributing

Contributions are welcome.

```bash
git checkout -b feature/your-feature
```

Make your changes, test them thoroughly, then:

```bash
git add .
git commit -m "Add: your feature"
git push origin feature/your-feature
```

Open a Pull Request with a clear description of the changes.

---

# 📄 License

This project is available under the **MIT License**.

---

<div align="center">

## 🏥 Online Healthcare Appointment System

**Connecting Patients • Doctors • Clinics**

<br/>

Built with ❤️ using **React • Node.js • Express • MySQL • Prisma • Gemini**

<br/>

⭐ If you find this project useful, consider giving the repository a star!

</div>
