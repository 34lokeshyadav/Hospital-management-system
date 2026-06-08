import { createContext, useState, useEffect } from "react";
import { loginUser, registerUser } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser && savedUser !== "undefined") {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        console.error("Failed to parse saved user:", e);
        localStorage.removeItem("user"); // clear bad value
      }
    }
    return null;
  });

  const login = async (credentials) => {
    const data = await loginUser(credentials);
    const token = data?.token ?? data?.accessToken ?? data?.access_token;
    
    // Handle both cases: user object or fallback to basic user info
    let user = data?.user ?? data?.data ?? data ?? null;

    if (user && typeof user === "object") {
      if (user.token) delete user.token;
      if (user.accessToken) delete user.accessToken;
      if (user.access_token) delete user.access_token;
    }

    if (!user && token) {
      user = { id: credentials.email, email: credentials.email };
    }

    if (user && !user.role && credentials.role) {
      user.role = credentials.role;
    }

    if (!token) {
      console.error("Invalid login response:", data);
      throw new Error("Login response missing token");
    }

    setUser(user);
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return user;
  };

  const loginPatient = async (patient) => {
    const user = {
      ...patient,
      id: patient.patientid ?? patient.id ?? patient._id,
      role: "PATIENT",
    };
    setUser(user);
    localStorage.setItem("user", JSON.stringify(user));
    return user;
  };

  const loginDoctor = async (doctor) => {
    const user = {
      ...doctor,
      id: doctor.id ?? doctor.doctorId ?? doctor.doctor_id ?? doctor._id,
      role: "DOCTOR",
    };
    setUser(user);
    localStorage.setItem("user", JSON.stringify(user));
    return user;
  };

  const register = async (details) => {
    await registerUser(details);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const updateProfile = (updates) => {
    setUser((current) => {
      const updatedUser = { ...current, ...updates };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, loginDoctor, loginPatient, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
