import React from "react";
import { Link, useParams } from "react-router-dom";

const base = "/portfolio/purry-purry";

export default function PortfolioDetail({ lang }) {
  const { slug } = useParams();
  const t = (en, zh) => (lang === "zh" ? zh : en);

  const [selected, setSelected] = React.useState(null);
  const dialogRef = React.useRef(null);

  const image = (folder, name, title) => ({
    type: "image",
    src: `${base}/${folder}/${encodeURIComponent(name)}`,
    title,
  });

  const video = (name, title) => ({
    type: "video",
    src: `${base}/videos/${encodeURIComponent(name)}`,
    title,
  });

  const projects = {
    "purry-purry": {
      name: "Purry Purry",
      color: "#f5e2e5",
      title: t(
        "Creative & Digital Communications",
        "创意设计与数字传播"
      ),
      role: t("Digital Marketing", "数字营销"),
      description: t(
        "Selected work in visual storytelling, information design, multimedia production and digital campaigns.",
        "视觉叙事、信息设计、多媒体制作及数字传播精选作品。"
      ),

      sections: [
        {
          title: t("01 — Campaign Design", "01 — 广告设计"),
          desc: t(
            "Seasonal campaign visuals designed for social media and digital advertising.",
            "面向社交媒体及数字广告的节日营销视觉设计。"
          ),
          assets: [
            image(
              "design",
              "christmas-campaign.webp",
              "Christmas Campaign"
            ),
            image(
              "design",
              "black-friday-01.webp",
              "Black Friday — Concept 01"
            ),
            image(
              "design",
              "black-friday-02.webp",
              "Black Friday — Concept 02"
            ),
          ],
        },

        {
          title: t("02 — Information Design", "02 — 信息设计"),
          desc: t(
            "Translating product features and customization options into accessible visual content.",
            "将产品功能及定制规则转化为清晰直观的视觉内容。"
          ),
          assets: [
            image(
              "design",
              "charm-guide.webp",
              "Charm Placement Guide"
            ),
            image(
              "design",
              "font-icon-guide.webp",
              "Typography & Icon Guide"
            ),
            image(
              "design",
              "harness-illustration.webp",
              "Product Illustration"
            ),
            image(
              "design",
              "harness-features.webp",
              "Product Feature Guide"
            ),
          ],
        },

        {
          title: t(
            "03 — AI & Video Production",
            "03 — AI 与视频制作"
          ),
          desc: t(
            "Creative video concepts, AI-assisted production and short-form storytelling.",
            "创意视频策划、AI 辅助制作与短视频叙事。"
          ),
          layout: "video",
          assets: [
            video("creative-video-01.mp4", "Creative Video 01"),
            video("creative-video-02.mp4", "Creative Video 02"),
            video("creative-video-03.mp4", "Creative Video 03"),
            video("creative-video-04.mp4", "Creative Video 04"),
            video("creative-video-05.mp4", "Creative Video 05"),
          ],
        },

        {
          title: t(
            "04 — Product Photography",
            "04 — 产品摄影"
          ),
          desc: t(
            "Product imagery focusing on composition, details and visual identity.",
            "注重构图、产品细节与品牌视觉风格的摄影作品。"
          ),
          assets: [
            image(
              "photography",
              "商品图 (5).png",
              "Product Photography 01"
            ),
            image(
              "photography",
              "商品图 (4).png",
              "Product Photography 02"
            ),
          ],
        },

        {
          title: t("05 — Event Promotion", "05 — 活动宣传"),
          desc: t(
            "Community-focused promotional materials for offline events.",
            "面向线下社区活动的宣传视觉设计。"
          ),
          assets: [
            image(
              "design",
              "easter-event.webp",
              "Easter Community Event"
            ),
          ],
        },
      ],
    },

    weibo: {
      name: "Sina Weibo",
      color: "#fcebd9",
      title: t(
        "Social Media & Digital Outreach",
        "社交媒体与数字传播"
      ),
      role: t("Social Media Intern", "社交媒体实习生"),
      description: t(
        "Content planning, social listening and audience engagement.",
        "内容策划、舆情监测与受众互动。"
      ),
      metrics: [
        {
          value: "29.3M",
          label: t("Campaign Views", "活动阅读量"),
        },
        {
          value: "#11",
          label: t("Trending Rank", "热搜排名"),
        },
        {
          value: "+8%",
          label: t("Open Rate Increase", "打开率增长"),
        },
      ],
      sections: [],
    },

    cssa: {
      name: "UCI CSSA",
      color: "#e0eaf5",
      title: t(
        "Community Engagement & Events",
        "社区传播与活动协调"
      ),
      role: t(
        "Director of Media Department",
        "媒体部门负责人"
      ),
      description: t(
        "Supporting Chinese international students through digital communications and cultural events.",
        "通过数字传播及文化活动，帮助中国国际学生融入校园生活。"
      ),
      metrics: [
        {
          value: "+13%",
          label: t(
            "RedNote Follower Growth",
            "小红书粉丝增长"
          ),
        },
      ],
      sections: [],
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

  function openImage(asset) {
    setSelected(asset);
    dialogRef.current.showModal();
  }

  return (
    <div className="projectPortfolio">
      <Link
        className="btn btnGhost"
        to={`/${lang}/creative`}
      >
        {t("← Back to Portfolio", "← 返回作品集")}
      </Link>

      {/* Project Introduction */}
      <header
        className="portfolioHero"
        style={{ background: project.color }}
      >
        <div className="kicker">{project.name}</div>

        <h1 className="h1">{project.title}</h1>

        <div className="portfolioRole">
          {project.role}
        </div>

        <p className="p">{project.description}</p>
      </header>

      {/* Performance Metrics */}
      {project.metrics && (
        <div className="section grid grid3">
          {project.metrics.map((metric) => (
            <div
              className="card"
              key={metric.label}
            >
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 700,
                }}
              >
                {metric.value}
              </div>

              <div className="cardMeta">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Portfolio Sections */}
      {project.sections.map((section) => (
        <section
          className="portfolioSection"
          key={section.title}
        >
          <h2>{section.title}</h2>

          <p className="p">{section.desc}</p>

          <div
            className={`portfolioMediaGrid ${
              section.layout === "video"
                ? "portfolioVideoGrid"
                : ""
            }`}
          >
            {section.assets.map((asset) => (
              <figure
                className="portfolioMediaCard"
                key={asset.src}
              >
                {asset.type === "video" ? (
                  <video
                    src={asset.src}
                    controls
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <button
                    className="portfolioImageButton"
                    onClick={() => openImage(asset)}
                    aria-label={asset.title}
                    type="button"
                  >
                    <img
                      src={asset.src}
                      alt={asset.title}
                      loading="lazy"
                    />
                  </button>
                )}

                <figcaption>
                  {asset.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}

      {/* Full-size Image Preview */}
      <dialog
        ref={dialogRef}
        className="portfolioDialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            dialogRef.current.close();
          }
        }}
      >
        <button
          className="portfolioClose"
          onClick={() => dialogRef.current.close()}
          type="button"
          aria-label={t("Close preview", "关闭预览")}
        >
          ×
        </button>

        {selected && (
          <img
            src={selected.src}
            alt={selected.title}
          />
        )}
      </dialog>

      <style>{`
        .portfolioHero {
          padding: 44px 36px;
          border-radius: 20px;
          margin: 24px 0 40px;
        }

        .portfolioRole {
          font-weight: 600;
          margin-bottom: 12px;
        }

        .portfolioSection {
          margin: 48px 0;
        }

        .portfolioSection h2 {
          font-size: 26px;
          margin-bottom: 12px;
        }

        .portfolioMediaGrid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          align-items: start;
          margin-top: 24px;
        }

        .portfolioVideoGrid {
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
        }

        .portfolioMediaCard {
          margin: 0;
          overflow: hidden;
          border: 1px solid #ededed;
          border-radius: 16px;
          background: #fff;
        }

        .portfolioMediaCard img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .portfolioMediaCard video {
          display: block;
          width: 100%;
          aspect-ratio: 9 / 16;
          object-fit: contain;
          background: #111;
        }

        .portfolioImageButton {
          display: block;
          border: 0;
          padding: 0;
          background: transparent;
          cursor: zoom-in;
          width: 100%;
        }

        .portfolioMediaCard figcaption {
          padding: 14px 16px;
          font-size: 14px;
          font-weight: 500;
        }

        .portfolioDialog {
          max-width: 90vw;
          max-height: 92vh;
          padding: 0;
          border: none;
          overflow: visible;
          background: transparent;
        }

        .portfolioDialog::backdrop {
          background: rgba(0, 0, 0, 0.88);
        }

        .portfolioDialog img {
          display: block;
          max-width: 90vw;
          max-height: 85vh;
          object-fit: contain;
          border-radius: 8px;
        }

        .portfolioClose {
          position: absolute;
          right: 8px;
          top: 8px;
          border: none;
          background: white;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          font-size: 24px;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .portfolioVideoGrid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 768px) {
          .portfolioMediaGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .portfolioHero {
            padding: 28px 24px;
          }
        }

        @media (max-width: 480px) {
          .portfolioMediaGrid {
            grid-template-columns: 1fr;
          }

          .portfolioVideoGrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .portfolioVideoGrid figcaption {
            font-size: 12px;
            padding: 10px;
          }
        }
      `}</style>
    </div>
  );
}
