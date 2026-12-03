import React from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar.jsx";
import Footer from "./Footer.jsx";

export default function Layout({ lang }) {
  return (
    <>
      <NavBar lang={lang} />
      <main className="container page">
        <Outlet />
      </main>
      <Footer lang={lang} />
    </>
  );
}