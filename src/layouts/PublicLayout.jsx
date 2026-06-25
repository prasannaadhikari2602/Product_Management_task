import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <main className="bg-gray-200 flex min-h-screen p-10">
        <Outlet />
      </main>
    </>
  );
};

export default PublicLayout;
