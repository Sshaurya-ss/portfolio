import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import HomePage from "./pages/HomePage";
import ResumePage from "./pages/ResumePage";

export default function App() {
  const location = useLocation();
  const [toastMessage, setToastMessage] = useState("");
  const [layoutVersion, setLayoutVersion] = useState(0);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage("");
    }, 2400);
  }, []);

  const handleLayoutChange = useCallback(() => {
    setLayoutVersion((v) => v + 1);
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(toastTimerRef.current);
  }, []);

  const skipTarget = location.pathname === "/resume" ? "#resume-content" : "#main-content";
  const skipLabel =
    location.pathname === "/resume" ? "Skip to resume" : "Skip to main content";

  return (
    <>
      <a href={skipTarget} className="skip-link">
        {skipLabel}
      </a>

      <div className="page-frame">
        <Header layoutVersion={layoutVersion} />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage onShowToast={showToast} onLayoutChange={handleLayoutChange} />
            }
          />
          <Route path="/resume" element={<ResumePage onShowToast={showToast} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Footer />
      </div>

      <Toast message={toastMessage} />
    </>
  );
}
