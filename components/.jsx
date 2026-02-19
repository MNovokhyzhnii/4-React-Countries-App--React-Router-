import { NavLink } from "react-router-dom";

export default function Menu() {
  return (
    <nav>
      <NavLink
        to="/"
        style={({ isActive }) => ({
          textDecoration: "none",
          fontWeight: isActive ? 700 : 400,
        })}
      >
        Home
      </NavLink>
    </nav>
  );
}
