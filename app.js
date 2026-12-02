const express= require("express");
const path = require("path");

const db = require("./database");

const app = express();


app.use(express.static("public"));


app.set("view engine","ejs");

//body persa allow the server to extract the Data from form
//body persa is require whenever there is form
app.use(express.urlencoded({extended: true}));


app.get("/", function(req, res){
//res.sendFile(path.join(__dirname, "public","login.html"));
res.render("register");
});

app.get("/login", function(req, res) {

    res.render("login");

});

app.get("/exam", function(req, res) {

    res.render("exam");

});


app.post("/login", function(req, res) {

    var email = req.body.email;
    var password = req.body.password;


    const sql = `
        SELECT * FROM students
        WHERE email = ? AND password = ?
    `;


    db.execute(sql, [
        email,
        password

    ], function(error, students) {

        if (error) {

            console.log(error);

            return res.send("Login failed");

        }


        // CHECK LOGIN DETAILS

        if (students.length === 0) {

            return res.render("login", {

                message: "Invalid email or password"

            });

        }


        // GET STUDENT DETAILS

        var student = students[0];


        // DISPLAY DASHBOARD DIRECTLY

        res.render("dashboard", {

            student: student

        });

    });

});

app.get("/register", function(req, res){

res.render("register");
});


app.post("/register", function(req, res) {

    var fullname = req.body.fullname;
    var email = req.body.email;
    var phone = req.body.phone;
    var course = req.body.course;
    var password = req.body.password;


    const sql = `
        INSERT INTO students
        (fullname, email, phone, course, password)
        VALUES (?, ?, ?, ?, ?)
    `;


    db.execute(sql, [
        fullname,
        email,
        phone,
        course,
        password

    ], function(error, result) {

        if (error) {

            console.log(error);

            return res.send("Registration failed");

        }

        res.redirect("/login");

    });

});






app.post("/login", function(req, res){

    var email=req.body.email;
    var password=req.body.password;
    const sql = `
            INSERT INTO students
            (email, password)

            VALUES (?, ?)
        `;

        db.execute(sql, [
            email,
            password

        ]);
});

app.listen(4000,()=>{
    console.log("-----------------");

    console.log("student portal started");

    console.log(" server is running on http://localhost:4000");
    console.log("________________________");
});