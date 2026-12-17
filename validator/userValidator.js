import {z} from "zod";

// signup validation name, age, email, password

export const signupValidation = z.object({
    name : z.string()
    .trim()
    .min(3, {message : "name must be at least 3 characters"})
    .max(20, {message : "name must be at most 20 characters"}),

    age : z.number()
    .min(18, {message : "age must be at least 18"})
    .max(100, {message : "age must be at most 100"})
    .optional(),


      email: z.preprocess(
        (value)=> typeof value == "string" ? value.trim().toLowerCase():"",
        z.email("Email must be valid")
    ),
    password : z.string()
    .min(8, {message : "password must be at least 8 characters"})
   .max(20, {message : "password must be at most 20 characters"})
   .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {message : "password must contain at least one uppercase letter, one lowercase letter, one number and one special character"})
})

export const loginValidation = z.object({

       email: z.preprocess(
        (value)=> typeof value == "string" ? value.trim().toLowerCase():"",
        z.email("Email must be valid")
    ),

    password : z.string()
    .min(8, {message : "password must be at least 8 characters"})
   .max(20, {message : "password must be at most 20 characters"})
   .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {message : "password must contain at least one uppercase letter, one lowercase letter, one number and one special character"})        
})