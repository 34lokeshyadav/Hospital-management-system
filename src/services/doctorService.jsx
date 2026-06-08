import api from "./api";

/**
 * Get all doctors
 */
export const getDoctors = async () => {
  const response = await api.get("/doctors");
  return response.data?.data ?? response.data;
};

/**
 * Get doctor by ID
 */
export const getDoctorById = async (id) => {
  const response = await api.get(`/doctors/${id}`);
  return response.data?.data ?? response.data;
};

/**
 * Add new doctor (Admin only)
 */
export const addDoctor = async (doctor) => {
  const response = await api.post("/doctors", doctor);
  return response.data;
};

/**
 * Find a doctor by name only
 */
export const findDoctorByLogin = async (loginInput) => {
  const doctors = await getDoctors();
  if (!loginInput) return null;

  const normalized = String(loginInput).trim().toLowerCase();
  return doctors.find((doctor) => {
    const values = [
      doctor.doctorName,
      doctor.doctor_name,
      doctor.name,
    ];
    return values.some((value) => String(value || "").trim().toLowerCase() === normalized);
  }) || null;
};

/**
 * Update doctor info
 */
export const updateDoctor = async (id, doctor) => {
  const response = await api.put(`/doctors/${id}`, doctor);
  return response.data;
};

/**
 * Delete a doctor
 */
export const deleteDoctor = async (id) => {
  const response = await api.delete(`/doctors/${id}`);
  return response.data;
};

/**
 * Get doctor by name
 */
export const getDoctorByName = async (name) => {
  const response = await api.get(
    `/doctors/name/${encodeURIComponent(name)}`
  );
  return response.data;
};
