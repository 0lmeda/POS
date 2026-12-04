import passport from "passport";
import {Strategy as LocalStrategy} from "passport-local";
import { loginUser, getUserByID } from "../services/userService.js";

passport.use(new LocalStrategy(async(username,password,done) =>{
    try{
        const user = await loginUser(username,password);
        if(!user){
            return done(null,false);
        }
        return done(null,user);
    }catch(error){
        if(error.message === "invalid username or password" || error.message === "username doesn't exist"){
            return done(null, false, {
                message: "invalid username or password"
            });
        }

        return done(error);
    }
})
);

passport.serializeUser((user,done)=>{
    done(null,user.id);
})

passport.deserializeUser(async(id,done) =>{
    try{
        const user = await getUserByID(id);
        return done(null,user);
    }catch(error){
        return done(error);
    }
})