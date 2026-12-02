
function validateSchema(req, res, next) {

  const { name, email, phone, role } = req.body;

  // Check data types
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof phone !== "string" ||
    typeof role !== "string"
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid input data types"
    });
  }

  // Check empty values
  if (
    name.trim() === "" ||
    email.trim() === "" ||
    phone.trim() === "" ||
    role.trim() === ""
  ) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  // Validate email format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format"
    });
  }

  // Validate phone number
  if (!/^[0-9]{10}$/.test(phone.trim())) {
    return res.status(400).json({
      success: false,
      message: "Phone number must contain 10 digits"
    });
  }

  // Validate role
  const allowedRoles = ["admin", "technician", "customer"];

  if (!allowedRoles.includes(role.trim())) {
    return res.status(400).json({
      success: false,
      message: "Invalid user role"
    });
  }

  // Validation successful
  next();
}

export default validateSchema;
