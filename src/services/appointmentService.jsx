import api from "./api";

/**
 * Get all appointments for a user
 */
export const getAppointments = async () => {
  // Backend exposes a GET by status: /appointment/appointments/{appointmentStatus}
  // Use the "BOOKED" status to fetch booked appointments and return the inner data array
  const response = await api.get("/appointment/appointments/BOOKED");
  // Response may be wrapped in a ResponseStructure: { statuscode, message, data }
  return response?.data?.data ?? response?.data ?? [];
};

/**
 * Book a new appointment
 * @param {Object} appointment - { doctorId, patientId, date, time }
 */
export const bookAppointment = async (appointment) => {
  const response = await api.post("/appointment", appointment);
  return response.data;
};

/**
 * Cancel appointment
 */
export const cancelAppointment = async (id) => {
  const response = await api.delete(`/appointment/delete/${id}`);
  return response.data;
};

/**
 * Update appointment status
 */
export const updateAppointmentStatus = async (id, status) => {
  const response = await api.put(`/appointment/${id}`, { appointmentStatus: status });
  return response.data;
};
