"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { getCartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { language, changeLanguage, t } = useLanguage();
  const { user, logout } = useAuth();

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">T</span>
            </div>
            <span className="text-xl font-bold text-foreground">TechStore</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-foreground hover:text-muted-foreground transition-colors">
              {t("nav.home")}
            </Link>
            <Link to="/products" className="text-foreground hover:text-muted-foreground transition-colors">
              {t("nav.products")}
            </Link>
            <Link to="/cart" className="relative text-foreground hover:text-muted-foreground transition-colors">
              {t("nav.cart")}
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>

            {/* Profile and Admin Links */}
            {user && (
              <Link to="/profile" className="text-foreground hover:text-muted-foreground transition-colors">
                Profile
              </Link>
            )}
            {user?.role === "admin" && (
              <Link to="/admin" className="text-foreground hover:text-muted-foreground transition-colors">
                Admin Dashboard
              </Link>
            )}

            {/* Language & Theme Toggle */}
            <button
              onClick={() => changeLanguage(language === "en" ? "fr" : "en")}
              className="px-3 py-1 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors border border-border rounded-md"
            >
              {language === "en" ? "FR" : "EN"}
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-foreground hover:bg-secondary transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? "🌙" : "☀️"}
            </button>

            {/* Sign In / Logout */}
            {user ? (
              <button
                onClick={logout}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/signin"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity"
              >
                {t("nav.signIn")}
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-foreground hover:bg-secondary"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link to="/" className="block text-foreground" onClick={() => setIsMenuOpen(false)}>
              {t("nav.home")}
            </Link>
            <Link to="/products" className="block text-foreground" onClick={() => setIsMenuOpen(false)}>
              {t("nav.products")}
            </Link>
            <Link to="/cart" className="block text-foreground" onClick={() => setIsMenuOpen(false)}>
              {t("nav.cart")} ({getCartCount()})
            </Link>

            {user && (
              <Link to="/profile" className="block text-foreground" onClick={() => setIsMenuOpen(false)}>
                Profile
              </Link>
            )}
            {user?.role === "admin" && (
              <Link to="/admin" className="block text-foreground" onClick={() => setIsMenuOpen(false)}>
                Admin Dashboard
              </Link>
            )}

            {user ? (
              <button
                onClick={() => { logout(); setIsMenuOpen(false); }}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity"
              >
                Logout
              </button>
            ) : (
              <Link to="/signin" className="block text-foreground" onClick={() => setIsMenuOpen(false)}>
                {t("nav.signIn")}
              </Link>
            )}

            {/* Mobile Language & Theme */}
            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => changeLanguage(language === "en" ? "fr" : "en")}
                className="px-3 py-1 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors border border-border rounded-md"
              >
                {language === "en" ? "FR" : "EN"}
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-md text-foreground hover:bg-secondary transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? "🌙" : "☀️"}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
