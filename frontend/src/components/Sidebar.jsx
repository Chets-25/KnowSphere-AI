import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside>
      <h3>Menu</h3>

      <ul>
        <li>
          <NavLink to="/">Dashboard</NavLink>
        </li>

        <li>
          <NavLink to="/documents">Documents</NavLink>
        </li>

        <li>
          <NavLink to="/research">AI Research Chat</NavLink>
        </li>

        <li>
          <NavLink to="/history">Chat History</NavLink>
        </li>

        <li>
          <NavLink to="/settings">Settings</NavLink>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
