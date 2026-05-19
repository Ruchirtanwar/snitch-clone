import mongoose from "mongoose";
import bcrypt from "bcrypt"
const userSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    unique: true,
    select: false,
  },
  contact: {
    country: { type: String, required: true },
    number: { type: String, required: true },
  },
  role: {
    type:String,
    enum: ["buyer", "seller"],
    default:"buyer"
  },
});

userSchema.pre("save",async function(){
    if(!this.isModified("password")) return;
    const HashPassword = await bcrypt.hash(this.password,10);
    this.password= HashPassword;
}
)

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password,this.password);
    
}

const userModel = mongoose.model("user",userSchema)
export default userModel