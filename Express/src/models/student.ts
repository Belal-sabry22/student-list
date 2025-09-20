import mongoose,{Schema, Document} from "mongoose";


interface IStudent extends Document{
    fullName:string;
    age:string;
    email:string;
    course:string;
}

const studentSchema: Schema = new Schema({
    fullName:{type:String, required:true},
    age:{type:String},
    email:{type:String, required:true, unique:true},
    course:{type:String}
})

const studentModel = mongoose.model<IStudent>("students", studentSchema);

export default studentModel;
