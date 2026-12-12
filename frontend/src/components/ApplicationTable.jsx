
import { Pencil, Trash2 } from "lucide-react";

function ApplicationTable({
  applications,
  onEdit,
  onDelete,
  loading,
}) {
  if (loading) {
    return <p>Loading applications...</p>;
  }

  return (
    <div className="application-table-container">
      <table className="application-table">

        <thead>
          <tr>
            <th>Company</th>
            <th>Job Title</th>
            <th>Location</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {applications.length === 0 ? (
            <tr>
              <td colSpan="6">
                No applications found.
              </td>
            </tr>
          ) : (
            applications.map((application) => (
              <tr key={application._id}>
                <td>{application.companyName}</td>
                <td>{application.jobTitle}</td>
                <td>{application.location || "N/A"}</td>
                <td>
                  <span className={`status-badge ${application.status.toLowerCase()}`}>
                    {application.status}
                  </span>
                </td>
                <td>{application.priority}</td>
                <td>
                  <button
                    onClick={() => onEdit(application)}
                    title="Edit application"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => onDelete(application._id)}
                    title="Delete application"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  );
}

export default ApplicationTable;
