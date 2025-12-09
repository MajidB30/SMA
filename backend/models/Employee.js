import pool from "../config/db.js";

class Employee {
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS employees (
        id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

        full_name VARCHAR(120) NOT NULL,
        job_title VARCHAR(80),
        department VARCHAR(80),
        employee_code VARCHAR(50),

        gender VARCHAR(10),
        status VARCHAR(20),

        location VARCHAR(80),
        phone VARCHAR(20),
        email VARCHAR(120),

        hire_date DATE,
        salary NUMERIC(10, 2),

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await pool.query(query);
    console.log("✅ Table 'employees' is ready");
  }

  static async alterTable() {
    // Add new columns here
    const query = `
      ALTER TABLE employees
      ADD COLUMN IF NOT EXISTS full_name_en VARCHAR(150),
      ADD COLUMN IF NOT EXISTS full_name_ar VARCHAR(150),
      ADD COLUMN IF NOT EXISTS position_en VARCHAR(150),
      ADD COLUMN IF NOT EXISTS position_ar VARCHAR(150),
      ADD COLUMN IF NOT EXISTS contract_end_date DATE,
      ADD COLUMN IF NOT EXISTS nationality VARCHAR(100),
      ADD COLUMN IF NOT EXISTS passport_number VARCHAR(50),
      ADD COLUMN IF NOT EXISTS iqama_number VARCHAR(50),
      ADD COLUMN IF NOT EXISTS employee_id  VARCHAR(20);
    `;
    await pool.query(query);
    console.log("🔧 Table 'employees' has been updated with new columns");
  }


 static async insertEmployee(data) {
  const {
    employee_id,
    department,
    associated_contract,
    status,
    location,
    phone,
    email,
    hire_date,
    salary,
    full_name_en,
    full_name_ar,
    position_en,
    position_ar,
    contract_end_date,
    nationality,
    passport_number,
    iqama_number,
  } = data;

  const query = `
    INSERT INTO employees (
      employee_id,
      department,
      associated_contract,
      status,
      location,
      phone,
      email,
      hire_date,
      salary,
      full_name_en,
      full_name_ar,
      position_en,
      position_ar,
      contract_end_date,
      nationality,
      passport_number,
      iqama_number
    )
    VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,
      $10,$11,$12,$13,$14,$15,$16,$17
    )
    RETURNING *;
  `;

  const values = [
    employee_id,
    department,
    associated_contract,
    status,
    location,
    phone,
    email,
    hire_date,
    salary,
    full_name_en,
    full_name_ar,
    position_en,
    position_ar,
    contract_end_date,
    nationality,
    passport_number,
    iqama_number,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
}


static getAllEmployees = async () => {
  const query = "SELECT * FROM employees";
  const result = await pool.query(query);
  return result.rows;
}

  

  static async deleteEmployee(employee_id) {
    const query = "DELETE FROM employees WHERE id = $1";
    const values = [employee_id];
    await pool.query(query, values);
  }

}

export default Employee;
