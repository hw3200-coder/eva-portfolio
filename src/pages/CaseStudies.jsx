import React from "react";
import { Link } from "react-router-dom";

export default function CaseStudies({ lang }) {
  const isZh = lang === "zh";
  const base = isZh ? "/zh" : "/en";
  const t = (en, zh) => (isZh ? zh : en);

  const cases = [
    {
      id: "purry-growth",
      tag: t("E-COMMERCE GROWTH", "电商增长"),
      title: t("Purry Purry — Campaign Analytics & A/B Testing", "Purry Purry — 活动复盘与 A/B 测试"),
      meta: t("TikTok Ops · IG Ads A/B · Python → Excel reporting", "TikTok 运营 · IG 广告 A/B · Python → Excel 复盘"),
      bullets: [
        t("Built repeatable reporting workflow for each campaign", "为每次 campaign 建立可复用的复盘流程"),
        t("Designed and evaluated creative A/B tests on Instagram", "在 Instagram 设计并评估创意 A/B 测试"),
        t("Turned insights into next-week actions & priorities", "将洞察转化为下周行动与优先级"),
      ],
      pills: [t("A/B testing", "A/B 测试"), t("Dashboards", "报表"), t("Execution", "执行")],
      to: `${base}/case-studies/purry-growth`,
      pink: true,
    },
    {
      id: "weibo-push",
      tag: t("CONTENT DISTRIBUTION", "内容分发"),
      title: t("Weibo Film Ops — Push Optimization Execution", "微博影视运营 — Push 优化执行"),
      meta: t("Weekly content selection · title writing · uplift tracking", "周度选题 · 标题与文案 · 效果跟踪"),
      bullets: [
        t("Execution-optimized workflow: pick content predicted to perform", "执行优化型流程：挑选更可能提升点击/打开的内容"),
        t("Wrote push titles & copy; shipped weekly at scale", "撰写 push 标题与文案，规模化周度执行"),
        t("Tracked performance and iterated based on results", "跟踪表现并基于结果迭代"),
      ],
      pills: [t("Content analytics", "内容分析"), t("Ops", "运营"), t("Iteration", "迭代")],
      to: `${base}/case-studies/weibo-push`,
      pink: false,
    },
    {
      id: "mathmagic-market",
      tag: t("MARKET OPPORTUNITY", "市场机会"),
      title: t("Math Magic — Market Opportunity & Multi-Platform Analysis", "Math Magic — 市场机会与多平台分析"),
      meta: t("3D-print AI design platform · US offline growth · competitor scan", "AI 3D 设计平台 · 美国线下增长 · 平台对比"),
      bullets: [
        t("Drove platform awareness via campus & local art markets", "利用校园资源与线下集市提升平台认知"),
        t("Compared product opportunities across platforms for 3D-print fit", "对比多平台数据，判断 3D Print 适配品类机会"),
        t("Proposed category priorities & go-to-market actions", "输出品类优先级建议与 GTM 动作"),
      ],
      pills: [t("Research", "研究"), t("Strategy", "策略"), t("Growth", "增长")],
      to: `${base}/case-studies/mathmagic-market`,
      pink: true,
    },
  ];

  return (
    <div>
      <div className="kicker">{t("Case studies", "案例研究")}</div>
      <h1 className="h1">{t("Execution-Optimized Case Studies", "执行优化型案例集")}</h1>
      <p className="p">
        {t(
          "I structure cases around Context → Goal → Action → Results → Learnings, with a focus on measurable execution and repeatable workflows.",
          "我以「背景 → 目标 → 行动 → 结果 → 复盘」结构呈现案例，强调可衡量的执行与可复用的流程。"
        )}
      </p>

      <div className="section">
        <div className="sectionHeader">
          <h3 className="sectionTitle">{t("Selected cases", "精选案例")}</h3>
          <Link className="small" to={`${base}/data`}>
            {t("See data projects →", "看数据项目 →")}
          </Link>
        </div>

        <div className="grid grid3">
          {cases.map((c) => (
            <Link key={c.id} to={c.to} className={`card ${c.pink ? "cardShadow" : ""}`}>
              <div className="kicker">{c.tag}</div>
              <div className="cardTitle">{c.title}</div>
              <div className="cardMeta">{c.meta}</div>
              <ul className="list">
                {c.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <div className="badgeRow" style={{ marginTop: 12 }}>
                {c.pills.map((p) => (
                  <span key={p} className={`badge ${c.pink ? "badgePink" : ""}`}>{p}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="card">
          <h2 className="h2">{t("Case format", "案例结构")}</h2>
          <div className="grid grid2">
            <div className="card">
              <div className="cardTitle">{t("Context & Goal", "背景与目标")}</div>
              <p className="p" style={{ marginBottom: 0 }}>
                {t("Define the scenario, constraints, and success metrics.", "定义场景、限制条件与成功指标。")}
              </p>
            </div>
            <div className="card">
              <div className="cardTitle">{t("Action & Results", "行动与结果")}</div>
              <p className="p" style={{ marginBottom: 0 }}>
                {t("Show execution steps, outputs, and measurable outcomes.", "呈现执行步骤、产出与可衡量结果。")}
              </p>
            </div>
            <div className="card">
              <div className="cardTitle">{t("Learnings", "复盘与沉淀")}</div>
              <p className="p" style={{ marginBottom: 0 }}>
                {t("Summarize what worked, what didn’t, and next iteration.", "总结有效点/问题点与下一轮迭代方向。")}
              </p>
            </div>
            <div className="card">
              <div className="cardTitle">{t("Artifacts", "证据与材料")}</div>
              <p className="p" style={{ marginBottom: 0 }}>
                {t("Dashboards, screenshots, creatives, and links.", "dashboard、截图、创意素材与链接。")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}