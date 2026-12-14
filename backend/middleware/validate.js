
const validate = (schema, source = "body") => (req, res, next) => {
  if (
    !schema ||
    typeof schema.safeParse !== "function" ||
    !["body", "params"].includes(source)
  ) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }

  try {
    const validationResult = schema.safeParse(req[source]);

    if (!validationResult.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: validationResult.error.issues.map((err) => ({
          path: err.path.join("."),
          message: err.message,
        })),
      });
    }

    req[source] = validationResult.data;
    return next();
  } catch {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export default validate;
