import React from "react";
import { Link } from "react-router-dom";

export default function Home({ lang }) {
  const isZh = lang === "zh";
  const base = isZh ? "/zh" : "/en";
  const t = (en, zh) => (isZh ? zh : en);

  const metrics = [
    {
      title: t("Growth & Content Analytics", "增长与内容分析"),
      desc: t("Translate performance data into actionable strategy.", "把表现数据转化为可执行策略。"),
    },
    {
      title: t("A/B Testing & Optimization", "A/B 测试与优化"),
      desc: t("Experiment-driven creative + distribution decisions.", "用实验驱动创意与投放决策。"),
    },
    {
      title: t("Dashboards & Reporting", "Dashboard 与复盘"),
      desc: t("Python/Excel → structured reporting & insights.", "Python/Excel → 结构化复盘与洞察。"),
    },
  ];

  const featured = [
    {
      type: t("CASE STUDY", "案例"),
      title: t("Purry Purry — Campaign Analytics", "Purry Purry — 活动分析复盘"),
      meta: t("IG Ads A/B · TikTok Ops · Python reporting", "IG 广告 A/B · TikTok 运营 · Python 复盘"),
      bullets: [
        t("Built repeatable campaign reporting workflow", "搭建可复用的活动复盘流程"),
        t("A/B-tested creatives to validate hypotheses", "通过 A/B 测试验证创意假设"),
        t("Converted insights into next actions", "将洞察转化为行动建议"),
      ],
      to: `${base}/case-studies`,
      pink: true,
    },
    {
      type: t("DATA PROJECT", "数据项目"),
      title: t("Valentine Campaign Report", "情人节活动数据报告"),
      meta: t("CSV → Excel → visualization workflow", "CSV → Excel → 可视化流程"),
      bullets: [
        t("Automated data processing in Python", "用 Python 自动化数据处理"),
        t("Created clean reporting tables", "输出清晰的复盘表格"),
        t("Suggested category priorities", "给出品类优先级建议"),
      ],
      to: `${base}/data`,
      pink: false,
    },
    {
      type: t("CREATIVE", "创意"),
      title: t("Ads / Photography / TikTok", "广告 / 摄影 / TikTok"),
      meta: t("Creative assets with measurable intent", "以可衡量目标驱动的创意产出"),
      bullets: [
        t("AIGC ad production for speed", "AIGC 广告制作提效"),
        t("Short-form storytelling for conversion", "短视频叙事服务转化"),
        t("Consistent visual system", "统一视觉系统"),
      ],
      to: `${base}/creative`,
      pink: true,
    },
  ];

  const tools = [
    "Python",
    "Pandas",
    "CSV",
    "Excel",
    t("A/B Testing", "A/B 测试"),
    t("Dashboard", "可视化报表"),
    "Instagram Ads",
    "TikTok",
  ];

  return (
    <div className="page container">
      {/* HERO */}
      <div className="hero">
        {/* left */}
        <div className="card cardShadow" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="kicker">{t("Portfolio", "作品集")}</div>

          <h1 className="heroTitle" style={{ marginBottom: 16 }}>
            {t("Growth & Content Analyst", "增长与内容分析师")}
            <span style={{ 
              fontSize: '0.8em', // 缩小比例
              fontWeight: 400, 
              display: 'inline-block', 
              marginLeft: '12px', // 间距
              verticalAlign: 'middle',
              color: 'var(--muted)'
            }}>
              {t("Marketing Analytics × Creative Strategy", "营销分析 × 创意策略")}
            </span>
          </h1>

          <p className="p">
            {t(
              "Execution-first and data-backed — I turn content performance signals into experiments, reporting, and next actions.",
              "偏执行、强数据——把内容表现信号转化为实验、复盘与下一步行动。"
            )}
          </p>

          {/* CTAs 移动到了这里，放在 Open to 之前 */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 8, marginBottom: 20 }}>
            <Link className="btn btnPrimary" to={`${base}/case-studies`}>
              {t("View Case Studies", "看案例")}
            </Link>
            <Link className="btn btnGhost" to={`${base}/resume`}>
              {t("Resume", "简历")}
            </Link>
            <Link className="btn btnGhost" to={`${base}/data`}>
              {t("Data Projects", "数据项目")}
            </Link>
          </div>

          {/* Open to 区块，利用 margin-top: auto 压到底部，解决留白问题 */}
          <div className="openToSection" style={{ marginTop: 13 }}>
            <div className="kicker kickerBold">{t("Open to", "求职方向")}</div>
            <div className="openToText">
              {t(
                "Growth Analyst · Content Analyst · Marketing Analyst (Performance)",
                "增长分析 · 内容分析 · 营销/投放分析"
              )}
            </div>

            {/* badges */}
            <div className="badgeRow" style={{ marginTop: 20 }}>
              <span className="badge">{t("Execution-driven", "执行导向")}</span>
              <span className="badge badgePink">{t("A/B testing", "A/B 测试")}</span>
              <span className="badge">{t("Dashboards", "可视化报表")}</span>
              <span className="badge badgePink">{t("Content analytics", "内容分析")}</span>
            </div>
          </div>
        </div>

        {/* right: Profile Card */}
        <div className="card cardShadow profileCard">
          <div className="kicker">{t("Profile", "个人名片")}</div>

          <div className="avatarWrap">
            <img className="avatarImg" src="/avatar.jpg" alt="Profile" />
          </div>

          <div style={{ marginTop: 12 }}>
            <div className="cardTitle">{t("Hongyun (Eva) Wang", "王泓蕴（Eva）")}</div>
            <div className="small">{t("Growth & Content Analyst", "增长与内容分析")}</div>
          </div>

          <div style={{ marginTop: 16 }}>
            <Link className="btn btnPrimary" style={{ width: '100%' }} to={`${base}/contact`}>
              {t("Contact", "联系")}
            </Link>
          </div>
        </div>
      </div>

      {/* METRICS & 后面部分保持不变... */}
      <div className="section">
        <div className="sectionHeader">
          <h3 className="sectionTitle">{t("Core strengths", "核心优势")}</h3>
          <span className="small">{t("Data-forward, execution-ready", "数据感强，能落地执行")}</span>
        </div>
        <div className="grid grid3">
          {metrics.map((m) => (
            <div key={m.title} className="card">
              <div className="cardTitle">{m.title}</div>
              <p className="p" style={{ marginBottom: 0 }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="sectionHeader">
          <h3 className="sectionTitle">{t("Featured work", "精选内容")}</h3>
          <Link className="small" to={`${base}/creative`}>{t("See more →", "查看更多 →")}</Link>
        </div>
        <div className="grid grid3">
          {featured.map((f) => (
            <Link key={f.title} to={f.to} className={`card ${f.pink ? "cardShadow" : ""}`}>
              <div className="kicker">{f.type}</div>
              <div className="cardTitle">{f.title}</div>
              <div className="cardMeta">{f.meta}</div>
              <ul className="list">
                {f.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </Link>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="sectionHeader">
          <h3 className="sectionTitle">{t("Tools & workflow", "工具与流程")}</h3>
          <span className="small">{t("Python → CSV → Excel → reporting", "Python → CSV → Excel → 复盘")}</span>
        </div>
        <div className="card">
          <div className="badgeRow">
            {tools.map((x) => <span key={x} className="badge">{x}</span>)}
          </div>
        </div>
      </div>

      <div className="section">
        <div className="card cardShadow">
          <div className="sectionHeader" style={{ marginBottom: 0 }}>
            <div>
              <div className="cardTitle">{t("Want to discuss a role or project?", "想聊岗位或项目合作？")}</div>
              <div className="small">{t("Email is the fastest way to reach me.", "邮件最快联系到我。")}</div>
            </div>
            <Link className="btn btnPrimary" to={`${base}/contact`}>{t("Contact", "联系")}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}