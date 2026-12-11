import { calculateOrder, checkOut } from "../services/posOrderService.js";
import { printCheck, createACheck, saveCheck } from "../services/posOrderService.js";



export const payOrder = async(checkItems,cashReceived,employeeId) =>{
    const checkAmounts = await checkOut(checkItems,cashReceived);

    const check = await createACheck(checkAmounts.item,checkAmounts, employeeId, 'cash');
    await saveCheck(check);

    try{
    await printCheck(check);
    }catch(error){
        console.error('printer error');
    }


    return check;
};


export const payCard = async(checkItems,employeeId)=>{
    const checkAmounts = await calculateOrder(checkItems);

    const check = await createACheck(checkAmounts.item, checkAmounts, employeeId, 'card');

    await saveCheck(check);

    await printCheck(check);
    return check;
};