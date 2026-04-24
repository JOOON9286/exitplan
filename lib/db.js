import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "127.0.0.1", // 수정
  user: "root",
  password: "1234",
  database: "exit_plan",
});

export default pool;
