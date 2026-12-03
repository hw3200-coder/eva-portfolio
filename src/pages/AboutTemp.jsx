import React from "react";

export default function About({ lang }) {
  const isZh = lang === "zh";
  return (
    <div>
      <div className="kicker">{isZh ? "关于我" : "About"}</div>
      <h1 className="h1">{isZh ? "职业定位与方法论" : "Identity & Analytical Approach"}</h1>

      {!isZh ? (
        <>
          <h2 className="h2">Identity</h2>
          <p className="p">
            I am a marketing analytics professional transitioning into Growth & Content Analytics.
            My work focuses on transforming performance data into structured decision-making — whether optimizing content
            distribution, evaluating campaign impact, or validating market opportunities.
          </p>

          <h2 className="h2">Professional Focus</h2>
          <p className="p">
            My background in film and media studies shaped my understanding of content and audience behavior. Through
            hands-on experience across social platforms and e-commerce, I moved from content execution to performance
            analysis, and from intuition-driven decisions to measurable optimization.
          </p>

          <h2 className="h2">Analytical Approach</h2>
          <p className="p">
            I build structured workflows to reduce uncertainty in decision-making, including multi-platform performance
            comparison, A/B experiment evaluation, campaign analysis, and category opportunity assessment. I work with
            Python, CSV-based datasets, Excel analysis, and cross-platform metrics — always with the goal of translating
            numbers into actionable strategy.
          </p>

          <h2 className="h2">Direction</h2>
          <p className="p">
            I am pursuing roles in Growth & Content Analytics where I can analyze user behavior at scale and design
            structured systems that connect creativity with measurable impact.
          </p>
        </>
      ) : (
        <>
          <h2 className="h2">职业定位</h2>
          <p className="p">
            我是一名正向增长与内容分析方向发展的营销分析从业者。我的工作核心在于将表现数据转化为结构化决策支持——无论是内容分发优化、营销活动评估，还是市场机会验证。
          </p>

          <h2 className="h2">专业发展</h2>
          <p className="p">
            电影与媒体研究背景让我理解内容与受众。在社交平台与电商实践中，我逐步从内容执行转向表现分析，从经验判断转向可量化优化。
          </p>

          <h2 className="h2">分析方法</h2>
          <p className="p">
            我擅长构建结构化分析流程以降低决策不确定性，包括多平台表现对比、A/B 实验评估、活动分析与品类机会判断。技术工具包括 Python、CSV 数据处理与 Excel 分析，并专注于将数据转化为可执行策略。
          </p>

          <h2 className="h2">未来方向</h2>
          <p className="p">
            我希望在增长与内容分析岗位持续深耕，构建连接创意与可量化表现的结构化增长体系。
          </p>
        </>
      )}
    </div>
  );
}