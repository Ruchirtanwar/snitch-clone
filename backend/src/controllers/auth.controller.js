import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import Config from "../config/config.js";
const tokenGenerator = function (user) {
  const token = jwt.sign({ user: user._id }, Config.JWT_SECRET, {
    expiresIn: "1d",
  });
};

export async function RegisterController(req, res) {
  try {
    const { email, password, fullname, contact, isSeller } = req.body;
    const existingUser = await userModel.findOne({
      $or: [{ email }, { contact }],
    });
    if (existingUser) {
      res.status(400).json({
        message: "user with this email or contact number already exist ",
      });
    }
    const user = await userModel.create({
      fullname,
      email,
      password,
      contact,
      role: isSeller ? "buyer" : "seller",
    });
    tokenGenerator(user);
    return res.status(201).json({
      message: "User registered successfully",
      token,
      user,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
}
