// src/App.js
"use client";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";

import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";
import SignIn from "./pages/SignIn";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile"; // Profile page
import AdminDashboard from "./pages/AdminDashboard"; // Admin dashboard

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <AuthProvider>
        <LanguageProvider>
          <ThemeProvider>
            <CartProvider>
              <div className="min-h-screen flex flex-col bg-background text-foreground">
                <Navbar />

                <main className="flex-grow">
                  <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/signin" element={<SignIn />} />

                    {/* Protected routes */}
                    <Route
                      path="/products"
                      element={
                        <ProtectedRoute>
                          <ProductList />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/product/:id"
                      element={
                        <ProtectedRoute>
                          <ProductDetails />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/cart"
                      element={
                        <ProtectedRoute>
                          <Cart />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/profile"
                      element={
                        <ProtectedRoute>
                          <Profile />
                        </ProtectedRoute>
                      }
                    />

                    {/* Admin-only route */}
                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute adminOnly={true}>
                          <AdminDashboard />
                        </ProtectedRoute>
                      }
                    />

                    {/* 404 page */}
                    <Route
                      path="*"
                      element={
                        <div className="min-h-screen flex items-center justify-center px-4">
                          <div className="text-center">
                            <h1 className="text-6xl font-bold mb-4 text-primary">404</h1>
                            <p className="text-xl mb-8 text-muted-foreground">Oops! Page not found.</p>
                            <a
                              href="/"
                              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                            >
                              Go Home
                            </a>
                          </div>
                        </div>
                      }
                    />
                  </Routes>
                </main>

                <Footer />
              </div>
            </CartProvider>
          </ThemeProvider>
        </LanguageProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
