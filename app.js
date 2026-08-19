const express = require("express");
const ExpressError = require("./ExpressError");
const app = express();

const checkToken = (req, res, next) => {
    let {token} = req.query;
    if(token === "giveaccess"){
        return next();
    }
    // res.send("Access Denied!!!");
    // throw new Error("Access Denied!!!");
    throw new ExpressError(401, "ACCESS DENIED!");
};

app.get("/api", checkToken, (req, res) => {
    res.send("data");
});

app.get("/", (req, res) => {
    res.send("Hii, I am root");
});

app.get("/random", (req, res) => {
    res.send("This is a Random page.");
});


app.get("/err", (req, res) => {
    abcd = abcd;
});

app.get("/admin", (req, res) => {
    throw new ExpressError(403, "Access to Admin is forbidden!");
});

// error middleware
// app.use((req, res) => {
//     res.status(404).send("Page not Found!");
// });

app.use((err, req, res, next) => {
    // console.log("-----Error-----");
    let {status = 500, message = "default error msg"} = err;
    res.status(status).send(message);
});

app.listen(8080, ()=> {
    console.log("listening on port : 8080");
});
