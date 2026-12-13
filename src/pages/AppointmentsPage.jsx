
import { useEffect, useState } from "react";
import AppointmentCard from "../components/AppointmentCard";
import useAppStore from "../stores/useAppStore";

// Convert time to 24-hour format
const normalizeTime = (time) => {
  if (!time) return "";

  if (/^\d{2}:\d{2}$/.test(time)) {
    return time;
  }

  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (!match) return "";

  let hours = Number(match[1]);
  const minutes = match[2];
  const modifier = match[3].toUpperCase();

  if (modifier === "PM" && hours !== 12) {
    hours += 12;
  }

  if (modifier === "AM" && hours === 12) {
    hours = 0;
  }

  return `${String(hours).padStart(2, "0")}:${minutes}`;
};

// Get the selected day's name
const getDayName = (date) => {
  const selectedDate = new Date(`${date}T00:00:00`);

  return selectedDate.toLocaleDateString("en-US", {
    weekday: "long",
  });
};

function AppointmentsPage() {
  const {
    doctors,
    fetchDoctors,
    appointments,
    fetchAppointments,
    updateAppointment,
    deleteAppointment,
    loading,
    error,
  } = useAppStore();

  const [editingAppointment, setEditingAppointment] = useState(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");

  useEffect(() => {
    fetchAppointments();

    if (doctors.length === 0) {
      fetchDoctors();
    }
  }, [fetchAppointments, fetchDoctors, doctors.length]);

  const handleReschedule = (appointment) => {
    setEditingAppointment(appointment);
    setNewDate(appointment.date);
    setNewTime(normalizeTime(appointment.time));
  };

  const saveReschedule = async (e) => {
    e.preventDefault();

    if (!newDate || !newTime) {
      alert("Please select date and time");
      return;
    }

    const doctor = doctors.find(
      (item) =>
        String(item.id) === String(editingAppointment.doctorId)
    );

    if (!doctor) {
      alert("Doctor information not found. Please try again.");
      return;
    }

    // Prevent selecting a date in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(`${newDate}T00:00:00`);

    if (selectedDate < today) {
      alert("You cannot select a date in the past.");
      return;
    }

    // Validate doctor's available days
    const selectedDay = getDayName(newDate);

    if (!doctor.availableDays.includes(selectedDay)) {
      alert(
        `This doctor is not available on ${selectedDay}. Please choose another day.`
      );
      return;
    }

    // Validate doctor's available time slots
    const availableTimes = doctor.availableSlots.map(normalizeTime);

    if (!availableTimes.includes(newTime)) {
      alert(
        "This time is not available for this doctor. Please choose an available time."
      );
      return;
    }

    try {
      await updateAppointment(editingAppointment.id, {
        date: newDate,
        time: newTime,
      });

      alert("Appointment updated successfully!");
      setEditingAppointment(null);
    } catch {
      alert("Failed to update appointment");
    }
  };

  const handleCancel = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      await deleteAppointment(id);
      alert("Appointment cancelled successfully!");
    } catch {
      alert("Failed to cancel appointment");
    }
  };

  // Find the doctor currently being rescheduled
  const selectedDoctor = editingAppointment
    ? doctors.find(
        (item) =>
          String(item.id) === String(editingAppointment.doctorId)
      )
    : null;

  return (
    <main className="container appointments-page">
      <h1>My Appointments</h1>
      <p>Manage your medical appointments</p>

      {loading && (
        <p className="state-message">Loading appointments...</p>
      )}

      {error && (
        <p className="error-message">
          Failed to load appointments: {error}
          <button onClick={fetchAppointments}>Retry</button>
        </p>
      )}

      {!loading && !error && appointments.length === 0 && (
        <div className="empty-state">
          <h2>No Appointments Yet</h2>
          <p>You haven't booked any appointments.</p>
        </div>
      )}

      {!loading && !error && appointments.length > 0 && (
        <div className="appointments-list">
          {appointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onReschedule={handleReschedule}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}

      {editingAppointment && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h2>Reschedule Appointment</h2>

            <form onSubmit={saveReschedule}>
              <label>New Date</label>

              <input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                required
              />

              <label>New Time</label>

              <select
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                required
              >
                <option value="">Select a time</option>

                {selectedDoctor?.availableSlots.map((slot) => (
                  <option key={slot} value={normalizeTime(slot)}>
                    {slot}
                  </option>
                ))}
              </select>

              <div className="modal-actions">
                <button type="submit" className="primary-button">
                  Save Changes
                </button>

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setEditingAppointment(null)}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default AppointmentsPage;
