
import { create } from "zustand";
import api from "../services/api";

const useAppStore = create((set, get) => ({
  // Application State
  doctors: [],
  appointments: [],
  loading: false,
  error: null,

  // Patient Profile
  profile: {
    fullName: "Patient Name",
    email: "patient@example.com",
  },

  // Fetch Doctors
  fetchDoctors: async () => {
    set({ loading: true, error: null });

    try {
      const response = await api.get("/doctors");

      set({
        doctors: response.data,
        loading: false,
      });
    } catch (error) {
      set({
        error: error.message,
        loading: false,
      });
    }
  },

  // Fetch Appointments
  fetchAppointments: async () => {
    set({ loading: true, error: null });

    try {
      const response = await api.get("/appointments");

      set({
        appointments: response.data,
        loading: false,
      });
    } catch (error) {
      set({
        error: error.message,
        loading: false,
      });
    }
  },

  // Add Appointment
  addAppointment: async (appointment) => {
    const response = await api.post("/appointments", appointment);

    set((state) => ({
      appointments: [...state.appointments, response.data],
    }));

    return response.data;
  },

  // Update Appointment
  updateAppointment: async (id, updatedData) => {
    const currentAppointment = get().appointments.find(
      (appointment) => String(appointment.id) === String(id)
    );

    if (!currentAppointment) {
      throw new Error("Appointment not found");
    }

    const fullUpdatedAppointment = {
      ...currentAppointment,
      ...updatedData,
    };

    const response = await api.put(
      `/appointments/${id}`,
      fullUpdatedAppointment
    );

    set((state) => ({
      appointments: state.appointments.map((appointment) =>
        String(appointment.id) === String(id)
          ? response.data
          : appointment
      ),
    }));

    return response.data;
  },

  // Delete Appointment
  deleteAppointment: async (id) => {
    await api.delete(`/appointments/${id}`);

    set((state) => ({
      appointments: state.appointments.filter(
        (appointment) => String(appointment.id) !== String(id)
      ),
    }));
  },

  // Update Patient Profile
  updateProfile: (profileData) => {
    set({ profile: profileData });
  },
}));

export default useAppStore;
