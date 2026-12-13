
# MediCare - Medical Appointment Booking App

A React-based medical appointment booking application that allows users to explore doctors, view doctor details, and manage medical appointments.

## Features

- Browse available doctors.
- Search doctors by name or specialty.
- Filter doctors by specialty.
- View doctor details and availability.
- Book medical appointments.
- View all appointments.
- Reschedule appointments.
- Cancel appointments.
- Form validation using React Hook Form.
- Global state management using Zustand.
- API integration using Axios.
- Responsive user interface.
- Custom 404 Not Found page.

## Technologies Used

- React
- Vite
- JavaScript
- React Router DOM
- Axios
- Zustand
- React Hook Form
- JSON Server
- CSS

## Project Structure

```text
src/
├── components/
├── pages/
├── services/
├── stores/
├── routes/
├── App.jsx
├── main.jsx
└── index.css

public/
db.json
package.json
README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/Ahmed874Akmal/MediCare-Medical-Booking-App.git
```

Navigate to the project folder:

```bash
cd medical-booking-app
```

Install dependencies:

```bash
npm install
```

## Running the Application

Start the JSON Server:

```bash
npm run server
```

Start the React development server in another terminal:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

API endpoint:

```text
http://localhost:3000/doctors
```

## Available Routes

| Route | Description |
|---|---|
| / | Doctors List |
| /doctors/:id | Doctor Details |
| /book-appointment/:id | Book Appointment |
| /appointments | Manage Appointments |
| /profile | Patient Profile |
| * | 404 Not Found |

## Author

Name: Ahmed Akmal



Project: React Medical App
