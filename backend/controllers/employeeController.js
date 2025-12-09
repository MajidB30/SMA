import Employee from '../models/Employee.js';

export const createEmployee = async (req, res) => {
  try {
    const employeeData = req.body; // all fields come here

    const created = await Employee.insertEmployee(employeeData);

    res.status(201).json({ message: "Employee created", data: created });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating employee" });
  }
};


export const getEmployees = async (req, res) => {
    try {
    const employees = await Employee.getAllEmployees();

    res.status(200).json({ message: "Employees retrieved", data: employees });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error retrieving employees" });
  }
}


export const deleteEmployee = async (req, res) => {
    try {
    const { id } = req.params;

    const deleted = await Employee.deleteEmployee(id);

    res.status(200).json({ message: "Employee deleted", data: deleted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting employee" });
  }
}


