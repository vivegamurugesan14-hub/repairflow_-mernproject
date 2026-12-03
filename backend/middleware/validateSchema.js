
const validateSchema = (req, res, next) => {
  const allowedFields = ["name", "email", "phone", "role"];

  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: "Invalid request body",
    });
  }

  // Reject unexpected fields
  const unexpectedFields = Object.keys(req.body).filter(
    (field) => !allowedFields.includes(field)
  );

  if (unexpectedFields.length) {
    return res.status(400).json({
      success: false,
      message: "Unexpected fields: " + unexpectedFields.join(", "),
    });
  }

  const { name, email, phone, role } = req.body;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof phone !== "string" ||
    typeof role !== "string"
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid input types",
    });
  }

  // Sanitize input
  const cleanName = name.trim().replace(/\s+/g, " ");
  const cleanEmail = email.trim().toLowerCase();
  const cleanPhone = phone.trim();
  const cleanRole = role.trim().toLowerCase();

  if (!cleanName || !cleanEmail || !cleanPhone || !cleanRole) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  if (cleanName.length < 2 || cleanName.length > 60) {
    return res.status(400).json({
      success: false,
      message: "Name must contain 2 to 60 characters",
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  if (!/^[0-9]{10}$/.test(cleanPhone)) {
    return res.status(400).json({
      success: false,
      message: "Phone must contain 10 digits",
    });
  }

  if (!["admin", "technician", "customer"].includes(cleanRole)) {
    return res.status(400).json({
      success: false,
      message: "Invalid user role",
    });
  }

  req.body = {
    name: cleanName,
    email: cleanEmail,
    phone: cleanPhone,
    role: cleanRole,
  };

  next();
};

export default validateSchema;
