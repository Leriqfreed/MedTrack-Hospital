const mysql = require("mysql");

const db = mysql.createConnection({
    host: "localhost",
    user:"root",
    password:"",
    database:"medtrack_db"
});

db.connect(err =>{
    if(err) throw err;
    console.log("conneted to MySQL");
});

module.exports = db