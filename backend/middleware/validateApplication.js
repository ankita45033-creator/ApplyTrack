const AppError = require("../utils/AppError");

const APPROVED_FIELDS = [
  "companyName",
  "jobTitle",
  "location",
  "jobType",
  "jobLink",
  "status",
  "priority",
  "appliedDate",
  "notes"
];

const JOB_TYPES = ["Internship", "Full-time", "Part-time", "Contract"];
const STATUSES = ["Wishlist", "Applied", "Assessment", "Interview", "Offered", "Rejected"];
const PRIORITIES = ["Low", "Medium", "High"];

function rejectUnknownFields(body) {
  const unknownFields = Object.keys(body).filter(
    (field) => !APPROVED_FIELDS.includes(field)
  );

  if (unknownFields.length > 0) {
    throw new AppError(
      `Unknown field${unknownFields.length > 1 ? "s" : ""}: ${unknownFields.join(", ")}`,
      400
    );
  }
}

function validateFieldTypes(body) {
  const stringFields = [
    "companyName",
    "jobTitle",
    "location",
    "jobType",
    "jobLink",
    "status",
    "priority",
    "notes"
  ];

  for (const field of stringFields) {
    if (Object.prototype.hasOwnProperty.call(body, field) &&
        typeof body[field] !== "string") {
      throw new AppError(`${field} must be a string`, 400);
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, "companyName") &&
      body.companyName.trim() === "") {
    throw new AppError("Company name is required", 400);
  }

  if (Object.prototype.hasOwnProperty.call(body, "jobTitle") &&
      body.jobTitle.trim() === "") {
    throw new AppError("Job title is required", 400);
  }

  if (Object.prototype.hasOwnProperty.call(body, "jobType") &&
      !JOB_TYPES.includes(body.jobType)) {
    throw new AppError("Invalid job type", 400);
  }

  if (Object.prototype.hasOwnProperty.call(body, "status") &&
      !STATUSES.includes(body.status)) {
    throw new AppError("Invalid application status", 400);
  }

  if (Object.prototype.hasOwnProperty.call(body, "priority") &&
      !PRIORITIES.includes(body.priority)) {
    throw new AppError("Invalid priority", 400);
  }

  if (Object.prototype.hasOwnProperty.call(body, "appliedDate")) {
    if (typeof body.appliedDate !== "string" &&
        typeof body.appliedDate !== "number") {
      throw new AppError("Invalid applied date", 400);
    }

    if (Number.isNaN(new Date(body.appliedDate).getTime())) {
      throw new AppError("Invalid applied date", 400);
    }
  }
}

function getValidatedBody(req) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    throw new AppError("Request body must be a JSON object", 400);
  }

  return { ...req.body };
}

const validateCreate = (req, res, next) => {
  try {
    const body = getValidatedBody(req);
    rejectUnknownFields(body);
    validateFieldTypes(body);

    if (!body.companyName || typeof body.companyName !== "string") {
      throw new AppError("Company name is required", 400);
    }

    if (!body.jobTitle || typeof body.jobTitle !== "string") {
      throw new AppError("Job title is required", 400);
    }

    req.validatedBody = body;
    next();
  } catch (error) {
    next(error);
  }
};

const validateUpdate = (req, res, next) => {
  try {
    const body = getValidatedBody(req);

    if (Object.keys(body).length === 0) {
      throw new AppError("At least one field is required for update", 400);
    }

    rejectUnknownFields(body);
    validateFieldTypes(body);

    req.validatedBody = body;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  validateCreate,
  validateUpdate
};
