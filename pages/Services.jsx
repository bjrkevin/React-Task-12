import { Link, Outlet } from "react-router-dom";

export default function Services() {
  return (
    <div>
      <h2>Services Page</h2>

      <div className="subnav">
        <Link to="web">Web Development</Link> <br />
        <Link to="app">App Development</Link> <br />
        <Link to="uiux">UI/UX</Link>
      </div>

      <Outlet />
    </div>
  );
}