import mongoose from "mongoose";

function MongoDB(){
    const DB = mongoose.connect("mongodb://localhost:27017/mern-crud")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("MongoDB Failed",err))
}

export default MongoDB