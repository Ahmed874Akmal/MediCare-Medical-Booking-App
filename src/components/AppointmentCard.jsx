const formatTime = (time) => {
  if (!time) return "";

  const [hours, minutes] = time.split(":");
  const date = new Date();
  date.setHours(Number(hours), Number(minutes));

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

function AppointmentCard({
  appointment,
  onReschedule,
  onCancel,
}) {
  return (
    <div className="appointment-card">
      <div className="appointment-info">
        <span className={`appointment-status ${appointment.status}`}>
          {appointment.status || "Scheduled"}
        </span>

        <h3>{appointment.doctorName}</h3>

        <p>{appointment.specialty}</p>

        <div className="appointment-details">
          <p>
            <strong>Date:</strong> {appointment.date}
          </p>

          <p>
            <strong>Time:</strong> {formatTime(appointment.time)}
          </p>

          <p>
            <strong>Patient:</strong> {appointment.patientName}
          </p>
        </div>
      </div>

      <div className="appointment-actions">
        <button
          className="reschedule-button"
          onClick={() => onReschedule(appointment)}
        >
          Reschedule
        </button>

        <button
          className="cancel-button"
          onClick={() => onCancel(appointment.id)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default AppointmentCard;
