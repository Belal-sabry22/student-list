import type { Student } from "../utils/data";


export const fetchStudents = async () => {
    const response = await fetch("http://localhost:5000/students");
    if (!response.ok) {
        throw new Error(`${response.statusText}: ${response.status}`);
    }
    return await response.json();
}

export const createStudent = async (data: Student) => {
    try {
        const response = await fetch("http://localhost:5000/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
        return await response.json();
    } catch (error) {
        console.error("Error creating student:", error);
        return null;
    }
}