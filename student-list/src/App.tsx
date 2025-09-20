import StudentsTable from "./components/StudentsTable";
import AddStudent from "./components/AddStudent";
import { useState } from "react";
import type { Student } from "./utils/data";
import { useEffect } from "react";
import { fetchStudents } from "./api/students";
function App() {
  const [students, setStudents] = useState<Student[]>([]) 

  useEffect(() => {
    fetchStudents ().then((data) => {
      setStudents(data)
    })
    
  }, []);
  return (
    <>
      <StudentsTable students={students}  /> 
      <AddStudent setStudents={setStudents} students={students}/>
    </>
  );
}


export default App