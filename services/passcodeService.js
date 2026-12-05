import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import {employee} from "../models/employee.js"

const dataPath = path.join(import.meta.dirname, "../data/employee.json");

export const loginPasscode = async (pwd)=>{
    const data = await fs.readFile(dataPath, 'utf-8');

    const employees = JSON.parse(data);

    const employee = employees.find(e => e.passcode === pwd);

    if(!employee){
        throw new Error ("passcode doesn't exist");
    }

    return{
        id: employee.id,
        name: employee.name,
        role: employee.role
    }
}

// "id": "123",
//         "name": "0lmeda",
//         "passcode": "1935",
//         "role": "cashier"

export const createEmployee = async (name, passcode, role)=>{
    const data = fs.readFile(dataPath, 'utf-8');

    const employees = JSON.parse(data);

    if(employees.find(e=>e.passcode === passcode)){
        throw new Error ("passcode is already being used");
    }
    
    const id = crypto.randomUUID();
    const newEmployee = new employee(id, name, passcode, role);
    employees.push(newEmployee);
    await fs.writeFile(dataPath,JSON.stringify(employees, null, 2));

    return {
        done: true
    }
    
}