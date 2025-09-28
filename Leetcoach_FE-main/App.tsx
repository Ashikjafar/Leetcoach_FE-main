import React, { useState } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import ProblemExplorer from "./pages/ProblemExplorer";
import ProblemSolvingPage from "./pages/ProblemSolvingPage";
import QuizPage from "./pages/QuizPage";
import Settings from "./pages/Settings";
import NotFound from "./pages/QuizPage";
import LandingPage from "./pages/LandingPage";
import MockInterview from "./pages/MockInterview";
import InterviewSession from "./pages/InterviewSession";
import ProfilePage from "./pages/ProfilePage";
import CodePlayground from "./pages/CodePlayground";
import { ThemeProvider } from "./hooks/useTheme";

const AppLayout: React.FC = () => {
  const location = useLocation();

  if (location.pathname === "/landing") {
    return (
      <Routes>
        <Route path="/landing" element={<LandingPage />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen bg-light-bg text-gray-800 font-sans flex flex-col">
      {/* Top navigation bar */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 p-4 mt-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/problems" element={<ProblemExplorer />} />
          <Route path="/problems/:id" element={<ProblemSolvingPage />} />
          <Route path="/mock-interview" element={<MockInterview />} />
          <Route path="/mock-interview/:categoryId" element={<InterviewSession />} />
          <Route path="/quiz" element={<QuizPage />} />   {/* REPLACEMENT */}
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <ThemeProvider>
      <HashRouter>
        {isLoggedIn ? (
          <>
            {/* App Layout with sidebar */}
            <Routes>
              <Route path="/*" element={<AppLayout />} />
              {/* Full page Playground */}
              <Route path="/problems/:id/practice" element={<CodePlayground />} />
            </Routes>
          </>
        ) : (
          <Routes>
            <Route path="*" element={<LandingPage />} />
          </Routes>
        )}
      </HashRouter>
    </ThemeProvider>
  );
};

export default App;
