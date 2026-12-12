
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },

    jobTitle: {
      type: String,
      required: [true, "Job title is required"],
      trim: true
    },

    location: {
      type: String,
      trim: true,
      default: ""
    },

    jobType: {
      type: String,
      enum: ["Internship", "Full-time", "Part-time", "Contract"],
      default: "Internship"
    },

    jobLink: {
      type: String,
      trim: true,
      default: ""
    },

    status: {
      type: String,
      enum: [
        "Wishlist",
        "Applied",
        "Assessment",
        "Interview",
        "Offered",
        "Rejected"
      ],
      default: "Applied"
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium"
    },

    appliedDate: {
      type: Date,
      default: Date.now
    },

    notes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Application", applicationSchema);
