import React from "react";
import { Link } from "react-router-dom";

export default function Creative({ lang, portfolioPath = `/${lang}/creative` }) {
  const isZh = lang === "zh";
  const t = (en, zh) => (isZh ? zh : en);

  const projects = [
    {
      id: "purry-purry",
      name: "Purry Purry",
      title: t("Creative & Digital Communications", "创意设计与数字传播"),
      desc: t(
        "Visual storytelling, multimedia production and social media campaigns.",
        "视觉叙事、多媒体内容制作及社交媒体传播。"
      ),
      tags: ["Visual Design", "AI Video", "Photography"],
      color: "#f5e2e5",
      number: "01",
    },
    {
      id: "cssa",
      name: "UCI CSSA",
      title: t("Community Engagement & Events", "社区传播与活动协调"),
      desc: t(
        "Student-focused communications, cultural events and community engagement.",
        "国际学生服务、文化活动及社区传播。"
      ),
      tags: ["Event Promotion", "Community Engagement"],
      color: "#e0eaf5",
      number: "02",
    },
    {
      id: "weibo",
      name: "Sina Weibo",
      title: t("Social Media & Digital Outreach", "社交媒体与数字传播"),
      desc: t(
        "Content strategy, audience engagement and data-driven communications.",
        "内容策略、受众互动及数据驱动的传播。"
      ),
      tags: ["Social Listening", "Content Strategy"],
      color: "#fcebd9",
      number: "03",
    },
  ];

  return (
    <div>
      <div className="kicker">
        {t("Selected Work", "精选作品")}
      </div>

      <h1 className="h1">
        {t(
          "Communications & Creative Portfolio",
          "传播与创意作品集"
        )}
      </h1>

      <p className="p">
        {t(
          "Digital storytelling, visual communication and audience engagement through creative and data-driven projects.",
          "通过创意与数据驱动的项目，探索数字叙事、视觉传播及受众互动。"
        )}
      </p>

      <div className="section">
        <h2>{t("Professional Work", "专业作品")}</h2>

        <div className="grid grid3">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`${portfolioPath}/${project.id}`}
              className="card cardShadow portfolioCard"
              style={{
                overflow: "hidden",
                textDecoration: "none",
                color: "inherit",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  background: project.color,
                  aspectRatio: "16 / 10",
                  borderRadius: 12,
                  padding: 24,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  marginBottom: 20,
                }}
              >
                <span style={{ fontSize: 14 }}>
                  PROJECT {project.number}
                </span>

                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                  }}
                >
                  {project.name}
                </div>
              </div>

              <div className="cardTitle">
                {project.title}
              </div>

              <p className="p">{project.desc}</p>

              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                  marginBottom: 20,
                }}
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: "5px 10px",
                      background: "#f3f4f6",
                      borderRadius: 20,
                      fontSize: 12,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div
                style={{
                  marginTop: "auto",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {t("View Project →", "查看项目 →")}
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .portfolioCard {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .portfolioCard:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
        }
      `}</style>
    </div>
  );
}
