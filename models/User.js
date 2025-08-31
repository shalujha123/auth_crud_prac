import mongoose from "mongoose";
import validator from "validator"

const userSchema = new mongoose.Schema(
  {
    username: { 
      type: String,
      required: [true, "Username is required"],
      minLength: [5, "Minimum length should be 5"],
      maxLength: [20, "Username should not exceed 20"],
      validate: {
          validator: function(value){
            return validator.isAlphanumeric(value)
          },
          message: "Username should be alphanumeric only"
      }
    },
    email: {
      type: String, 
      required: [true, "Email is required"],
      unique: true,
      validate: {
        validator: validator.isEmail,
        message: "Please enter valid email"
      }
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minLength: 6,
      validate: {
        validator: function(value){
          return validator.isStrongPassword(value,{
              minLength: 6,
              minNumbers: 1,
              minSymbols: 1,
              minUppercase: 1,
              minLowercase: 1,
          })
        },
        message: "Password should have 1 symbol 1 lower and upper case"
      }
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
