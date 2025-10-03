import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false); // State for loading
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    
    // Basic validation
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store authentication data
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        localStorage.setItem("studentName", data.studentName || email.split('@')[0]);
        
        // Redirect based on role - these paths should match your route definitions
        switch (data.role) {
          case "student":
            navigate("/dashboard");
            break;
          case "clubhead":
            navigate("/clubhead/dashboard");
            break;
          case "admin":
            navigate("/admin/dashboard");
            break;
          default:
            setError("Unauthorized access");
            console.error("Unexpected role:", data.role);
        }
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      console.error("Network error:", err); // Debug: Log network error
      setError("Network error, please try again");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#fff",
        fontFamily: "Arial, sans-serif",
        color: "#333",
        textAlign: "center",
        boxSizing: "border-box",
      }}
    >
      {/* Logo */}
      <img
        src="/src/assets/logo.png" // Backend: Ensure logo path is correct in your project
        alt="Logo"
        style={{
          width: "300px",
          marginBottom: "0px",
          boxSizing: "border-box",
        }}
      />

      <h2 style={{ marginBottom: "30px", color: "#333" }}>Login</h2>

      {error && (
        <div style={{
          color: 'red',
          marginBottom: '15px',
          padding: '10px',
          borderRadius: '5px',
          backgroundColor: '#ffebee',
          maxWidth: '350px',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          {error}
        </div>
      )}

      <form 
        onSubmit={handleLogin} 
        style={{ 
          display: "flex", 
          flexDirection: "column", 
          alignItems: "center",
          width: '100%',
          maxWidth: '350px'
        }}
      >
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value.trim())}
          disabled={isLoading}
          required
          style={{
            width: "100%",
            padding: "12px 15px",
            margin: "10px 0",
            borderRadius: "5px",
            border: `1px solid ${error ? 'red' : '#ccc'}`,
            fontSize: '16px',
            boxSizing: 'border-box',
            outline: "none",
            background: "#fafafa",
            color: "#333"
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          required
          style={{
            width: "100%",
            padding: "12px 15px",
            margin: "10px 0 20px",
            borderRadius: "5px",
            border: `1px solid ${error ? 'red' : '#ccc'}`,
            fontSize: '16px',
            boxSizing: 'border-box',
            outline: "none",
            background: "#fafafa",
            color: "#333"
          }}
        />
        <button
          type="submit"
          disabled={isLoading}
          style={{
            width: "350px",
            padding: "12px",
            margin: "10px 0",
            borderRadius: "5px",
            border: "none",
            background: isLoading ? "#666" : "#000", // Gray when loading
            color: "#fff",
            fontWeight: "bold",
            cursor: isLoading ? "not-allowed" : "pointer",
            transition: "background 0.3s",
            boxSizing: "border-box",
          }}
          onMouseOver={(e) => !isLoading && (e.target.style.background = "#333")}
          onMouseOut={(e) => !isLoading && (e.target.style.background = "#000")}
          // Consider using CSS :hover for better performance
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </form>

      {error && (
        <p style={{ color: "#d32f2f", margin: "10px 0", fontSize: "14px" }}>
          {error}
        </p>
      )}

    </div>
  );
}