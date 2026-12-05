import express from "express";
import passport from "passport";
import path from "node:path";
import { requireEmployee } from "../middleware/posAuth.js";
import { requireAuth } from "../middleware/auth.js";
import { checkPasscode } from "../controllers/passcodeController.js";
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
export default router;