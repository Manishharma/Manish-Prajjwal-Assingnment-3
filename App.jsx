import React, { useState } from "react";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [name, setName] = useState("");
  const [role, setRole] = useState("Employee");
  const [employees, setEmployees] = useState([]);

  // LOGIN
  const login = () => {
    if (name.trim() === "") return;
    setUser({ name, role });
    setName("");
  };

  const logout = () => setUser(null);

  const addEmployee = () => {
    if (name === "") return;
    setEmployees([...employees, { id: Date.now(), name, role }]);
    setName("");
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((e) => e.id !== id));
  };

  // LOGIN PAGE
  if (!user) {
    return (
      <div style={styles.loginPage}>
        <div style={styles.card}>
          <h1>EMS Login</h1>

          <img
            src="https://cdn-icons-png.flaticon.com/512/1995/1995574.png"
            style={styles.avatar}
          />

          <input
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={styles.input}
          >
            <option>Admin</option>
            <option>HR</option>
            <option>Manager</option>
            <option>Employee</option>
          </select>

          <button onClick={login} style={styles.button}>
            Login
          </button>
        </div>
      </div>
    );
  }

  // MAIN UI
  return (
    <div style={styles.container}>
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2>EMS</h2>
        <p onClick={() => setPage("dashboard")}>Dashboard</p>
        <p onClick={() => setPage("employees")}>Employees</p>
        <p onClick={() => setPage("attendance")}>Attendance</p>
        <p onClick={() => setPage("leaves")}>Leaves</p>
        <p onClick={() => setPage("reports")}>Reports</p>
        <p onClick={() => setPage("about")}>About EMS</p>
        <button onClick={logout} style={styles.logout}>Logout</button>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        <h2>Welcome {user.name} ({user.role})</h2>

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <div>
            <div style={styles.cards}>
              <div style={styles.statCard}>Total Employees: {employees.length}</div>
              <div style={styles.statCard}>Leaves Today: 2</div>
              <div style={styles.statCard}>Attendance: 90%</div>
            </div>

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              style={styles.image}
            />
          </div>
        )}

        {/* EMPLOYEES */}
        {page === "employees" && (
          <div>
            {user.role === "Admin" && (
              <div style={styles.card}>
                <h3>Add Employee</h3>
                <input
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={styles.input}
                />
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={styles.input}
                >
                  <option>Admin</option>
                  <option>HR</option>
                  <option>Manager</option>
                  <option>Employee</option>
                </select>
                <button onClick={addEmployee} style={styles.button}>
                  Add
                </button>
              </div>
            )}

            {employees.map((emp) => (
              <div key={emp.id} style={styles.row}>
                {emp.name} - {emp.role}
                {user.role === "Admin" && (
                  <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* OTHER SECTIONS */}
        {page === "attendance" && <p>Attendance tracking module</p>}
        {page === "leaves" && <p>Leave management module</p>}
        {page === "reports" && <p>Reports & analytics module</p>}

        {/* ABOUT EMS */}
        {page === "about" && (
          <div style={styles.card}>
            <h3>How System Works</h3>
            <p>User logs in → system checks role → loads UI → actions performed → data stored</p>

            <h3>Features</h3>
            <ul>
              <li>Employee Profiles</li>
              <li>Attendance Tracking</li>
              <li>Leave Management</li>
              <li>Payroll System</li>
              <li>Reports & Analytics</li>
            </ul>

            <h3>UI / UX</h3>
            <p>Clean design, simple navigation, fast actions, mobile friendly</p>

            <h3>Structure</h3>
            <p>Frontend: React | Backend: Node | Database: MongoDB</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* STYLES */
const styles = {
  loginPage: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
  },
  container: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial",
  },
  sidebar: {
    width: "200px",
    background: "#222",
    color: "white",
    padding: "20px",
  },
  content: {
    flex: 1,
    padding: "20px",
    background: "#f4f6f8",
  },
  card: {
    background: "white",
    padding: "15px",
    margin: "10px 0",
    borderRadius: "10px",
  },
  input: {
    display: "block",
    margin: "10px 0",
    padding: "8px",
    width: "100%",
  },
  button: {
    padding: "10px",
    background: "green",
    color: "white",
    border: "none",
  },
  row: {
    background: "white",
    margin: "5px 0",
    padding: "10px",
    display: "flex",
    justifyContent: "space-between",
  },
  logout: {
    marginTop: "20px",
    padding: "8px",
  },
  cards: {
    display: "flex",
    gap: "10px",
  },
  statCard: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
  },
  avatar: {
    width: "80px",
    animation: "float 3s infinite",
  },
  image: {
    width: "120px",
    marginTop: "20px",
  },
};