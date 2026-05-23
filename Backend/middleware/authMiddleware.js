const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "No token provided",
      });
    }

    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Invalid token format",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.admin = decoded;

    next();   // 🔥 THIS is critical
  } catch (error) {
    console.error("AUTH ERROR:", error);
    return res.status(401).json({
      message: "Unauthorized",
      error: error.message,
    });
  }
};

module.exports = auth;