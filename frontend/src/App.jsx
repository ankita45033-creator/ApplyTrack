
import { useState, useEffect, useMemo } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import DashboardHeader from "./components/DashboardHeader";
import StatCard from "./components/StatCard";
import ApplicationFilters from "./components/ApplicationFilters";
import ApplicationTable from "./components/ApplicationTable";
import ApplicationModal from "./components/ApplicationModal";

import {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
} from "./services/applicationApi";

import {
  BriefcaseBusiness,
  Send,
  Users,
  Trophy,
} from "lucide-react";

// Default form values
const initialFormData = {
  companyName: "",
  jobTitle: "",
  location: "",
  jobType: "Internship",
  jobLink: "",
  status: "Wishlist",
  priority: "Medium",
  appliedDate: "",
  notes: "",
};

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [editingId, setEditingId] = useState(null);

  // Fetch applications from backend
  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getApplications();

      const records = Array.isArray(response)
        ? response
        : response.applications || response.data || [];

      setApplications(records);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load applications. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load applications when component starts
  useEffect(() => {
    fetchApplications();
  }, []);

  // Search and filter applications
  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        application.companyName?.toLowerCase().includes(search) ||
        application.jobTitle?.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, searchTerm, statusFilter]);

  // Calculate dashboard statistics
  const totalApplications = applications.length;

  const appliedCount = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const interviewCount = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const offerCount = applications.filter(
    (app) => app.status === "Offered"
  ).length;

  // Open form for adding an application
  const handleAdd = () => {
    setEditingId(null);
    setFormData({ ...initialFormData });
    setIsModalOpen(true);
  };

  // Open form for editing an application
  // Only copy fields that belong to the application form
  const handleEdit = (application) => {
    setEditingId(application._id);

    setFormData({
      companyName: application.companyName || "",
      jobTitle: application.jobTitle || "",
      location: application.location || "",
      jobType: application.jobType || "Internship",
      jobLink: application.jobLink || "",
      status: application.status || "Wishlist",
      priority: application.priority || "Medium",
      appliedDate: application.appliedDate
        ? new Date(application.appliedDate).toISOString().split("T")[0]
        : "",
      notes: application.notes || "",
    });

    setIsModalOpen(true);
  };

  // Save or update application
  const handleSubmit = async () => {
    try {
      setError("");

      const payload = {
        ...formData,
        companyName: formData.companyName.trim(),
        jobTitle: formData.jobTitle.trim(),
      };

      if (!payload.appliedDate) {
        delete payload.appliedDate;
      }

      if (editingId) {
        await updateApplication(editingId, payload);
      } else {
        await addApplication(payload);
      }

      setIsModalOpen(false);
      setEditingId(null);
      setFormData({ ...initialFormData });

      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save application. Please try again."
      );
    }
  };

  // Delete application
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteApplication(id);
      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete application."
      );
    }
  };

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <DashboardHeader onAddClick={handleAdd} />

        <div className="dashboard-content">
          <div className="dashboard-title">
            <div>
              <h2>Dashboard Overview</h2>
              <p>
                Here's an overview of your job search progress.
              </p>
            </div>

            <button
              className="add-application-button"
              onClick={handleAdd}
            >
              + Add Application
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          {/* Statistics Cards */}
          <div className="stats-grid">
            <StatCard
              title="Total Applications"
              value={totalApplications}
              icon={<BriefcaseBusiness size={22} />}
              color="blue"
              description="All job applications"
            />

            <StatCard
              title="Applied"
              value={appliedCount}
              icon={<Send size={22} />}
              color="purple"
              description="Applications submitted"
            />

            <StatCard
              title="Interviews"
              value={interviewCount}
              icon={<Users size={22} />}
              color="orange"
              description="Interview opportunities"
            />

            <StatCard
              title="Offers"
              value={offerCount}
              icon={<Trophy size={22} />}
              color="green"
              description="Job offers received"
            />
          </div>

          {/* Applications Section */}
          <section className="applications-section">
            <div className="section-heading">
              <div>
                <h2>My Applications</h2>
                <p>
                  Manage and track your job applications.
                </p>
              </div>
            </div>

            <ApplicationFilters
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
            />

            <ApplicationTable
              applications={filteredApplications}
              onEdit={handleEdit}
              onDelete={handleDelete}
              loading={loading}
            />
          </section>
        </div>
      </main>

      {/* Add / Edit Application Modal */}
      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        editingId={editingId}
      />
    </div>
  );
}

export default App;
