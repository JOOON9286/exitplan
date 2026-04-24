import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost", // 수정
  user: "testuser",
  password: "1234",
  database: "exit_plan",
});

export default pool;
