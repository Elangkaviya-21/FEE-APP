import { useState } from "react";

const studentsData = {
  STU001: {
    name: "Kaviya",
    total: 50000,
    paid: 20000,
    history: [],
  },
  STU002: {
    name: "Dharshini",
    total: 60000,
    paid: 10000,
    history: [],
  },
};

export default function App() {
  const [studentId, setStudentId] = useState("");
  const [student, setStudent] = useState(null);

  // 🔐 LOGIN
  const handleLogin = () => {
    if (studentsData[studentId]) {
      setStudent({ ...studentsData[studentId] });
    } else {
      alert("Invalid Student ID");
    }
  };

  // 💳 PAYMENT
  const handlePayment = (amount) => {
    const balance = student.total - student.paid;

    if (balance <= 0) {
      alert("Fees already fully paid!");
      return;
    }

    if (amount > balance) {
      alert(`Only ₹${balance} remaining`);
      return;
    }

    const newPaid = student.paid + amount;

    setStudent({
      ...student,
      paid: newPaid,
      history: [...student.history, amount],
    });

    alert("Payment Successful!");
  };

  // 🚪 LOGOUT
  const handleLogout = () => {
    setStudent(null);
    setStudentId("");
  };

  // 🎓 LOGIN UI
  if (!student) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={{ marginBottom: "20px", color: "black" }}>
            🎓 Student Login
          </h2>

          <input
            style={styles.input}
            placeholder="Enter Student ID (STU001)"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <button style={styles.button} onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    );
  }

  const balance = student.total - student.paid;
  const isFullyPaid = student.paid >= student.total;

  // 📊 DASHBOARD UI
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ color: "black" }}>
          Welcome {student.name} 👋
        </h1>

        <div style={styles.feeBox}>
          <p style={{ color: "#333" }}>Total: ₹{student.total}</p>
          <p style={{ color: "#333" }}>Paid: ₹{student.paid}</p>
          <p style={{ color: "#333" }}>Balance: ₹{balance}</p>
        </div>

        <button
          style={{
            ...styles.payBtn,
            background: isFullyPaid ? "gray" : "#28a745",
            cursor: isFullyPaid ? "not-allowed" : "pointer",
          }}
          onClick={() => handlePayment(5000)}
          disabled={isFullyPaid}
        >
          {isFullyPaid ? "Fully Paid ✅" : "Pay ₹5000"}
        </button>

        <h3 style={{ color: "black" }}>📜 Payment History</h3>

        <ul style={{ textAlign: "left", color: "#333" }}>
          {student.history.length === 0 ? (
            <p>No payments yet</p>
          ) : (
            student.history.map((amt, i) => (
              <li key={i}>Paid ₹{amt}</li>
            ))
          )}
        </ul>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

// 🎨 STYLES
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #667eea, #764ba2)",
    fontFamily: "Arial",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
  },
  input: {
    padding: "10px",
    width: "100%",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #0e0d0d",
  },
  button: {
    padding: "10px",
    width: "100%",
    background: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  feeBox: {
    background: "#f5f5f5",
    padding: "10px",
    borderRadius: "10px",
    margin: "15px 0",
  },
  payBtn: {
    padding: "10px",
    width: "100%",
    color: "white",
    border: "none",
    borderRadius: "8px",
    marginBottom: "15px",
  },
  logoutBtn: {
    padding: "8px",
    width: "100%",
    background: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};