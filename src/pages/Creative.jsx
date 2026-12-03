import React from "react";

export default function Creative({ lang }) {
  const isZh = lang === "zh";
  const t = (en, zh) => (isZh ? zh : en);

  const tabs = [
    { key: "ads", label: t("Ads", "商业广告") },
    { key: "photo", label: t("Photography", "摄影作品") },
    { key: "tiktok", label: t("TikTok", "TikTok 视频") },
  ];

  const [active, setActive] = React.useState("ads");

  // 先用占位数据：后面你给我链接/图片，我们再替换成真实作品
  const items = {
    ads: [
      {
        title: t("AIGC Ad Creative Set (IG)", "AIGC 广告素材（IG）"),
        meta: t("Concept → variants → A/B testing", "概念 → 多版本 → A/B 测试"),
        desc: t(
          "A set of creatives produced for Instagram ads testing. (Replace with images later.)",
          "为 Instagram 广告测试制作的一组素材。（后续替换为真实图片）"
        ),
        link: "",
      },
      {
        title: t("Campaign Visual System", "活动视觉系统"),
        meta: t("Consistent layout · brand tone", "统一版式 · 品牌语气"),
        desc: t(
          "Banner and product image system used across campaign pages.",
          "用于活动页的 banner 与产品图视觉系统。"
        ),
        link: "",
      },
      {
        title: t("Short-form Ad Hooks", "短视频广告 Hook"),
        meta: t("Hook library · performance-driven", "Hook 库 · 表现导向"),
        desc: t(
          "Hook variations designed for short-form conversion.",
          "为短视频转化设计的多种 Hook 变体。"
        ),
        link: "",
      },
    ],
    photo: [
      {
        title: t("Portrait / Lifestyle", "人像 / 生活方式"),
        meta: t("Composition · light · mood", "构图 · 光线 · 氛围"),
        desc: t(
          "Photography portfolio placeholder. Replace with your photo series.",
          "摄影作品集占位。后续替换你的系列作品。"
        ),
        link: "",
      },
      {
        title: t("Product Photography", "产品摄影"),
        meta: t("Texture · details · clean background", "质感 · 细节 · 干净背景"),
        desc: t(
          "Product shots that support e-commerce conversion.",
          "支持电商转化的产品拍摄。"
        ),
        link: "",
      },
      {
        title: t("City / Travel", "城市 / 旅行"),
        meta: t("Storytelling frames", "叙事镜头"),
        desc: t(
          "A series of city frames, building narrative through sequences.",
          "通过组图叙事的城市镜头系列。"
        ),
        link: "",
      },
    ],
    tiktok: [
      {
        title: t("UGC-style Product Story", "UGC 风格产品故事"),
        meta: t("Script · filming · editing", "脚本 · 拍摄 · 剪辑"),
        desc: t(
          "TikTok content showing product + story + conversion angle.",
          "展示产品+故事+转化角度的 TikTok 内容。"
        ),
        link: "https://www.tiktok.com/",
      },
      {
        title: t("Customer Review Moment", "顾客返图故事"),
        meta: t("Review → narrative → CTA", "返图 → 小故事 → 引导"),
        desc: t(
          "Turned customer photo review into a short, warm brand story.",
          "把顾客返图变成有温度的品牌小故事。"
        ),
        link: "https://www.tiktok.com/",
      },
      {
        title: t("Seasonal Sale Creative", "节日促销创意"),
        meta: t("Valentine / Spring campaigns", "情人节 / 春季活动"),
        desc: t(
          "Short-form sale creatives designed for performance testing.",
          "用于表现测试的节日促销短视频素材。"
        ),
        link: "https://www.tiktok.com/",
      },
    ],
  };

  const list = items[active];

  return (
    <div>
      <div className="kicker">{t("Creative work", "创意作品")}</div>
      <h1 className="h1">{t("Ads · Photography · TikTok", "广告 · 摄影 · TikTok")}</h1>
      <p className="p">
        {t(
          "A creative portfolio that supports growth goals — with measurable intent and consistent visual systems.",
          "服务增长目标的创意作品集——强调可衡量的目的与统一的视觉系统。"
        )}
      </p>

      {/* Tabs */}
      <div className="card" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {tabs.map((tab) => {
          const on = active === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              className={`btn ${on ? "btnPrimary" : "btnGhost"}`}
              onClick={() => setActive(tab.key)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="section">
        <div className="grid grid3">
          {list.map((it) => (
            <div key={it.title} className="card cardShadow">
              <div className="cardTitle">{it.title}</div>
              <div className="cardMeta">{it.meta}</div>
              <p className="p">{it.desc}</p>

              {it.link ? (
                <a className="btn btnGhost" href={it.link} target="_blank" rel="noreferrer">
                  {t("Open link", "打开链接")}
                </a>
              ) : (
                <span className="small">{t("Add links/images later.", "后续添加链接/图片。")}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Note */}
      <div className="section">
        <div className="card">
          <div className="cardTitle">{t("Next step", "下一步")}</div>
          <p className="p" style={{ marginBottom: 0 }}>
            {t(
              "Send me your best 6–12 assets (images or TikTok links). I’ll turn this into a real gallery with preview and filtering.",
              "你给我 6–12 个精选素材（图片或 TikTok 链接），我会把这里升级成真实的作品墙（预览 + 筛选）。"
            )}
          </p>
        </div>
      </div>
    </div>
  );
}