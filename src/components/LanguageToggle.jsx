import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function LanguageToggle({ lang }) {
  const location = useLocation();
  const navigate = useNavigate();

  const toggle = () => {
    const path = location.pathname;
    if (lang === "en") navigate(path.replace(/^\/en/, "/zh"));
    else navigate(path.replace(/^\/zh/, "/en"));
  };

  return (
    <button className="btn btnGhost" onClick={toggle} type="button">
      {lang === "en" ? "中文" : "EN"}
    </button>
  );
}