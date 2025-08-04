import mysql from "mysql2";

import dotenv from "dotenv";
dotenv.config();

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
});
//   .promise();

pool.query(`select * from tbl_customer`, function (err, result, fields) {
  if (err) {
    return console.log(err);
  }
  return console.log(result);
});
