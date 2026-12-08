import React from "react";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/AboutTemp.jsx";
import Experience from "./pages/Experience.jsx";
import DataProjects from "./pages/DataProjects.jsx";
import CaseStudies from "./pages/CaseStudies.jsx";
import CaseDetail from "./pages/CaseDetail.jsx";
import Creative from "./pages/Creative.jsx";
import Resume from "./pages/Resume.jsx";
import Contact from "./pages/Contact.jsx";
import PortfolioDetail from "./pages/PortfolioDetail.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />

      {["en", "zh"].map((lang) => {
        const portfolioPath = `/${lang}/portfolio`;
        return (
          <Route
            key={lang}
            path={portfolioPath}
            element={<main className="container page"><Outlet /></main>}
          >
            <Route index element={<Creative lang={lang} portfolioPath={portfolioPath} />} />
            <Route path=":slug" element={<PortfolioDetail lang={lang} portfolioPath={portfolioPath} />} />
            <Route path="*" element={<Navigate to={portfolioPath} replace />} />
          </Route>
        );
      })}

      {/* EN */}
      <Route path="/en" element={<Layout lang="en" />}>
        <Route index element={<Home lang="en" />} />
        <Route path="about" element={<About lang="en" />} />
        <Route path="experience" element={<Experience lang="en" />} />
        <Route path="data" element={<DataProjects lang="en" />} />
        <Route path="case-studies" element={<CaseStudies lang="en" />} />
        <Route path="case-studies/:slug" element={<CaseDetail lang="en" />} />
        <Route path="creative" element={<Creative lang="en" />} />
        <Route path="creative/:slug" element={<PortfolioDetail lang="en" />} />
        <Route path="resume" element={<Resume lang="en" />} />
        <Route path="contact" element={<Contact lang="en" />} />
      </Route>

      {/* ZH */}
      <Route path="/zh" element={<Layout lang="zh" />}>
        <Route index element={<Home lang="zh" />} />
        <Route path="about" element={<About lang="zh" />} />
        <Route path="experience" element={<Experience lang="zh" />} />
        <Route path="data" element={<DataProjects lang="zh" />} />
        <Route path="case-studies" element={<CaseStudies lang="zh" />} />
        <Route path="case-studies/:slug" element={<CaseDetail lang="zh" />} />
        <Route path="creative" element={<Creative lang="zh" />} />
        <Route path="creative/:slug" element={<PortfolioDetail lang="zh" />} />
        <Route path="resume" element={<Resume lang="zh" />} />
        <Route path="contact" element={<Contact lang="zh" />} />
      </Route>

      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  );
}
