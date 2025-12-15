import mongoose from "mongoose";

const newSchema = new mongoose.Schema({
    name:{
        type:String,
        // required:true
    },
    age:{
        type:Number,
        // required:true
    },
    contact:{
        type:Number,
        // required:true
    },
    address:{
        type:String,
        // required:true
    }
},{timestamps:true})

const SchemaModel = mongoose.model("user",newSchema)

export default SchemaModel