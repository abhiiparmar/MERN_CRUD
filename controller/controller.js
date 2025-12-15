import SchemaModel from "../model/Schema.js";

export const createUser = async(req,res) => {
    try {
            const {name,age,contact,address} = req.body
            const user = await SchemaModel.create({name,age,contact,address})
            await user.save()
            // console.log("User",User)
            // console.log("user",user)
            if(user)
            {
                return res.status(200).json({message:"User Data Created",success:true,user})
            }else{
                return res.status(400).json({message:"create Data Failed",success:false,user})
            }
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}


export const findUser = async(req,res) => {
    try {
           const {id} = req.params
           const newUser = await SchemaModel.findById(id)
        //    console.log(newUser)
          return res.status(200).json({message:"Find Data Successfully",success:true,newUser})
    } catch (error) {
       return res.status(500).json({message:"Find Data Failed",success:false,newUser}) 
    }
}

export const updateUser = async(req,res) => {
    try {
           const userId = req.params.id
           const newUser = await SchemaModel.findByIdAndUpdate(userId,req.body,{new:true})
           return res.status(200).json({message:"Updated Successfully",success:true,newUser})
    } catch (error) {
        return res.status(500).json({message:error})
    }
}

export const deleteUser = async(req,res) => {
    try {
          const userId = req.params.id
          const newUser = await SchemaModel.findByIdAndDelete(userId)
          return res.status(200).json({message:"User Data Deleted",success:true,newUser})
    } catch (error) {
           return res.status(500).json({message:"Failed Deleted",success:false,newUser})    
    }
}