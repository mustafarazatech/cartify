import React from "react";
import { NavLink } from "react-router-dom";
import useCart from "../../store/context/CartContext";

const Navbar = () => {
  const { cart } = useCart();

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm border-bottom sticky-top">
      <div className="container py-2">

        {/* Brand */}
        <NavLink
          className="navbar-brand fw-bold fs-3 text-dark"
          to="/"
        >
          🛍️ Cartify
        </NavLink>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">

            {/* Home */}
            <li className="nav-item mx-2">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link fw-semibold text-primary"
                    : "nav-link text-dark"
                }
              >
                Home
              </NavLink>
            </li>

            {/* Cart */}
            <li className="nav-item mx-2 position-relative">
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link fw-semibold text-primary position-relative"
                    : "nav-link text-dark position-relative"
                }
              >
                🛒 Cart

                {/* Badge */}
                {cart.length > 0 && (
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                    style={{ fontSize: "10px" }}
                  >
                    {cart.length}
                  </span>
                )}
              </NavLink>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;