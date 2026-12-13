
import { Link } from "react-router-dom";

function DoctorCard({ doctor }) {
  return (
    <div className="doctor-card">
      <div className="doctor-image">
        <img
          src={doctor.image}
          alt={doctor.name}
        />

        <span className="doctor-rating">
          ★ {doctor.rating}
        </span>
      </div>

      <div className="doctor-info">
        <span className="doctor-specialty">
          {doctor.specialty}
        </span>

        <h3>{doctor.name}</h3>

        <p className="doctor-description">
          {doctor.description}
        </p>

        <div className="doctor-meta">
          <span>
            {doctor.experience} Years Experience
          </span>

          <strong>
            {doctor.price} EGP
          </strong>
        </div>

        <Link
          to={`/doctors/${doctor.id}`}
          className="details-button"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default DoctorCard;
