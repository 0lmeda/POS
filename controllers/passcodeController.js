import { employee } from "../models/employee.js";
import {loginPasscode} from "../services/passcodeService.js"

export const checkPasscode = async(req,res) =>{
    const {passcode} = req.body;

    if(!passcode){
        return res.status(400).send("Enter a code");
    }

    try{
        const employee = await loginPasscode(passcode);

        req.session.employee ={
            id: employee.id,
            name: employee.name,
            role: employee.role
        };

        return res.redirect("/dashboard");
    }catch(error){
                if(error.message === "passcode doesn't exist"){
            return res.status(409).send(error.message);
        }
        console.error(error);
        res.status(500).send(error);
    }
};