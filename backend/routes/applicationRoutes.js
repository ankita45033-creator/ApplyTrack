const express = require("express");
const applicationController = require("../controllers/applicationController");
const validateObjectId = require("../middleware/validateObjectId");
const {
  validateCreate,
  validateUpdate
} = require("../middleware/validateApplication");

const router = express.Router();

router.post("/", validateCreate, applicationController.createApplication);
router.get("/", applicationController.getApplications);
router.get("/:id", validateObjectId, applicationController.getApplication);
router.patch(
  "/:id",
  validateObjectId,
  validateUpdate,
  applicationController.updateApplication
);
router.delete("/:id", validateObjectId, applicationController.deleteApplication);

module.exports = router;
