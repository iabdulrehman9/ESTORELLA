import React, { Suspense, lazy } from "react";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./Dashboard-Pages/Sidebar.jsx";

// Lazy-loaded pages
const Dashboard       = lazy(() => import("./Dashboard-Pages/Dashboard.jsx"));
const Profile         = lazy(() => import("./Dashboard-Pages/Profile.jsx"));
const RateManagement  = lazy(() => import("./Dashboard-Pages/RateManagement.jsx"));
const ShiftOperations = lazy(() => import("./Dashboard-Pages/ShiftOperations.jsx"));
const FuelPurchases   = lazy(() => import("./Dashboard-Pages/FuelPurchases.jsx"));
const TankManagement  = lazy(() => import("./Dashboard-Pages/tankManagement.jsx"));
const NozzleManagement= lazy(() => import("./Dashboard-Pages/nozzleManagement.jsx"));
const Sales           = lazy(() => import("./Dashboard-Pages/Sales.jsx"));
const Customers       = lazy(() => import("./Dashboard-Pages/Customers.jsx"));
const CashManagement  = lazy(() => import("./Dashboard-Pages/CashManagement.jsx"));
const SupplierPayables= lazy(() => import("./Dashboard-Pages/SupplierPayables.jsx"));
const GeneralLedger   = lazy(() => import("./Dashboard-Pages/GeneralLedger.jsx"));
const GeneratorAudit  = lazy(() => import("./Dashboard-Pages/GeneratorAudit.jsx"));
const DSRClosing      = lazy(() => import("./Dashboard-Pages/DSRClosing.jsx"));
const Reports         = lazy(() => import("./Dashboard-Pages/Reports.jsx"));
const Settings        = lazy(() => import("./Dashboard-Pages/Settings.jsx"));
const StockAdjustments= lazy(() => import("./Dashboard-Pages/StockAdjustments.jsx"));
const PumpManagement  = lazy(() => import("./Dashboard-Pages/PumpManagement.jsx"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-full min-h-screen">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm text-gray-500">Loading…</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"                  element={<Dashboard />} />
            <Route path="/profile"           element={<Profile />} />
            <Route path="/rate-management"   element={<RateManagement />} />
            <Route path="/ratemanagement"    element={<RateManagement />} />
            <Route path="/shift-operations"  element={<ShiftOperations />} />
            <Route path="/purchases"         element={<FuelPurchases />} />
            <Route path="/tank-management"   element={<TankManagement />} />
            <Route path="/tankmanagement"    element={<TankManagement />} />
            <Route path="/nozzle-management" element={<NozzleManagement />} />
            <Route path="/sales"             element={<Sales />} />
            <Route path="/customers"         element={<Customers />} />
            <Route path="/cash-management"   element={<CashManagement />} />
            <Route path="/cashmanagement"    element={<CashManagement />} />
            <Route path="/supplier-payables" element={<SupplierPayables />} />
            <Route path="/general-ledger"    element={<GeneralLedger />} />
            <Route path="/generator"         element={<GeneratorAudit />} />
            <Route path="/dsr"               element={<DSRClosing />} />
            <Route path="/reports"           element={<Reports />} />
            <Route path="/settings"          element={<Settings />} />
            <Route path="/stock-adjustments" element={<StockAdjustments />} />
            <Route path="/pump-management"   element={<PumpManagement />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}
