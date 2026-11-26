import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
import "./index.css";
import { Provider } from "react-redux";
import { store } from './redux/store.jsx'
import { AuthProvider } from "./context/AuthContext.jsx";

// Apply saved theme before first paint to avoid a flash of the wrong theme.
const savedTheme = localStorage.getItem("suposhit-dahod-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
  document.documentElement.classList.add("dark");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider>
      <Provider store={store}>
        <AuthProvider>
          <BrowserRouter>
            {/* <App /> */}
            <p style={{ textAlign: "center", marginTop: "2rem" , color: "white", fontSize: "1.5rem"}}>
              Site temporarily unavailable
            </p>
          </BrowserRouter>
        </AuthProvider>
      </Provider>
    </LanguageProvider>
  </React.StrictMode>
);
