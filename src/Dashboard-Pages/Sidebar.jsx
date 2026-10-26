import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Tags,
  Clock,
  Truck,
  Droplets,
  Gauge,
  ShoppingCart,
  Users,
  Banknote,
  Building,
  BookOpen,
  Zap,
  FileCheck,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Cog,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/" },
  { label: "Rate Management", icon: Tags, to: "/rate-management" },
  { label: "Shift Operations", icon: Clock, to: "/shift-operations" },
  { label: "Fuel Purchases", icon: Truck, to: "/purchases" },
  { label: "Tank Management", icon: Droplets, to: "/tank-management" },
  { label: "Nozzle Management", icon: Gauge, to: "/nozzle-management" },
  { label: "Pump Management", icon: Cog, to: "/pump-management" },
  { label: "Sales", icon: ShoppingCart, to: "/sales" },
  { label: "Customers & Udhar", icon: Users, to: "/customers" },
  { label: "Cash Book", icon: Banknote, to: "/cash-management" },
  { label: "Supplier Payables", icon: Building, to: "/supplier-payables" },
  { label: "General Ledger", icon: BookOpen, to: "/general-ledger" },
  { label: "Generator Audit", icon: Zap, to: "/generator" },
  { label: "DSR Closing", icon: FileCheck, to: "/dsr" },
  { label: "Reports", icon: BarChart3, to: "/reports" },
  { label: "Settings", icon: Settings, to: "/settings" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <div
      className="flex flex-col h-screen transition-all duration-300 ease-in-out relative"
      style={{
        background: "#0b1220",
        width: collapsed ? "72px" : "260px",
        minWidth: collapsed ? "72px" : "260px",
      }}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 z-50 bg-blue-600 hover:bg-blue-700 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-lg transition-colors"
      >
        {collapsed ? (
          <ChevronRight className="w-3.5 h-3.5" />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5" />
        )}
      </button>

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
        <div className="flex-shrink-0 w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shadow">
          <Fuel className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <div className="text-white font-bold text-sm leading-tight whitespace-nowrap">
              FuelStation ERP
            </div>
            <div className="text-blue-400 text-xs whitespace-nowrap">
              Pakistan Operations
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 scrollbar-thin scrollbar-thumb-white/10">
        <div className="space-y-0.5 px-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive: navActive }) => {
                  const active =
                    item.to === "/"
                      ? location.pathname === "/"
                      : location.pathname.startsWith(item.to);
                  return [
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group relative",
                    active
                      ? "bg-white/10 text-white border-l-2 border-blue-400"
                      : "text-gray-400 hover:bg-white/5 hover:text-gray-200 border-l-2 border-transparent",
                  ].join(" ");
                }}
                title={collapsed ? item.label : undefined}
              >
                {(() => {
                  const active =
                    item.to === "/"
                      ? location.pathname === "/"
                      : location.pathname.startsWith(item.to);
                  return (
                    <>
                      <Icon
                        className={`w-4.5 h-4.5 flex-shrink-0 ${
                          active ? "text-blue-400" : "text-gray-500 group-hover:text-gray-300"
                        }`}
                        size={18}
                      />
                      {!collapsed && (
                        <span className="text-sm font-medium whitespace-nowrap">
                          {item.label}
                        </span>
                      )}
                    </>
                  );
                })()}
                {/* Tooltip for collapsed state */}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-lg border border-white/10 transition-opacity">
                    {item.label}
                  </div>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* User Profile */}
      <div className="border-t border-white/10 p-3">
        <div
          className={`flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors ${
            collapsed ? "justify-center" : ""
          }`}
        >
          {/* Avatar */}
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow">
            A
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <div className="text-white text-sm font-semibold whitespace-nowrap">
                Ali Hassan
              </div>
              <div className="text-gray-400 text-xs whitespace-nowrap">Owner</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
