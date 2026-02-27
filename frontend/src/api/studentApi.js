const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api/students"

// Handle JSON response and errors
const handleResponse = async (response) => {
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Something went wrong");
    return data;
};

// GET ALL
export const getStudents = async () => {
    const res = await fetch(BASE_URL);
    return handleResponse(res);
};

// CREATE
export const createStudent = async (student) => {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    });
    return handleResponse(res);
};

// DELETE
export const deleteStudentApi = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    return handleResponse(res);
};