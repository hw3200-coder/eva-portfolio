import React from "react";
import { useParams, Link } from "react-router-dom";

export default function CaseDetail({ lang }) {
  const isZh = lang === "zh";
  const base = isZh ? "/zh" : "/en";
  const { slug } = useParams();

  const t = (en, zh) => (isZh ? zh : en);

  return (
    <div>
      <Link className="small" to={`${base}/case-studies`}>← {t("Back to cases", "返回案例")}</Link>

      <div style={{ marginTop: 12 }} />
      <div className="kicker">{t("Case study", "案例")}</div>
      <h1 className="h1">{t("Case Detail", "案例详情")} · {slug}</h1>

      <p className="p">
        {t(
          "Placeholder detail page. Next we will structure this as Context → Goal → Action → Results → Learnings and add screenshots/charts.",
          "占位详情页。下一步我们会按「背景→目标→行动→结果→复盘」完善，并加入截图/图表。"
        )}
      </p>

      <div className="card">
        <h2 className="h2">{t("Next: what we will add", "下一步我们会加")}</h2>
        <ul className="list">
          <li>{t("Problem / context", "问题与背景")}</li>
          <li>{t("Your role & responsibilities", "你的角色与职责")}</li>
          <li>{t("Method & workflow (Python/Excel/A-B)", "方法与流程（Python/Excel/A-B）")}</li>
          <li>{t("Artifacts: dashboard / creatives / screenshots", "证据：dashboard/创意/截图")}</li>
          <li>{t("Results & learnings", "结果与复盘")}</li>
        </ul>
      </div>
    </div>
  );
}