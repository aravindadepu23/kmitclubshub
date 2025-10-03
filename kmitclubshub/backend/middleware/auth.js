const jwt = require("jsonwebtoken");

const authMiddleware = (allowedRoles) => {
  return (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      console.log("No token provided");
      return res.status(401).json({ message: "No token provided" });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (!allowedRoles.includes(decoded.role)) {
        console.log("Unauthorized role:", decoded.role);
        return res.status(403).json({ message: "Unauthorized role" });
      }
      req.user = decoded; // Attach userId and role to request
      next();
    } catch (err) {
      console.error("Token verification error:", err);
      res.status(401).json({ message: "Invalid token" });
    }
  };
};

module.exports = authMiddleware;