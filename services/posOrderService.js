import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import {Check as checkModel}  from "../models/checks.js"
import { formatReceipt } from "../utils/receiptFormatter.js";
import { printReceipt } from "./printerService.js";

const dataPath = path.join(import.meta.dirname, "..", "data", "items.json");
const checkPath = path.join(import.meta.dirname, "..", 'data', 'checks.json');

export const getAllItems = async()=>{
    const data = await fs.readFile(dataPath, 'utf8');

    const items = JSON.parse(data);

    return items;
};

export const calculateOrder = async(check)=>{
    const items = await getAllItems();
    const checkItems = [];
    let subtotal = 0;
    check.forEach(checkItem => {
        let amount = 0;
        const item = items.find(i => i.id === checkItem.id)
        
        if(!item){
            throw new Error("item not found");
        }
        amount += item.price * checkItem.quantity;
        subtotal +=amount;

            checkItems.push({
            id: item.id,
            name: item.name,
            price: Number(item.price),
            quantity: checkItem.quantity,
            amount: amount
        });
    });

    const tax= subtotal * 0.0825;
    const total = subtotal+tax;

    return {
        item: checkItems,
        subtotal: subtotal,
        tax: tax,
        total: total
    }
}

export const checkOut = async(items,cashReceived)=>{
    try{
        console.log(items);
        const checkCustomer = await calculateOrder(items)
        if(checkCustomer.total>cashReceived){
            throw new Error("Not enough cash");
        }
        checkCustomer.cashReceived = cashReceived;
        checkCustomer.change = cashReceived - checkCustomer.total  ;
        return checkCustomer;
    }catch(error){
        console.error(error)
    }
}

export const createACheck = async(checkItems,checkAmounts, employeeId, paymentMethod)=>{
    const id = crypto.randomUUID();
    const check = new checkModel(id,checkItems,checkAmounts,employeeId,paymentMethod);

    return check;
}



export const saveCheck = async(check)=>{
    const data = await fs.readFile(checkPath);
    console.log(data);
    const checks = JSON.parse(data);

    checks.push(check);
    await fs.writeFile(checkPath, JSON.stringify(checks,null,2));
};


export const printCheck = async(check)=>{
    try{
        const formatedReceipt = formatReceipt(check);

        await printReceipt(formatedReceipt);
    }catch(error){
        console.error(error);
    }
}

//    const tax = Math.round(subtotal * 0.0825);
