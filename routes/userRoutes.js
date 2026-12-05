import express from "express";
import passport from "passport";
import { requireAuth } from "../middleware/auth.js";
import path from "node:path";

const router = express.Router();

router.get("/", requireAuth,(req,res)=>{
    res.sendFile(path.join(import.meta.dirname, "..", "public", "/html/passcode.html"));
})

router.post("/login", passport.authenticate("local",{failureRedirect: "/login.html?error=1"}),(req,res)=>{
    res.redirect("/");
});


// router.post('/passcode',requireAuth, (req,res)=>{
//     const {passcode} = req.body;

// });

export default router;