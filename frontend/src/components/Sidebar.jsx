
import {
  LayoutDashboard,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Settings,
  ClipboardList,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <ClipboardList size={28} />
        <h2>ApplyTrack</h2>
      </div>

      <p className="sidebar-heading">MENU</p>

      <nav className="sidebar-nav">
        <a href="#" className="sidebar-link active">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </a>

        <a href="#" className="sidebar-link">
          <BriefcaseBusiness size={20} />
          <span>Applications</span>
        </a>

        <a href="#" className="sidebar-link">
          <ChartNoAxesCombined size={20} />
          <span>Analytics</span>
        </a>

        <a href="#" className="sidebar-link">
          <Settings size={20} />
          <span>Settings</span>
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;
