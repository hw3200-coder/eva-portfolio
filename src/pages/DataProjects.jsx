import React from "react";
import { Link } from "react-router-dom";

// ✅ 确保图片在：src/assets/hot-category-summary.png
// 如果你文件名不一样，改这里：
import hotCategory from "../assets/hot-category-summary.png";

export default function DataProjects({ lang }) {
  const isZh = lang === "zh";
  const base = isZh ? "/zh" : "/en";
  const t = (en, zh) => (isZh ? zh : en);

  // --- Data projects cards (placeholder now; we will replace with real copy later) ---
  const projects = [
    {
      tag: t("CAMPAIGN ANALYTICS", "活动分析"),
      title: t(
        "Valentine Campaign — Performance Breakdown",
        "情人节活动 — 表现拆解"
      ),
      meta: t("Python · CSV automation · Excel reporting", "Python · CSV 自动化 · Excel 报告"),
      bullets: [
        t("Processed raw order CSV via Python", "使用 Python 处理原始订单 CSV"),
        t("Structured campaign metrics for comparison", "结构化活动指标进行对比"),
        t("Delivered category priority suggestions", "输出品类优先级建议"),
      ],
    },
    {
      tag: t("MARKET ANALYSIS", "市场分析"),
      title: t(
        "3D Product Opportunity — Multi-platform Scan",
        "3D 产品机会 — 多平台扫描"
      ),
      meta: t(
        "Cross-platform comparison · category filtering",
        "多平台对比 · 品类筛选"
      ),
      bullets: [
        t("Compared product data across marketplaces", "对比多个平台产品数据"),
        t("Filtered categories suited for 3D printing", "筛选适合 3D 打印的品类"),
        t("Proposed entry strategy & priorities", "提出进入策略与优先顺序"),
      ],
    },
    {
      tag: t("PERFORMANCE TRACKING", "表现追踪"),
      title: t(
        "Weekly Push Optimization Tracking",
        "周度 Push 优化跟踪"
      ),
      meta: t("Content selection · open-rate iteration", "内容筛选 · 打开率迭代"),
      bullets: [
        t("Selected content predicted to increase engagement", "挑选更可能提升互动的内容"),
        t("Tracked uplift after distribution", "追踪分发后的提升情况"),
        t("Iterated weekly based on data feedback", "基于数据反馈进行周度迭代"),
      ],
    },
  ];

  // --- Tool strip ---
  const tools = [
    "Python",
    "Pandas",
    "CSV",
    "Excel",
    t("Dashboard reporting", "报表可视化"),
    t("A/B analysis", "A/B 分析"),
    t("Campaign retrospectives", "活动复盘"),
  ];

  // ✅ Dashboard screenshots (add more later)
  const dashboards = [
    {
      img: hotCategory,
      title: t("Hot Category Summary", "高热品类 Summary"),
      note: t(
        "Category priority recommendation based on sales signals.",
        "基于销售信号给出品类优先级建议。"
      ),
    },
    // 你以后加新图就复制一条：
    // {
    //   img: anotherImg,
    //   title: t("...", "..."),
    //   note: t("...", "..."),
    // },
  ];

  return (
    <div>
      <div className="kicker">{t("Data projects", "数据项目")}</div>
      <h1 className="h1">{t("Analytics & Reporting Work", "分析与报告工作")}</h1>

      <p className="p">
        {t(
          "I build structured workflows to translate raw data into decisions — from CSV automation to dashboard-ready summaries.",
          "我构建结构化流程，将原始数据转化为决策支持 —— 从 CSV 自动化处理到可展示的报告。"
        )}
      </p>

      {/* TOOL STRIP */}
      <div className="card">
        <div className="badgeRow">
          {tools.map((x) => (
            <span key={x} className="badge">
              {x}
            </span>
          ))}
        </div>
      </div>

      {/* PROJECT CARDS */}
      <div className="section">
        <div className="sectionHeader">
          <h3 className="sectionTitle">{t("Projects", "项目")}</h3>
          <span className="small">
            {t("Execution-ready, data-forward", "执行导向，数据驱动")}
          </span>
        </div>

        <div className="grid grid3">
          {projects.map((p) => (
            <div key={p.title} className="card cardShadow">
              <div className="kicker">{p.tag}</div>
              <div className="cardTitle">{p.title}</div>
              <div className="cardMeta">{p.meta}</div>
              <ul className="list">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* DASHBOARD GALLERY */}
      <div className="section">
        <div className="sectionHeader">
          <h3 className="sectionTitle">{t("Dashboard samples", "Dashboard 示例")}</h3>
          <Link className="small" to={`${base}/case-studies`}>
            {t("See case studies →", "看案例 →")}
          </Link>
        </div>

        <div className="grid grid2">
          {dashboards.map((d) => (
            <DashboardCard key={d.title} d={d} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="section">
        <div className="card cardShadow">
          <div className="sectionHeader" style={{ marginBottom: 0 }}>
            <div>
              <div className="cardTitle">
                {t("Want the full report or code walkthrough?", "想看完整报告或代码思路？")}
              </div>
              <div className="small">
                {t("I can share artifacts on request.", "可按需提供更多材料与细节。")}
              </div>
            </div>
            <Link className="btn btnPrimary" to={`${base}/contact`}>
              {t("Contact", "联系")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -----------------------------
   Dashboard card + modal viewer
------------------------------ */

function DashboardCard({ d }) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button
        type="button"
        className="card cardShadow dashCard"
        onClick={() => setOpen(true)}
        style={{ textAlign: "left", cursor: "pointer" }}
      >
        <div className="dashThumbWrap">
          <img className="dashThumb" src={d.img} alt={d.title} />
        </div>
        <div style={{ marginTop: 10 }}>
          <div className="cardTitle">{d.title}</div>
          <div className="small">{d.note}</div>
        </div>
      </button>

      {open && (
        <div className="modalBackdrop" onClick={() => setOpen(false)}>
          <div className="modalCard" onClick={(e) => e.stopPropagation()}>
            <div className="modalHeader">
              <div>
                <div className="cardTitle" style={{ marginBottom: 2 }}>
                  {d.title}
                </div>
                <div className="small">{d.note}</div>
              </div>
              <button
                className="btn btnGhost"
                onClick={() => setOpen(false)}
                type="button"
              >
                Close
              </button>
            </div>

            <div className="modalBody">
              <img className="modalImg" src={d.img} alt={d.title} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}