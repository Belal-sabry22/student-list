// import { data } from "../utils/data";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import type { Student } from '../utils/data';
import { useEffect } from 'react';

interface Props {
    students: Student[]
}

function StudentsTable({students}: Props) {
    useEffect(() => {
        if (students.length > 10) {
            alert("maximum 10 students allowed")
        }
    }, [students])


    return (

        <TableContainer component={Paper} sx={{ width: 600 }}>
            <Table size="small" sx={{ border: 2 }}>
            <TableHead >
                <TableRow>
                    <TableCell sx={{ color: '#87CEEB' }}>Full Name</TableCell>
                    <TableCell sx={{ color: '#87CEEB' }}>Age</TableCell>
                    <TableCell sx={{ color: '#87CEEB' }}>Email</TableCell>
                    <TableCell sx={{ color: '#87CEEB' }}>Class</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {students.map((item, index) => {
                    return (
                        <TableRow key={`student-${index}`}>
                            <TableCell>{item.fullName}</TableCell>
                            <TableCell>{item.age}</TableCell>
                            <TableCell>{item.email}</TableCell>
                            <TableCell>{item.class}</TableCell>
                        </TableRow>
                    )
                })}

            </TableBody>
        </Table> </TableContainer>
    )
}

export default StudentsTable