
import express from "express";

const app = express();
const PORT = 5000;

let employees = [
    { id: 1, name: "Anil Kumar", department: "HR", designation: "Manager", salary: 55000, leavesLeft: 12 },
    { id: 2, name: "Pooja Sharma", department: "IT", designation: "Developer", salary: 60000, leavesLeft: 8 },
    { id: 3, name: "Rahul Verma", department: "IT", designation: "Tester", salary: 45000, leavesLeft: 0 },
    { id: 4, name: "Sneha Nair", department: "Finance", designation: "Accountant", salary: 48000, leavesLeft: 5 },
    { id: 5, name: "Karan Malhotra", department: "HR", designation: "Executive", salary: 35000, leavesLeft: 10 }
];

// Logging middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// JSON middleware
app.use(express.json());

// Q1: Home page
app.get("/", (req, res) => {
    res.status(200).send(`
        <h1>Welcome to ABC Company</h1>
        <p>Employee Directory Application</p>
    `);
});

// Q1: Contact page
app.get("/contact", (req, res) => {
    res.status(200).send(`
        <h1>Contact ABC Company</h1>
        <p>Office Address: Ghaziabad, Uttar Pradesh</p>
        <p>Working Hours: Monday to Friday, 9 AM - 5 PM</p>
    `);
});

// Q2: Get all employees / filter department
app.get("/employees", (req, res) => {
    let result = employees;

    if (req.query.department) {
        result = employees.filter(
            e => e.department.toLowerCase() ===
                 req.query.department.toLowerCase()
        );
    }

    res.status(200).json(result);
});

// Q2: Get employee by ID
app.get("/employees/:id", (req, res) => {
    const employee = employees.find(
        e => e.id === Number(req.params.id)
    );

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.status(200).json(employee);
});

// Q3: Add employee
app.post("/employees", (req, res) => {
    const { id, name, department, designation, salary, leavesLeft } = req.body;

    if (
        id === undefined || !name || !department ||
        !designation || salary === undefined ||
        leavesLeft === undefined
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (
        !Number.isInteger(Number(id)) || Number(id) <= 0 ||
        typeof salary !== "number" || salary <= 0 ||
        !Number.isInteger(leavesLeft) || leavesLeft < 0
    ) {
        return res.status(400).json({
            message: "Invalid employee details"
        });
    }

    if (employees.some(e => e.id === Number(id))) {
        return res.status(409).json({
            message: "Employee ID already exists"
        });
    }

    const employee = {
        id: Number(id),
        name,
        department,
        designation,
        salary,
        leavesLeft
    };

    employees.push(employee);

    res.status(201).json({
        message: "Employee added successfully",
        employee
    });
});

// Q3: Update employee
app.put("/employees/:id", (req, res) => {
    const id = Number(req.params.id);
    const employee = employees.find(e => e.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const { id: ignoredId, ...updates } = req.body;

    Object.assign(employee, updates);
    employee.id = id;

    res.status(200).json({
        message: "Employee updated successfully",
        employee
    });
});

// Q3: Delete employee
app.delete("/employees/:id", (req, res) => {
    const index = employees.findIndex(
        e => e.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const deleted = employees.splice(index, 1)[0];

    res.status(200).json({
        message: "Employee deleted successfully",
        deleted
    });
});

// Invalid JSON and other errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON"
        });
    }

    console.error(err);
    res.status(500).json({
        message: "Internal server error"
    });
});

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
