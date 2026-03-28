import CampaignEdit from "./pages/campaign/CampaignEdit";
import { lazy, Suspense } from "react";
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import "./App.css";
import SessionProvider from "./providers/SessionProvider";
import LoginPage from "./pages/user/Login";
import CallbackPage from "./pages/user/Callback";
import CallbackWritePage from "./pages/user/Callback/write";
import { ThemeProvider, CssBaseline } from "@mui/material";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import theme from "./theme";
import GlobalLoadingPage from "./components/GlobalLoadingPage";

const PrivacyPolicy = lazy(() => import("./pages/policy/Privacy"));
const TermsOfService = lazy(() => import("./pages/policy/Terms"));

const PrivateRoute = () => {
  return (
    <SessionProvider>
      <Outlet />
    </SessionProvider>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <InitColorSchemeScript attribute="class" />
      <BrowserRouter>
        <Suspense fallback={<GlobalLoadingPage />}>
          <Routes>
            {/* Public routes */}
            <Route path="/user/login" element={<LoginPage />} />
            <Route path="/user/callback" element={<CallbackPage />} />
            <Route path="/user/callback/write" element={<CallbackWritePage />} />
            <Route path="/policy/privacy" element={<PrivacyPolicy />} />
            <Route path="/policy/terms" element={<TermsOfService />} />

            {/* Protected routes */}
            <Route element={<PrivateRoute />}>
              <Route path="/campaign/edit" element={<CampaignEdit />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;