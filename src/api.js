const BASE_URL = "http://localhost:5000/api";

// Generic fetch function
async function apiCall(url, method = "GET", data = null) {
  try {
    const options = {
      method,
      headers: {
        "Content-Type": "application/json",
      },
    };
    if (data) {
      options.body = JSON.stringify(data);
    }

    const res = await fetch(BASE_URL + url, options);

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error(`Error in ${method} ${url}:`, error);
    throw error;
  }
}

// Patients
export const getPatients = () => apiCall("/patients", "GET");
export const addPatient = (data) => apiCall("/patients", "POST", data);

// Doctors
export const getDoctors = () => apiCall("/doctors", "GET");
export const addDoctor = (data) => apiCall("/doctors", "POST", data);

// Appointments
export const getAppointments = () => apiCall("/appointments", "GET");
export const addAppointment = (data) => apiCall("/appointments", "POST", data);
