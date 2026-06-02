const { decodeToken } = require("../utility/tokenHelper");

module.exports = (req, res, next) => {
  try {
    let token = req.cookies["token"];

    if (!token) {
      return res.status(401).json({
        status: false,
        message: "Token not found. Please login first.",
      });
    }

    let decoded = decodeToken(token);

    if (decoded === null) {
      return res.status(401).json({
        status: false,
        message: "Invalid token.",
      });
    } else {
      req.headers.email = decoded.email;
      req.headers._id = decoded._id;
      next();
    }
  } catch (error) {
    return res.status(401).json({
      status: false,
      message: "Authentication error: " + error.message,
    });
  }
};
