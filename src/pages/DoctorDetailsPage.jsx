
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import useAppStore from "../stores/useAppStore";

function DoctorDetailsPage() {
  const { id } = useParams();

  const {
    doctors,
    fetchDoctors,
    loading,
    error,
  } = useAppStore();

  useEffect(() => {
    if (doctors.length === 0) {
      fetchDoctors();
    }
  }, [doctors.length, fetchDoctors]);

  const doctor = doctors.find(
    (item) => String(item.id) === String(id)
  );

  if (loading && !doctor) {
    return <p className="state-message">Loading doctor details...</p>;
  }

  if (error && !doctor) {
    return <p className="error-message">Failed to load doctor details: {error}</p>;
  }

  if (!doctor) {
    return (
      <main className="container">
        <h2>Doctor Not Found</h2>
        <Link to="/">Back to Doctors</Link>
      </main>
    );
  }

  return (
    <main className="container details-page">
      <Link to="/" className="back-link">
        ← Back to Doctors
      </Link>

      <div className="doctor-details-card">
        <img src={doctor.image} alt={doctor.name} />

        <div className="details-content">
          <span className="doctor-specialty">
            {doctor.specialty}
          </span>

          <h1>{doctor.name}</h1>

          <p>{doctor.description}</p>

          <div className="details-stats">
            <p>
              <strong>Experience:</strong> {doctor.experience} years
            </p>

            <p>
              <strong>Rating:</strong> ★ {doctor.rating}
            </p>

            <p>
              <strong>Consultation Fee:</strong> {doctor.price} EGP
            </p>
          </div>

          <h3>Available Days</h3>

          <div className="available-days">
            {doctor.availableDays.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <h3>Available Time Slots</h3>

          <div className="available-slots">
            {doctor.availableSlots.map((slot) => (
              <span key={slot}>{slot}</span>
            ))}
          </div>

          <Link
            to={`/book-appointment/${doctor.id}`}
            className="primary-button"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </main>
  );
}

export default DoctorDetailsPage;
