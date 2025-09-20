import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import type { ChangeEvent } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Student } from "../utils/data";
import { useEffect, useState } from "react";
import { createStudent } from "../api/students";

interface Props {
    students: Student[];
    setStudents: Dispatch<SetStateAction<Student[]>>;
}

interface FormData extends Omit<Student, "id"> {
    id?: number;
}

const initialFormData: FormData = {
    fullName: "",
    age: "",
    email: "",
    class: ""
};

function AddStudent({ setStudents, students }: Props) {
    const [formData, setFormData] = useState<FormData>(initialFormData);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddStudent = async() => {
        // call data from api

        const data = await createStudent(formData);
        

        setStudents([...students, data]);
        setFormData(initialFormData);
        
    };

    useEffect(() => {
        if (formData.fullName === "Admin") {
            alert("Admin is not allowed");
        }
    }, [formData.fullName]);

    return (
        <Paper sx={{ 
            width: 400, 
            padding: 3,  
            marginTop: 3,
            gap: 2, 
            display: "flex", 
            flexDirection: "column" 
        }}>
            <TextField 
                value={formData.fullName}
                onChange={handleChange}
                label="Full Name"
                name="fullName"
                variant="outlined"
                fullWidth
                margin="normal"
                required
            />
            <TextField
                value={formData.age || ""}
                onChange={handleChange}
                label="Age"
                name="age"
                type="string"
                variant="outlined"
                fullWidth
                margin="normal"
                inputProps={{ min: 0 }}
            />
            <TextField 
                value={formData.email}
                onChange={handleChange}
                label="Email"
                name="email"
                type="email"
                variant="outlined"
                fullWidth
                margin="normal"
                required
            />
            <TextField
                value={formData.class}
                onChange={handleChange}
                label="Class"
                name="class"
                variant="outlined"
                fullWidth
                margin="normal"
                required
            />
            <Button 
                onClick={handleAddStudent} 
                variant="contained" 
                fullWidth
                sx={{ mt: 2 }}
            >
                Add Student
            </Button>
        </Paper>
    );
}

export default AddStudent;