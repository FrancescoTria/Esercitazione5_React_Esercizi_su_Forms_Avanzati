// Header.tsx (solo le parti rilevanti)
import React from "react";
import { useCart } from "../../components/CartContext";
import "./Header.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useUser } from "../../components/UserContext";
import { useTheme } from "../../components/ThemeContext";

const Header: React.FC = () => {
  const { totalCount, openCart } = useCart();
  const { user, logout } = useUser();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header__inner">
        <h1 className="header__title">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : undefined)}
          >
            React Meal
          </NavLink>
        </h1>

        <div style={{ display: "flex", alignItems: "center", gap: ".6rem" }}>
          <NavLink
            to="/register"
            className={({ isActive }) =>
              isActive ? "header__loginBtn active" : "header__loginBtn"
            }
          >
            Registrati
          </NavLink>
          <NavLink
            to="/merch"
            className={({ isActive }) =>
              isActive ? "header__loginBtn active" : "header__loginBtn"
            }
          >
            Merch
          </NavLink>
          <button
            type="button"
            className="header__loginBtn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>
          {user ? (
            <>
              <span style={{ color: "#fff" }}>ciao "{user.name}"</span>
              <button
                type="button"
                className="header__loginBtn"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive ? "header__loginBtn active" : "header__loginBtn"
              }
            >
              Login
            </NavLink>
          )}
          <button type="button" className="header__cartBtn" onClick={openCart}>
            <span className="header__cartIcon" aria-hidden>
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
              >
                <path d="M7 7V6a5 5 0 0 1 10 0v1h2a1 1 0 0 1 .99 1.141l-1.6 11A2 2 0 0 1 16.4 21H7.6a2 2 0 0 1-1.99-1.859l-1.6-11A1 1 0 0 1 5 7h2zm2 0h6V6a3 3 0 0 0-6 0v1z" />
              </svg>
            </span>
            <span className="header__cartText">Your Cart</span>
            <span className="header__badge">{totalCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
