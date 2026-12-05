import express from "express";
import path from "node:path";
import session from "express-session";
import passport from "passport";
import userRoutes from "./routes/userRoutes.js"
import posRoutes from "./routes/posRoutes.js"
import "./middleware/passportConfig.js"
const app = express();

const port = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(import.meta.dirname,"views"));

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(import.meta.dirname, "public")));

app.use(session({
    secret: "random",
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

app.use((req,res,next)=>{
    res.locals.user = req.user;
    next();
})

app.get("/.well-known/appspecific/com.chrome.devtools.json", (req, res) => {
    res.status(204).end();
});

app.use("/",userRoutes);

app.use("/", posRoutes);

app.listen(port, ()=>{
    console.log("Listeing at "+port);
})