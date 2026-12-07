import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/students",
    withCredentials: true
});

const request = async (promise) => {
    try {
        const response = await promise;
        return response.data;
    } catch (error) {
        const message = error.response?.data?.message
            || (error.code === "ERR_NETWORK"
                ? "Cannot reach the backend. Check that it is running and VITE_API_BASE_URL is correct."
                : error.message)
            || "The API request failed.";
        throw new Error(message, { cause: error });
    }
};

export const getAllStudents = () => request(api.get("/"));

export const createStudent = (studentData) => request(api.post("/", studentData));

export const getStudentById = (id) => request(api.get(`/${id}`));

export const updateStudentById = (id, studentData) => request(api.put(`/${id}`, studentData));

export const deleteStudentById = (id) => request(api.delete(`/${id}`));

export const registerStudent = (studentData) => request(api.post("/register", studentData));

export const loginStudent = (data) => request(api.post("/login", data));

export const getProfile = () => request(api.get("/profile"));

export const askAi = (question) => request(api.post("/ai", { question }));