function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePassword(password) {
  return password && password.length >= 6;
}

function validateRequired(...fields) {
  return fields.every((f) => f && String(f).trim().length > 0);
}

function sanitizeString(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>\"']/g, '');
}

module.exports = {
  validateEmail,
  validatePassword,
  validateRequired,
  sanitizeString,
};
