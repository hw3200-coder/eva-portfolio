import React from "react";
import { Link, useParams } from "react-router-dom";

export default function PortfolioDetail({ lang }) {
  const { slug } = useParams();
  const t = (en, zh) => (lang === "zh" ? zh : en);

  const projects = {
    "purry-purry": {
      name: "Purry Purry",
      title: t("Creative & Digital Communications", "创意设计与数字传播"),
    },
    weibo: {
      name: "Sina Weibo",
      title: t("Social Media & Digital Outreach", "社交媒体与数字传播"),
    },
    cssa: {
      name: "UCI CSSA",
      title: t("Community Engagement & Events", "社区传播与活动协调"),
    },
  };

  const project = projects[slug];

  if (!project) {
    return (
      <Link to={`/${lang}/creative`}>
        {t("Back to Portfolio", "返回作品集")}
      </Link>
    );
  }

  return (
    <div>
      <Link className="btn btnGhost" to={`/${lang}/creative`}>
        {t("← Back to Portfolio", "← 返回作品集")}
      </Link>

      <div className="section">
        <div className="kicker">{project.name}</div>
        <h1 className="h1">{project.title}</h1>
      </div>
    </div>
  );
}
