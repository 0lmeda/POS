import express from "express";
import passport from "passport";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", requireAuth,(req,res)=>{
    res.render("pos");
})

router.post("/login", passport.authenticate("local",{failureRedirect: "/login.html?error=1"}),(req,res)=>{
    res.redirect("pos");
});



export default router;