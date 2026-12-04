import { createUser, loginUser } from "../services/userService.js";


export const registerUser = async (req,res)=>{
    const {username, password} = req.body;

    if(!username || !password){
        return res.status(400).send("Username and password are required");
    }
    try{
        const user = await createUser(username,password);
        return res.redirect("/admin");
    }catch(error){
        if(error.message === "username already exists"){
            return res.status(409).send(error.message);
        }

        console.error(error);
        res.status(500).send(error);
    }
}

export const login = async (req,res)=>{
    const {username,password} = req.body;

    if(!username || !password){
        return res.status(400).send("Username and password are required");
    }

    try{
        const user = await loginUser(username,password);

        return res.status(200).json(user);
    }catch(error){
        if (error.message === "invalid username or password"){
            return res.status(401).send(error.message);
        }
        console.error(error);
        return res.status(500).send("Internal server error");
    }
}


