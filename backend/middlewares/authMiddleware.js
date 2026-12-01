const jwt = require('jsonwebtoken');

const authMiddleware = (roleRequis) => {
  return (req, res, next) => {

    // 1. Header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ error: 'No authorization header' });
    }

    // 2. Token extraction
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    try {
      // 3. Verify token
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      // 4. Attach user
      req.user = {
  id: decoded.id || decoded._id,
  role: decoded.role
};

      // 5. Role check
      if (roleRequis) {
        if (Array.isArray(roleRequis)) {
          if (!roleRequis.includes(req.user.role)) {
            return res.status(403).json({
              error: `Forbidden. Required roles: ${roleRequis.join(', ')}`
            });
          }
        } else {
          if (req.user.role !== roleRequis) {
            return res.status(403).json({
              error: `Forbidden. Required role: ${roleRequis}`
            });
          }
        }
      }

      next();

    } catch (err) {
      return res.status(401).json({
        error: 'Invalid or expired token'
      });
    }
  };
};

module.exports = authMiddleware;