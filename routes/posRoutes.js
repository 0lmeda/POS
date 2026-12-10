import express from "express";
import passport from "passport";
import path from "node:path";
import { requireEmployee } from "../middleware/posAuth.js";
import { requireAuth } from "../middleware/auth.js";
import { checkPasscode } from "../controllers/passcodeController.js";
import { getAllItems, calculateOrder } from "../services/posOrderService.js";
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

export default router;