
import { Outlet, Link } from "react-router-dom";
import { LuNotebookPen } from "react-icons/lu";
import { MdDashboard } from "react-icons/md";
import { FaTasks } from "react-icons/fa";

export default function Layout() {
    return (
        <>
            <div>
                <nav className="navbar fixed-top">
                    <div>
                        <Link to="/" className="nav_links"><LuNotebookPen/> Task Tracker</Link>
                    </div>
                    <div>

                        <Link to="/" className="nav_links"><MdDashboard/> Home</Link>
                        <Link to="/tasks" className="nav_links"><FaTasks/> Tasks</Link>
                    </div>

                </nav>
                <div style={{ paddingTop: "56px" }}></div>
            </div>
            <Outlet />
        </>
    )
}