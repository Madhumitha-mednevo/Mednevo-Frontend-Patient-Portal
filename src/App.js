import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import { AppNavBars } from "./App.navbars";
import { Home, Login, ResetPassword, Signup, VerifyOtp,ForgotPassword } from "./Organism";
import { AppRoutes } from "./routes";
import { PublicPage } from "./routes/publicPages";
import { PrivatePages } from "./routes/privatePage";
import { AppRedux } from "./redux";
import { RequireAuth } from "./auth";
import { AppAuth } from "./App.auth";
import useDetectMobileView from "./utils/common/detectMobileView";

function AppContent() {

  useDetectMobileView();
  return (
  
    < AppRedux>
    <AppAuth>
   <Routes>
  {/* Public routes without AppNavBars */}
  <Route element={<PublicPage><Outlet /></PublicPage>}>
    <Route path={AppRoutes.signUp} element={<Signup />} />
    <Route path={AppRoutes.login} element={<Login />} />
    <Route path={AppRoutes.verifyOtp} element={<VerifyOtp />} />
    <Route path={AppRoutes.forgotPassword} element={<ForgotPassword />} />
    <Route path={AppRoutes.resetPassword} element={<ResetPassword />} />
  </Route>

  {/* test changes */}
  {/* test changes */}

  {/* Private routes wrapped in AppNavBars */}
  <Route element={<AppNavBars><Outlet /></AppNavBars>}>
    {PrivatePages.map((res) => (
      <Route key={res.path} path={res.path} element={<RequireAuth>{res.element}</RequireAuth>} />
    ))}
  </Route>
</Routes>
</AppAuth>
    </AppRedux>
   
  );
}

function App() {
  return (
    <AppRedux>
      <AppContent />
    </AppRedux>
  );
}

export default App;
