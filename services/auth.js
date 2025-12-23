const jwt = require('jsonwebtoken');

const JWT_SECRET = "supersecret123";

function generateToken(user) {
  return jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: '2h' }
  );
}

module.exports = {
  generateToken
};
