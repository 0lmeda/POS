export const requireAuth = (req,res,next)=>{
    if(!req.isAuthenticated()){
        return res.redirect('./html/login.html');
    }
    next();
}

export const requireAdmin = (req,res,next) =>{
    if(req.user?.role !== "admin"){
        return res.status(403).send("ADMIN ONLY");
    }
    next();
}

