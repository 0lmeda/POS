import express from "express";
import passport from "passport";
import path from "node:path";
import { requireEmployee } from "../middleware/posAuth.js";
import { requireAuth } from "../middleware/auth.js";
import { checkPasscode } from "../controllers/passcodeController.js";
import { getAllItems, calculateOrder } from "../services/posOrderService.js";
import { payOrder, payCard } from "../controllers/posOrderController.js";
const router = express.Router();

router.get("/pos", requireAuth,(req,res)=>{
    res.sendFile(path.join(import.meta.dirname, "..", "public", "/html/passcode.html"));
});

router.post("/passcode", checkPasscode);

router.get("/dashboard", requireAuth, requireEmployee, (req,res) =>{
    console.log(req.session.employee);
    res.render("dashboard", {
        employee: req.session.employee
    });

});



router.get("/order", requireAuth,requireEmployee, async (req,res, next) =>{
    try{
        const items = await getAllItems();
        res.render("order", {items});
    }catch(error){
        next(error);
    }

        
});

router.post("/calculate", requireAuth, requireEmployee, async(req,res,next)=>{

    try{
        const {items} = req.body;

        const result = await calculateOrder(items);
        res.json(result);
    }catch(error){
        console.log(error);
    }
});


router.post('/checkout', requireAuth,requireEmployee, async(req,res,next)=>{
        const {items, paymentMethod, cashReceived}=req.body;
        const employeeId = req.session.employee.id;
        if(paymentMethod === 'cash'){
            try{



                // const price = await calculateOrder(items);
                
                const payment = await payOrder(items,cashReceived, employeeId);

                return res.status(200).json(payment);
            }catch(error){
                console.error(error);
            }
        }else{
            const payment = await payCard(items,employeeId);

            return res.status(200).json(payment);
        }

});

export default router;