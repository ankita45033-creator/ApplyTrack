const Application = require("../models/Application");
const asyncHandler = require("../middleware/asyncHandler");
const AppError = require("../utils/AppError");

const createApplication = asyncHandler(async (req, res) => {
  const application = await Application.create(req.validatedBody);
  res.status(201).json(application);
});

const getApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find().sort({ createdAt: -1 });
  res.status(200).json(applications);
});

const getApplication = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  res.status(200).json(application);
});

const updateApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndUpdate(
    req.params.id,
    req.validatedBody,
    { new: true, runValidators: true }
  );

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  res.status(200).json(application);
});

const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  res.status(200).json({
    message: "Application deleted successfully",
    application
  });
});

module.exports = {
  createApplication,
  getApplications,
  getApplication,
  updateApplication,
  deleteApplication
};
