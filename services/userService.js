import fs from "node:fs/promises";
import path from "node:path";
import bcrypt from "bcrypt";
import crypto from "node:crypto";

//Define a variable to the folder and file. Using path from node:path
const dataPath = path.join(import.meta.dirname, "../data/users.json");

export const createUser = async (username, password, role) =>{
    const data = await fs.readFile(dataPath, 'utf-8');

    const users = JSON.parse(data);

    const existingUser = users.find(u => u.username === username);
    
    if(existingUser){
        throw new Error ("Username already exists");
    }

    const saltRounds =10;
    const hashedPassword = await bcrypt.hash(password,saltRounds); //Basically, hash the password.

    const id = crypto.randomUUID();
    const newUser = new User(id,username,hashedPassword, role);
    users.push(newUser);
    await fs.writeFile(dataPath, JSON.stringify(users,null, 2));
    return{
        id:newUser.id,
        username: newUser.username
    }

}


export const loginUser = async (username,password) =>{
    const data = await fs.readFile(dataPath, 'utf-8'); //read data

    const users = JSON.parse(data); //convert JSON into an object.

    const user = users.find(u => u.username === username);

    if(!user){
        throw new Error ("User doesn't exist");
    }

    const passwordMatch = await bcrypt.compare(password,user.passwordHash); //Compare password with bcrypt.compare(entered password, password saved)

    if(!passwordMatch){
        throw new Error ("Username or password incorrect");
    }
    //Return user id and username
    return{
        id: user.id,
        username: user.username,
        role: user.role
    }

};

export const getUserByID = async (id) =>{
    const data = await fs.readFile(dataPath,'utf-8');

    const users = JSON.parse(data);

    const user = users.find(u => u.id === id);

    if(!user){
        return null;
    }

    return{
        id: user.id,
        username: user.username,
        role: user.role
    }
}

export const getAllUsers = async() =>{
    const data = await fs.readFile(dataPath, 'utf-8');

    const users = JSON.parse(data);

    return users.map(user =>({
        id: user.id,
        username: user.username,
        role: user.role
    }));
}