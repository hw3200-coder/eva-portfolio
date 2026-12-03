import React from "react";

export default function Resume({ lang }) {
  const isZh = lang === "zh";
  const t = (en, zh) => (isZh ? zh : en);

  // public 文件夹里的资源，用 / 开头引用
  const enPdf = "/resumes/resume-en.pdf";
  const zhPdf = "/resumes/resume-zh.pdf";

  const primaryPdf = isZh ? zhPdf : enPdf;
  const secondaryPdf = isZh ? enPdf : zhPdf;

  return (
    <div>
      <div className="kicker">{t("Resume", "简历")}</div>
      <h1 className="h1">{t("Resume (EN / ZH)", "中英文简历")}</h1>

      <p className="p">
        {t(
          "Download or preview the PDF versions below.",
          "你可以在下方下载或在线预览 PDF 版本。"
        )}
      </p>

      <div className="grid grid2">
        <div className="card cardShadow">
          <div className="cardTitle">{t("Primary version", "主要版本")}</div>
          <div className="cardMeta">{isZh ? "中文（ZH）" : "English (EN)"}</div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
            <a className="btn btnPrimary" href={primaryPdf} target="_blank" rel="noreferrer">
              {t("Open PDF", "打开 PDF")}
            </a>
            <a className="btn btnGhost" href={primaryPdf} download>
              {t("Download", "下载")}
            </a>
          </div>

          <div style={{ marginTop: 12 }}>
            <iframe
              title="Primary resume"
              src={primaryPdf}
              style={{
                width: "100%",
                height: 520,
                border: "1px solid var(--border)",
                borderRadius: 14,
              }}
            />
          </div>
        </div>

        <div className="card">
          <div className="cardTitle">{t("Other version", "另一个版本")}</div>
          <div className="cardMeta">{isZh ? "English (EN)" : "中文（ZH）"}</div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
            <a className="btn btnGhost" href={secondaryPdf} target="_blank" rel="noreferrer">
              {t("Open PDF", "打开 PDF")}
            </a>
            <a className="btn btnGhost" href={secondaryPdf} download>
              {t("Download", "下载")}
            </a>
          </div>

          <div style={{ marginTop: 12 }}>
            <iframe
              title="Secondary resume"
              src={secondaryPdf}
              style={{
                width: "100%",
                height: 520,
                border: "1px solid var(--border)",
                borderRadius: 14,
              }}
            />
          </div>
        </div>
      </div>

      <div className="section">
        <div className="card">
          <div className="cardTitle">{t("Tip", "提示")}</div>
          <p className="p" style={{ marginBottom: 0 }}>
            {t(
              "If the preview doesn’t load in some browsers, use “Open PDF”.",
              "如果某些浏览器不显示预览，请点击“打开 PDF”。"
            )}
          </p>
        </div>
      </div>
    </div>
  );
}