
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import useAppStore from "../stores/useAppStore";
const convertTo24Hour = (time) => {
  const [timePart, modifier] = time.split(" ");
  let [hours, minutes] = timePart.split(":");

  if (modifier === "PM" && hours !== "12") {
    hours = String(Number(hours) + 12);
  }

  if (modifier === "AM" && hours === "12") {
    hours = "00";
  }

  return `${hours.padStart(2, "0")}:${minutes}`;
};

function BookAppointmentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    doctors,
    fetchDoctors,
    addAppointment,
  } = useAppStore();

  const doctor = doctors.find(
    (item) => String(item.id) === String(id)
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    if (doctors.length === 0) {
      fetchDoctors();
    }
  }, [doctors.length, fetchDoctors]);

  const onSubmit = async (data) => {
    try {
      await addAppointment({
        ...data,
        doctorId: doctor.id,
        doctorName: doctor.name,
        specialty: doctor.specialty,
        price: doctor.price,
        status: "Scheduled",
      });

      alert("Appointment booked successfully!");
      navigate("/appointments");
    } catch (error) {
      alert("Failed to book appointment. Please try again.");
    }
  };

  if (!doctor) {
    return (
      <main className="container">
        <h2>Doctor not found</h2>
        <Link to="/">Back to Doctors</Link>
      </main>
    );
  }

  return (
    <main className="container form-page">
      <div className="form-card">
        <h1>Book Appointment</h1>

        <p>
          Booking with <strong>{doctor.name}</strong>
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <label>Patient Name</label>
          <input
            {...register("patientName", {
              required: "Patient name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters",
              },
            })}
            placeholder="Enter your full name"
          />
          {errors.patientName && (
            <p className="field-error">{errors.patientName.message}</p>
          )}

          <label>Email Address</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email address",
              },
            })}
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="field-error">{errors.email.message}</p>
          )}

          <label>Phone Number</label>
          <input
            type="tel"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[0-9]{10,15}$/,
                message: "Enter a valid phone number",
              },
            })}
            placeholder="Enter your phone number"
          />
          {errors.phone && (
            <p className="field-error">{errors.phone.message}</p>
          )}

          <label>Appointment Date</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            {...register("date", {
              required: "Please select an appointment date",
              validate: (value) =>
                value >= new Date().toISOString().split("T")[0] ||
                "Date cannot be in the past",
            })}
          />
          {errors.date && (
            <p className="field-error">{errors.date.message}</p>
          )}

          <label>Available Time</label>
          <select
            {...register("time", {
              required: "Please select a time",
            })}
          >
            <option value="">Select a time</option>
          {doctor.availableSlots.map((slot) => (
            <option key={slot} value={convertTo24Hour(slot)}>
                {slot}
            </option>
            ))}
          </select>
          {errors.time && (
            <p className="field-error">{errors.time.message}</p>
          )}

          <button
            type="submit"
            className="primary-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Booking..." : "Confirm Appointment"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default BookAppointmentPage;
