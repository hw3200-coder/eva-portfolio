import React from "react";

export default function Experience({ lang }) {
  const isZh = lang === "zh";
  const t = (en, zh) => (isZh ? zh : en);

  /* =========================
     EDUCATION (放最前)
  ==========================*/

  const education = {
    school: t("University of California, Irvine (UCI)", "加州大学欧文分校（UCI）"),
    degree: t("B.A. in Film & Media Studies", "电影与媒体研究 学士"),
    time: t("Sep 2022 – Jun 2025", "2022.09 – 2025.06"),
    bullets: [
      t(
        "GPA: 3.83/4.0; coursework includes Business Statistics (A), Intro to Information Management (A), Intro to Python Programming (A).",
        "GPA：3.83/4.0；相关课程：商业统计（A）、信息管理导论（A）、Python 编程导论（A）。"
      ),
      t(
        "Built a cross-disciplinary profile combining media training with analytics and growth execution.",
        "形成影视训练 + 数据分析 + 增长执行的跨学科能力结构。"
      ),
      t(
        "Honorable Mention (Top 5%); recognized as 'Best Event Organizer' by City of Irvine.",
        "荣誉：Honorable Mention（前 5%）；Irvine 市政府授予 Best Event Organizer。"
      ),
    ],
  };

  /* =========================
     PROFESSIONAL EXPERIENCE
  ==========================*/

  const experiences = [

    /* --- NEW: CURRENT 2026 ROLE --- */

    {
      company: "Purry Purry Inc.",
      role: t("Marketing Analytics & Growth (Current)", "营销分析与增长（现任）"),
      time: t("Los Angeles · 2026 – Present", "洛杉矶 · 2026 – 至今"),
      tags: ["AIGC Ads", "Instagram A/B", "Python", "Campaign Analytics"],
      bullets: [
        t(
          "Produced AIGC ad creatives and structured variant testing on Instagram to validate creative hypotheses.",
          "制作 AIGC 广告素材，并在 Instagram 上进行多版本结构化 A/B 测试验证创意假设。"
        ),
        t(
          "Designed and executed Instagram ad experiments, iterating on hooks, visual systems, and copy variations.",
          "设计并执行 Instagram 广告实验，围绕 Hook、视觉系统与文案变体进行迭代优化。"
        ),
        t(
          "Built a Python → CSV → Excel workflow to analyze campaign performance (e.g., Valentine campaign), generating structured dashboards for decision-making.",
          "构建 Python → CSV → Excel 分析流程，对情人节等活动进行结构化复盘并输出 Dashboard 支持决策。"
        ),
        t(
          "Translated raw order data into category prioritization insights and SKU-level performance signals.",
          "将原始订单数据转化为品类优先级与 SKU 层级表现信号。"
        ),
      ],
      outcome: t(
        "Focus: experiment-driven growth + structured campaign reporting.",
        "核心：实验驱动增长 + 结构化活动分析。"
      ),
    },

    /* --- Previous Purry Role --- */

    {
      company: "Purry Purry Inc.",
      role: t("Marketing Analyst Intern", "营销分析实习"),
      time: t("Los Angeles · Dec 2023 – Apr 2024", "洛杉矶 · 2023.12 – 2024.04"),
      tags: ["TikTok", "Dashboard", "A/B Testing", "Google Ads"],
      bullets: [
        t(
          "Built TikTok Shop dashboards to monitor daily sales trends and optimize e-commerce performance.",
          "搭建 TikTok Shop 销售 Dashboard，跟踪日度销售趋势并优化电商表现。"
        ),
        t(
          "Conducted A/B testing to evaluate content engagement and improve conversion quality.",
          "执行 A/B 测试评估内容互动质量并优化转化表现。"
        ),
        t(
          "Managed KOL engagement and community loops, improving customer retention by 70%.",
          "管理 KOL 与社群反馈闭环，客户留存提升 70%。"
        ),
        t(
          "Produced 60+ short-form videos achieving 10,000+ total views.",
          "产出 60+ 短视频，累计播放 10,000+。"
        ),
      ],
      outcome: t(
        "Key metric: +70% retention; structured dashboards + testing workflow.",
        "关键指标：留存 +70%；建立 Dashboard 与测试流程。"
      ),
    },

    /* --- Sina Weibo --- */

    {
      company: "Sina Weibo / 新浪微博",
      role: t("Social Analyst Intern", "社交分析实习"),
      time: t("Beijing · Jun 2024 – Sep 2024", "北京 · 2024.06 – 2024.09"),
      tags: ["Push Optimization", "Text Analysis", "Viral Marketing"],
      bullets: [
        t(
          "Managed million-follower film account; optimized push distribution to increase open rates by 8%.",
          "运营千万级影视账号，通过 push 分发优化实现打开率提升 8%。"
        ),
        t(
          "Created viral topic (#AlienBitsHachiware#) reaching 29.3M views and ranking #11 on entertainment trend list.",
          "策划热点话题 #AlienBitsHachiware#，获得 29.3M 浏览并登上娱乐热榜第 11。"
        ),
        t(
          "Published 20+ posts daily and optimized cross-platform content strategy.",
          "日更 20+ 内容并优化跨平台分发策略。"
        ),
      ],
      outcome: t(
        "Metrics: +8% open rate; 29.3M views; Top 11 trend ranking.",
        "指标：打开率 +8%；29.3M 浏览；热榜第 11。"
      ),
    },

    /* --- Math Magic --- */

    {
      company: "Math Magic / 数美万物",
      role: t("Marketing Analyst Intern", "市场分析实习"),
      time: t("Irvine · Dec 2024 – Apr 2025", "欧文 · 2024.12 – 2025.04"),
      tags: ["Market Scan", "KOL", "Multi-channel Activation"],
      bullets: [
        t(
          "Analyzed 3D-print product trends across platforms to identify high-demand categories.",
          "分析多平台 3D 打印产品趋势，识别高需求品类。"
        ),
        t(
          "Evaluated 1,000+ AI-generated content pieces to identify collaboration opportunities.",
          "评估 1,000+ AI 生成内容，识别潜在合作机会。"
        ),
        t(
          "Led Instagram, Discord and offline campaigns to increase platform awareness.",
          "主导 Instagram、Discord 与线下活动提升平台认知。"
        ),
      ],
      outcome: t(
        "Signal: 1,000+ AI assets analyzed; structured market opportunity scanning.",
        "信号：分析 1,000+ AI 内容；结构化市场机会扫描。"
      ),
    },
  ];

  /* =========================
     SKILLS
  ==========================*/

  const skills = [
    { k: t("Analytics", "分析"), v: "Python · CSV · Excel · Dashboarding" },
    { k: t("Experiment", "实验"), v: "A/B Testing · Hypothesis Design · Iteration" },
    { k: t("Growth", "增长"), v: "TikTok · Instagram Ads · Campaign Reporting" },
    { k: t("Creative", "创意"), v: "AIGC Ads · Short-form Hooks · Visual Systems" },
  ];

  return (
    <div>
      <div className="kicker">{t("Experience", "经历")}</div>
      <h1 className="h1">{t("Education & Professional Timeline", "教育与职业经历")}</h1>

      {/* EDUCATION FIRST */}
      <div className="section">
        <div className="sectionHeader">
          <h3 className="sectionTitle">{t("Education", "教育背景")}</h3>
        </div>
        <div className="card cardShadow">
          <div className="cardTitle">{education.school}</div>
          <div className="cardMeta">
            {education.degree} · {education.time}
          </div>
          <ul className="list" style={{ marginTop: 10 }}>
            {education.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* PROFESSIONAL EXPERIENCE */}
      <div className="section">
        <div className="sectionHeader">
          <h3 className="sectionTitle">{t("Professional Experience", "职业经历")}</h3>
        </div>

        <div className="grid" style={{ gap: 14 }}>
          {experiences.map((x) => (
            <div key={x.company + x.role} className="card cardShadow">
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <div className="cardTitle">{x.company}</div>
                  <div className="cardMeta">
                    {x.role} · {x.time}
                  </div>
                </div>
                <div className="badgeRow">
                  {x.tags.map((tag) => (
                    <span key={tag} className="badge badgePink">{tag}</span>
                  ))}
                </div>
              </div>

              <ul className="list" style={{ marginTop: 10 }}>
                {x.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div className="small" style={{ marginTop: 10 }}>
                <strong>{t("Focus:", "核心：")}</strong> {x.outcome}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SKILLS */}
      <div className="section">
        <div className="sectionHeader">
          <h3 className="sectionTitle">{t("Skills Snapshot", "能力概览")}</h3>
        </div>
        <div className="grid grid2">
          {skills.map((s) => (
            <div key={s.k} className="card">
              <div className="cardTitle">{s.k}</div>
              <div className="small">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}