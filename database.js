const mysql = require("mysql2");

const db = mysql.createPool({

    host: "localhost",
    user: "root",
    password: "",
    database: "suresuccess"

});

console.log("MySQL Database Connected!");

module.exports = db;