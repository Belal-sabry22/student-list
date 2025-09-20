import express from "express"
import studentModel from "../models/student.js"

const router = express.Router()


// Show all students list
router.get("/", async (req, res) => {
    const students = await studentModel.find();
    res.status(200).send(students)
});
// Create a new student
router.post("/", async (req, res) => {
    const data = await req.body
    const newStudent = await studentModel.create(data)
    await newStudent.save()
    res.status(201).send(newStudent)
});

// update student by id
router.put("/:id", async (req, res) => {
    const id = req.params.id
    const data = await req.body
    const updatedStudent = await studentModel.findByIdAndUpdate(id, data, { new: true })
    if (!updatedStudent) {
        return res.status(404).send("student not found")
    }
    res.status(200).send(updatedStudent)

})
// Delete student by id
router.delete("/:id", async (req, res) => {
    const id = req.params.id
    const deletedStudent = await studentModel.findByIdAndDelete(id)
    if (!deletedStudent) {
        return res.status(404).send("student not found")
    }
    res.send("Student deleted successfully")

})

export default router