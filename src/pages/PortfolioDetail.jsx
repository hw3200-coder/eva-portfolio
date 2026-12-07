import React from "react";
import { Link, useParams } from "react-router-dom";

export default function PortfolioDetail({ lang }) {
  const { slug } = useParams();
  const t = (en, zh) => (lang === "zh" ? zh : en);

  const projects = {
    "purry-purry": {
      name: "Purry Purry",
      title: t(
        "Creative & Digital Communications",
        "创意设计与数字传播"
      ),
      role: "Digital Marketing Intern",
      color: "#f5e2e5",
      description: t(
        "Creating engaging visual experiences through digital storytelling, photography, AI-assisted video production and social media campaigns.",
        "通过数字叙事、摄影、AI 视频制作和社交媒体活动，打造具有吸引力的视觉传播内容。"
      ),
      sections: [
        {
          title: t("Visual Design", "视觉设计"),
          desc: t(
            "Campaign graphics, social media assets and brand visual storytelling.",
            "活动海报、社媒素材及品牌视觉叙事。"
          ),
          assets: [],
        },
        {
          title: t("AI & Video Production", "AI 与视频制作"),
          desc: t(
            "AI-assisted advertisements, short-form videos and creative animation.",
            "AI 广告、短视频及创意动画。"
          ),
          assets: [],
        },
        {
          title: t("Photography", "摄影作品"),
          desc: t(
            "Product photography and lifestyle visual content.",
            "产品摄影及生活方式视觉内容。"
          ),
          assets: [],
        },
        {
          title: t("Digital Campaigns", "数字传播活动"),
          desc: t(
            "Seasonal campaigns and audience-focused communications.",
            "节日营销及受众导向的传播活动。"
          ),
          assets: [],
        },
      ],
    },

    weibo: {
      name: "Sina Weibo",
      title: t(
        "Social Media & Digital Outreach",
        "社交媒体与数字传播"
      ),
      role: "Social Media Intern",
      color: "#fcebd9",
      description: t(
        "Audience engagement, content strategy and data-driven digital communications.",
        "受众互动、内容策略与数据驱动的数字传播。"
      ),
      metrics: [
        { value: "29.3M", label: "Campaign Views" },
        { value: "#11", label: "Trending Rank" },
        { value: "+8%", label: "Open Rate Increase" },
      ],
      sections: [
        {
          title: t("Content & Campaign Strategy", "内容与传播策略"),
          assets: [],
        },
        {
          title: t("Social Listening", "社媒舆情洞察"),
          assets: [],
        },
      ],
    },

    cssa: {
      name: "UCI CSSA",
      title: t(
        "Community Engagement & Events",
        "社区传播与活动协调"
      ),
      role: "Director of Media Department",
      color: "#e0eaf5",
      description: t(
        "Supporting Chinese international students through digital communications, cultural events and community engagement.",
        "通过数字传播、文化活动及社区服务，帮助中国国际学生融入校园生活。"
      ),
      sections: [
        {
          title: t("Event Promotion", "活动宣传"),
          assets: [],
        },
        {
          title: t("Spring Festival Gala", "春节联欢晚会"),
          assets: [],
        },
        {
          title: t("International Student Support", "国际学生服务"),
          assets: [],
        },
        {
          title: t("Recognition", "荣誉与认可"),
          desc: "Best Event Organizer — City of Irvine",
          assets: [],
        },
      ],
    },
  };

  const project = projects[slug];

  if (!project) {
    return <Link to={`/${lang}/creative`}>Back to Portfolio</Link>;
  }

  return (
    <div>
      <Link
        className="btn btnGhost"
        to={`/${lang}/creative`}
      >
        {t("← Back to Portfolio", "← 返回作品集")}
      </Link>

      <div
        className="section"
        style={{
          background: project.color,
          padding: "48px 36px",
          borderRadius: 20,
        }}
      >
        <div className="kicker">{project.name}</div>
        <h1 className="h1">{project.title}</h1>
        <p>{project.role}</p>
        <p className="p">{project.description}</p>
      </div>

      {project.metrics && (
        <div className="section grid grid3">
          {project.metrics.map((metric) => (
            <div
              className="card"
              key={metric.label}
            >
              <div style={{ fontSize: 36, fontWeight: 700 }}>
                {metric.value}
              </div>
              <div className="cardMeta">{metric.label}</div>
            </div>
          ))}
        </div>
      )}

      {project.sections.map((section) => (
        <div className="section" key={section.title}>
          <h2>{section.title}</h2>
          {section.desc && <p className="p">{section.desc}</p>}

          <div className="mediaGrid">
            {section.assets.map((asset) => (
              <div className="mediaItem" key={asset.src}>
                {asset.type === "video" ? (
                  <video
                    src={asset.src}
                    controls
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <img
                    src={asset.src}
                    alt={asset.alt || section.title}
                    loading="lazy"
                  />
                )}

                {asset.caption && <p>{asset.caption}</p>}
              </div>
            ))}
          </div>
        </div>
      ))}

      <style>{`
        .mediaGrid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .mediaItem {
          overflow: hidden;
          border-radius: 12px;
        }

        .mediaItem img,
        .mediaItem video {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 12px;
        }

        @media (max-width: 768px) {
          .mediaGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 480px) {
          .mediaGrid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
