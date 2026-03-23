// pages/Store.jsx
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import StoreHeader from "../components/StoreHeader";
// import StoreFooter from "../components/StoreFooter";

export default function Store() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <StoreHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      {/* <StoreFooter /> */}
    </div>
  );
}