# 🚍 SafeX Notifications Module

A full-stack Notifications Module developed as an individual Week 2 contribution for the **SafeX Student Pick-and-Drop System**.

This module sends notification updates to parents regarding their child's transportation status, such as vehicle arrival, pickup, and student boarding confirmation.

---

# 📌 Features

- Vehicle is approaching pickup point
- Vehicle has arrived notification
- Student boarded safely notification
- Responsive React user interface
- Django REST API integration
- PostgreSQL database support
- Clean component-based architecture
- RESTful API communication

---

# 🛠 Tech Stack

## Frontend
- React
- Vite
- CSS

## Backend
- Django
- Django REST Framework

## Database
- PostgreSQL

## Version Control
- Git
- GitHub

---

# 📁 Project Structure

```
SafeX-Week2-React-Django/
│
├── backend/
│   ├── config/
│   ├── notifications/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NotificationCard.jsx
│   │   │   └── NotificationList.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/mohammadabdurrehman97-wq/SafeX-Week2-React-Django.git
```

---

## Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python manage.py migrate

python manage.py runserver
```

Backend runs on

```
http://127.0.0.1:8000/
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173/
```

---

# API Endpoint

```
GET /api/notifications/
```

Example Response

```json
[
  {
    "id": 1,
    "title": "Vehicle is 500m Away",
    "message": "The school vehicle is approaching the pickup point.",
    "time": "2 min ago"
  },
  {
    "id": 2,
    "title": "Vehicle Arrived",
    "message": "The vehicle has reached the pickup location.",
    "time": "5 min ago"
  },
  {
    "id": 3,
    "title": "Student Boarded Safely",
    "message": "Your child has boarded the vehicle safely.",
    "time": "10 min ago"
  }
]
```

---

# Screenshots

Add screenshots of the application here.

Example:

- Home Screen
- Notifications List
- Django API Response

---

# Future Improvements

- Authentication
- Real-time Notifications
- Push Notifications
- Firebase Cloud Messaging
- WebSocket Integration
- Notification History
- Mark as Read

---

# Developed By

**Muhammad Abdur Rehman**

BS Computer Science

SafeX Internship Week 2 Project

---

# License

This project was developed for educational and internship purposes.