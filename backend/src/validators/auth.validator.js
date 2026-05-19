import { body } from "express-validator";

function validatorRequest(req,res,next){
const errors= validationResult(req);
if(!errors.isEmpty()){
return res.status(400).json({errors: errors.array()});
}
}

const validateRegistraerUser = [


    body("email").isEmail().withMessage("invalid email format"),
    body("contact").notEmpty().withMessage("contact is required").matches(/^\d{10}$/).withMessage("contact must be a 10-digit number"),
    body("password").isLength({min:6}).withMessage("password must be atleast 6 characters long"),
    body("fullname").notEmpty().withMessage("full name is required").length({min:3}).withMessage("full name must be at least 3 characters long"),
    body("isSeller").isBoolean.withMessage("isSeller must be a boolean value"),
   validatorRequest

]