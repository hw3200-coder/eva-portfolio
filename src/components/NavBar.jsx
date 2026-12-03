import React from "react";
import { NavLink } from "react-router-dom";
import LanguageToggle from "./LanguageToggle.jsx";

export default function NavBar({ lang }) {
  const base = lang === "zh" ? "/zh" : "/en";
  
  // 1. 定义导航配置，方便统一管理
  const navItems = [
    { path: "", en: "Home", zh: "首页" },
    { path: "/about", en: "About", zh: "关于" },
    { path: "/experience", en: "Experience", zh: "经历" },
    { path: "/data", en: "Data", zh: "数据" },
    { path: "/case-studies", en: "Case", zh: "案例" },
    { path: "/creative", en: "Creative", zh: "创意" },
    { path: "/resume", en: "Resume", zh: "简历" },
    { path: "/contact", en: "Contact", zh: "联系" },
  ];

  const linkClass = ({ isActive }) =>
    "navLink" + (isActive ? " navLinkActive" : "");

  return (
    <div className="navWrap">
      <div className="container nav">
        <div>
          <div className="brandTop">Hongyun (Eva) Wang</div>
          <div className="brandSub">
            {lang === "zh" 
              ? "营销分析 → 增长与内容分析" 
              : "Marketing Analytics → Growth & Content Analytics"}
          </div>
        </div>

        <div className="navLinks">
          {navItems.map((item) => (
            <NavLink 
              key={item.path} 
              className={linkClass} 
              to={`${base}${item.path}`}
              // 确保首页 (path: "") 在 NavLink 中处理正确，有时需要加 end 属性
              end={item.path === ""}
            >
              {lang === "zh" ? item.zh : item.en}
            </NavLink>
          ))}
          <LanguageToggle lang={lang} />
        </div>
      </div>
    </div>
  );
}