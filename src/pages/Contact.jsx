import React from "react";

// ✅ 把二维码图片放到 src/assets 后再导入
import wechatQR from "../assets/wechat-qr.png";
import rednoteQR from "../assets/rednote-qr.png";

export default function Contact({ lang }) {
  const isZh = lang === "zh";
  const t = (en, zh) => (isZh ? zh : en);

  // ✅ 换成你的真实信息
  const email = "weva384@gmail.com";
  const location = t("Los Angeles / Irvine (US)", "四川 / 成都");

  // ✅ 有就填，没有就留空 ""
  const links = [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/evangelinewang-b00071330",
      note: t("Professional profile", "职业主页"),
    },
    {
      label: "TikTok",
      url: "",
      note: t("Short-form content", "短视频内容"),
    },
  ];

  // ✅ 二维码卡片（小红书 / 微信）
  const qrs = [
    {
      key: "wechat",
      label: t("WeChat", "微信"),
      note: t("Scan to add", "扫码添加"),
      img: wechatQR,
    },
    {
      key: "rednote",
      label: t("RedNote (Xiaohongshu)", "小红书"),
      note: t("Scan to view profile", "扫码查看主页"),
      img: rednoteQR,
    },
  ];

  const [copied, setCopied] = React.useState(false);
  const [qrOpen, setQrOpen] = React.useState(null); // {label,note,img} | null

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    }
  };

  return (
    <div>
      <div className="kicker">{t("Contact", "联系")}</div>
      <h1 className="h1">{t("Let’s connect", "联系我")}</h1>
      <p className="p">
        {t(
          "Fastest way to reach me is email. I can share artifacts (dashboards, reports, case materials) upon request.",
          "最快的方式是邮件联系。我也可以按需提供更多材料（dashboard、报告或案例细节）。"
        )}
      </p>

      <div className="grid grid2">
        {/* Contact Card */}
        <div className="card cardShadow">
          <div className="cardTitle">{t("Contact card", "联系名片")}</div>
          <div className="cardMeta">{t("Growth & Content Analytics", "增长与内容分析")}</div>

          <div style={{ marginTop: 12 }}>
            <div className="small">{t("Email", "邮箱")}</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ fontWeight: 800, letterSpacing: "-0.01em" }}>{email}</div>
              <button type="button" className="btn btnPrimary" onClick={handleCopy}>
                {copied ? t("Copied", "已复制") : t("Copy", "复制")}
              </button>
              <a className="btn btnGhost" href={`mailto:${email}`}>
                {t("Send email", "发邮件")}
              </a>
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            <div className="small">{t("Base", "所在地")}</div>
            <div className="p" style={{ marginBottom: 0 }}>{location}</div>
          </div>

          <div style={{ marginTop: 14 }}>
            <div className="small">{t("Focus", "方向")}</div>
            <ul className="list">
              <li>{t("Growth experiments & A/B testing", "增长实验与 A/B 测试")}</li>
              <li>{t("Content performance analysis", "内容表现分析")}</li>
              <li>{t("Dashboards & campaign reporting", "Dashboard 与活动复盘")}</li>
            </ul>
          </div>
        </div>

        {/* Links + QR */}
        <div className="card">
          <div className="cardTitle">{t("Links & QR", "链接与二维码")}</div>
          <div className="cardMeta">{t("Scan for WeChat / RedNote", "微信/小红书扫码")}</div>

          {/* QR cards */}
          <div className="grid grid2" style={{ marginTop: 10 }}>
            {qrs.map((q) => (
              <button
                key={q.key}
                type="button"
                className="card cardShadow qrCard"
                onClick={() => setQrOpen(q)}
                style={{ textAlign: "left", cursor: "pointer" }}
              >
                <div className="qrThumbWrap">
                  <img className="qrThumb" src={q.img} alt={q.label} />
                </div>
                <div style={{ marginTop: 10 }}>
                  <div className="cardTitle">{q.label}</div>
                  <div className="small">{q.note}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="section" />

          {/* Social link cards */}
          <div className="grid" style={{ gap: 12 }}>
            {links.map((l) => (
              <div key={l.label} className="card" style={{ padding: 14 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                  <div>
                    <div className="cardTitle" style={{ marginBottom: 2 }}>{l.label}</div>
                    <div className="small">{l.note}</div>
                  </div>

                  {l.url ? (
                    <a className="btn btnGhost" href={l.url} target="_blank" rel="noreferrer">
                      {t("Open", "打开")}
                    </a>
                  ) : (
                    <span className="small">{t("Not added yet", "暂未添加")}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="section" />
          <div className="card" style={{ borderStyle: "dashed" }}>
            <div className="cardTitle">{t("Suggested subject", "邮件主题建议")}</div>
            <div className="small">
              {t(
                "Subject: Portfolio — Growth & Content Analytics (Hongyun Wang)",
                "主题：作品集 — 增长与内容分析（王泓蕴）"
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="section">
        <div className="card cardShadow">
          <div className="sectionHeader" style={{ marginBottom: 0 }}>
            <div>
              <div className="cardTitle">
                {t("Interested in a quick intro call?", "想约一个简短沟通？")}
              </div>
              <div className="small">
                {t(
                  "Email me your availability and the role/team you’re hiring for.",
                  "邮件告诉我你的空闲时间与岗位/团队方向即可。"
                )}
              </div>
            </div>
            <a className="btn btnPrimary" href={`mailto:${email}`}>
              {t("Email me", "给我发邮件")}
            </a>
          </div>
        </div>
      </div>

      {/* QR Modal */}
      {qrOpen && (
        <div className="modalBackdrop" onClick={() => setQrOpen(null)}>
          <div className="modalCard" onClick={(e) => e.stopPropagation()}>
            <div className="modalHeader">
              <div>
                <div className="cardTitle" style={{ marginBottom: 2 }}>{qrOpen.label}</div>
                <div className="small">{qrOpen.note}</div>
              </div>
              <button className="btn btnGhost" onClick={() => setQrOpen(null)} type="button">
                Close
              </button>
            </div>
            <div className="modalBody">
              <img className="modalImg" src={qrOpen.img} alt={qrOpen.label} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}