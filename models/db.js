const mysql = require("mysql2");

//dotenv nos permite leer las variables de entorno de nuestro .env
const dotenv = require("dotenv");
dotenv.config();

// Create a connection to the database
let connection;

try {
    connection = mysql.createConnection({
        host: process.env.DBHOST,
        user: process.env.DBUSER,
        password: process.env.DBPASS,
        database: process.env.DBNAME
    });
    console.log("Successfully connected to the database.");
} catch (error) {
    console.log("Error on database connection.");
}

module.exports = connection;