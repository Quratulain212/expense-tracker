import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "./firebase";
import Dashboard from "./components/dashboard";
import Login from "./components/login";
import Signup from "./components/signup";
import { useState, useEffect } from "react";

export default function App() {
  const [user, loading, error] = useAuthState(auth);
  const [darkMode, setDarkMode] = useState(() => {
    // load saved preference from localStorage
    return localStorage.getItem("darkMode") === "true";
  });
  const [showSignup, setShowSignup] = useState(false);

  // Apply dark mode to <html>
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");

    // persist user preference
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  if (loading)
    return (
      <h1 className="text-center mt-20 text-xl text-gray-900 dark:text-gray-100">
        Loading...
      </h1>
    );

  if (error)
    return <h1 className="text-center mt-20 text-red-500">{error.message}</h1>;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <header className="flex justify-between items-center p-4 shadow-md dark:shadow-gray-700">
        <h1 className="text-2xl font-bold">Expense Tracker</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 rounded bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 transition"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          {user && (
            <button
              onClick={() => auth.signOut()}
              className="px-3 py-1 rounded bg-red-500 hover:bg-red-600 text-white transition"
            >
              Logout
            </button>
          )}
        </div>
      </header>

      <main className="p-4">
        {user ? (
          <Dashboard />
        ) : showSignup ? (
          <>
            <Signup />
            <p className="text-center mt-2 text-gray-900 dark:text-gray-100">
              Already have an account?{" "}
              <button
                className="text-blue-500 hover:underline"
                onClick={() => setShowSignup(false)}
              >
                Login
              </button>
            </p>
          </>
        ) : (
          <>
            <Login />
            <p className="text-center mt-2 text-gray-900 dark:text-gray-100">
              Don't have an account?{" "}
              <button
                className="text-blue-500 hover:underline"
                onClick={() => setShowSignup(true)}
              >
                Signup
              </button>
            </p>
          </>
        )}
      </main>
    </div>
  );
}