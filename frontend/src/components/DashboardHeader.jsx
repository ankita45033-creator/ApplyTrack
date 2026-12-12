
import {
  Search,
  Bell,
  Plus,
  UserCircle,
} from "lucide-react";

function DashboardHeader({ onAddClick }) {
  return (
    <header className="dashboard-header">

      <div className="header-welcome">
        <h1>Welcome Back!</h1>
        <p>Track and manage all your job applications.</p>
      </div>

      <div className="header-actions">

        <div className="header-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search applications..."
          />
        </div>

        <button
          className="notification-button"
          type="button"
        >
          <Bell size={20} />
        </button>

        <div className="user-profile">
          <UserCircle size={30} />
          <span>My Profile</span>
        </div>

        <button
          className="add-application-button"
          type="button"
          onClick={onAddClick}
        >
          <Plus size={18} />
          Add Application
        </button>

      </div>
    </header>
  );
}

export default DashboardHeader;
