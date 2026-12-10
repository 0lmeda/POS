import fs from "node:fs/promises";
import path from "node:path"

const dataPath = path.join(import.meta.dirname, "..", "data", "items.json");


export const getAllItems = async()=>{
    const data = await fs.readFile(dataPath, 'utf8');

    const items = JSON.parse(data);

    return items;
};

export const calculateOrder = async(check)=>{
    const items = await getAllItems();
    let subtotal = 0;
    check.forEach(checkItem => {
        const item = items.find(i => i.id === checkItem.id)
        if(!item){
            throw new Error("item not found");
        }
        subtotal += item.price * checkItem.quantity;
        
    });

    const tax= subtotal * 0.0825;
    const total = subtotal+tax;

    return {
        subtotal: subtotal,
        tax: tax,
        total: total
    }
}

//    const tax = Math.round(subtotal * 0.0825);
