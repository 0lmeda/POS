export const requireEmployee = (req,res,next)=>{
    if(!req.session.employee){
        return res.redirect("/pos/passcode");
    }

    next();
}