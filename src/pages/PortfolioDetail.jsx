import React from "react";
import { Link, useParams } from "react-router-dom";

const base = "/portfolio/purry-purry";

export default function PortfolioDetail({ lang, portfolioPath = `/${lang}/creative` }) {
  const { slug } = useParams();
  const t = (en, zh) => (lang === "zh" ? zh : en);

  const [selected, setSelected] = React.useState(null);
  const dialogRef = React.useRef(null);

  const image = (folder, name, title) => ({
    type: "image",
    src: `${base}/${folder}/${encodeURIComponent(name)}`,
    title,
  });

  const weiboImage = (name, title) => ({
    type: "image",
    src: `/portfolio/weibo/${name}`,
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
      name: t("Sina Weibo", "新浪微博"),
      color: "#fcebd9",
      title: t("Film & Entertainment Content", "电影娱乐内容运营"),
      role: t("Social Media Intern", "社交媒体实习生"),
      description: lang === "en"
        ? "I verified news leads, drafted hashtags and captions, selected footage, edited GIFs and short videos, added subtitles, and published posts. During major campaigns, I coordinated copy assignments and reviewed drafts before handing them to editors."
        : undefined,
      metrics: [
        {
          value: t("29.35M", "2,934.7 万"),
          label: t("Alien: Romulus topic views", "《异形：夺命舰》话题阅读量"),
        },
        {
          value: t("#11", "第 11 位"),
          label: t("Weibo entertainment trending rank during the campaign", "宣发期间微博文娱热搜排名"),
        },
      ],
      sections: [
        {
          title: t("Alien: Romulus — Hashtag Campaign", "《异形：夺命舰》话题传播"),
          desc: t(
            "The hashtag means “The Alien Bit Xiaoba.” It turned a playful encounter with the film’s costumed alien at Sina’s offices into a topic fans could share.",
            "参与影片上映期的话题传播。话题 #异形咬了小八# 聚焦异形人偶在新浪扫楼时的现场互动。"
          ),
          link: {
            url: "https://weibo.com/1803310643/5067282377608841",
            label: t("View the Weibo post ↗", "查看微博原帖 ↗"),
          },
          assets: [
            weiboImage("alien-topic.webp", t("The Alien Bit Xiaoba — Weibo topic page", "「异形咬了小八」微博话题页")),
            weiboImage("alien-analytics.webp", t("Weibo analytics showing 29.35M cumulative topic views", "微博话题数据｜累计 2,934.7 万阅读")),
          ],
        },
        {
          title: t("Despicable Me 4 — Social Media GIFs", "《神偷奶爸4》社交媒体 GIF"),
          desc: t(
            "Selected moments from film promotional footage and edited them into short GIFs for Weibo posts.",
            "从影片宣发素材中挑选有传播潜力的片段，剪成适合微博帖文使用的 GIF。"
          ),
          assets: [
            weiboImage("minions-clip.gif", t("GIF I cut from the film’s promotional footage", "我从影片宣发素材中剪辑的 GIF")),
            weiboImage("minions-promo.webp", t("Film presale promotional footage", "影片预售宣传素材")),
          ],
        },
        {
          title: t("Summer Movie — Interview Highlights", "「电影正当夏」采访片段"),
          desc: t(
            "Selected interview excerpts and added subtitles to a vertical edit for Weibo.",
            "挑选采访中的亮点片段，剪辑为适合微博发布的竖版内容并添加字幕。"
          ),
          assets: [
            weiboImage("summer-movie-interview.webp", t("Vertical interview edit with subtitles I added", "我添加字幕的竖版采访剪辑")),
          ],
        },
      ],
    },

    cssa: {
      name: t("UCI CSSA", "UCI 中国学生学者联合会"),
      color: "#e0eaf5",
      title: t(
        "Campus Communications for Chinese International Students",
        "面向中国留学生的校园传播"
      ),
      role: t("Director of Media Department", "媒体部门负责人"),
      recognition: t(
        "Recognized as “Best Event Organizer” by the City of Irvine",
        "获尔湾市政府授予「最佳活动组织者」称号"
      ),
      description: t(
        "I led the media team at UCI’s Chinese Students and Scholars Association, creating content that helped Chinese international students find campus resources and connect with the student community.",
        "我在 UCI 中国学生学者联合会负责媒体团队，制作校园资讯和活动内容，帮助中国留学生找到所需资源、参与校园生活。"
      ),
      metrics: [
        {
          value: "5",
          label: t("Social media platforms managed", "运营的社交媒体平台"),
        },
        {
          value: "+13%",
          label: t("RedNote follower growth", "小红书粉丝增长"),
        },
      ],
      sections: [
        {
          title: t("Photos", "照片"),
          desc: t(
            "A visual recap of the 2025 UCI CSSA Lunar New Year Gala. I coordinated promotion with the media team and shared event information through CSSA’s social channels.",
            "2025 年 UCI CSSA 春晚图集。我负责协调媒体团队开展春晚宣传，并通过 CSSA 的社交媒体渠道发布活动信息。"
          ),
          assets: [
            { number: 1, title: t("Year of the Snake visual", "蛇年新春主视觉") },
            { number: 12, title: t("Gala hosts on stage", "春晚主持人亮相") },
            { number: 4, title: t("Live performance and audience", "现场演出与观众互动") },
            { number: 5, title: t("Dance performances", "舞蹈节目") },
            { number: 8, title: t("Traditional costume performance and solo vocals", "传统戏服表演与独唱") },
            { number: 9, title: t("Martial arts and instrumental ensemble", "武术与民乐合奏") },
          ].map(({ number, title }) => ({
            type: "image",
            src: `/portfolio/cssa/photos/${number}.webp`,
            title,
          })),
        },
        {
          title: t("Videos", "视频"),
          desc: t(
            "I produced campus tour videos and student guides to help Chinese international students get oriented and find campus resources.",
            "我制作了校园导览视频和学生指南，帮助中国留学生熟悉校园、查找校内资源。"
          ),
          assets: [
            {
              type: "video",
              src: "/portfolio/cssa/videos/2024-lunar-new-year-gala.mp4",
              title: t("2024 Lunar New Year Gala", "2024 年春节联欢晚会"),
              aspectRatio: "16 / 9",
            },
          ],
          externalVideos: [
            {
              title: t("UCI Dorm Tour — A Look Inside ME Tower for Incoming Students", "UCI 宿舍导览｜带新生看看 ME Tower"),
              url: "https://xhslink.cn/o/rPSCittEeu",
              cover: "/portfolio/cssa/me-tower-cover.webp",
            },
            {
              title: t("UCI Restroom Review — Social Science Department (SSL 250/249)", "UCI 厕所测评｜Social Science Department SSL 250/249"),
              url: "https://xhslink.cn/o/9YF1st6o4Rh",
              cover: "/portfolio/cssa/restroom-review-cover.webp",
            },
          ],
        },
      ],
    },
  };

  const project = projects[slug];

  if (!project) {
    return (
      <Link to={portfolioPath}>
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
        to={portfolioPath}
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

        {project.recognition && <p><strong>{project.recognition}</strong></p>}

        {project.description && <p className="p">{project.description}</p>}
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

          {section.link && (
            <a className="btn btnGhost" href={section.link.url} target="_blank" rel="noreferrer">
              {section.link.label}
            </a>
          )}

          {section.assets?.length > 0 && (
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
                      style={{ aspectRatio: asset.aspectRatio }}
                      aria-label={asset.title}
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
          )}

          {section.externalVideos && (
            <div className="portfolioMediaGrid">
              {section.externalVideos.map((video) => (
                <figure key={video.url} className="portfolioMediaCard">
                  <a href={video.url} target="_blank" rel="noreferrer">
                    <img src={video.cover} alt={video.title} loading="lazy" />
                    <div className="portfolioExternalCaption">
                      <strong>{video.title}</strong>
                      <div>{t("View on RedNote", "在小红书查看")} ↗</div>
                    </div>
                  </a>
                </figure>
              ))}
            </div>
          )}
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

        .portfolioExternalCaption {
          padding: 14px 16px;
          line-height: 1.5;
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
