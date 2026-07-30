import React from "react";
import { GitCommit, Mail, Send } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <div className="checker" />

      <footer className="footer">
        <div className="footer-left">
          <img
            src="/photos/logo.png"
            alt="GRID/26"
            className="footer-logo"
          />

          <h3>GRID/26</h3>

          <p className="footer-description">
            {t.footer.description}
          </p>
        </div>

        <div className="footer-center">
          <h4>{t.footer.developer}</h4>

          <div className="footer-info">
            <span>{t.footer.name}</span>
            <strong>Diyorbek Xojimurodov</strong>
          </div>

          <div className="footer-info">
            <span>{t.footer.role}</span>
            <strong>{t.footer.roleValue}</strong>
          </div>

          <div className="footer-info">
            <span>{t.footer.stack}</span>
            <strong>{t.footer.stackValue}</strong>
          </div>
        </div>

        <div className="footer-right">
          <h4>{t.footer.contact}</h4>

          <a
            href="https://github.com/xojimurodov"
            target="_blank"
            rel="noreferrer"
          >
            <GitCommit size={18} />
            GitHub
          </a>

          <a href="mailto:xojimurodovdiyorbek2@email.com">
            <Mail size={18} />
            Email
          </a>

          <a
            href="https://t.me/Xojimurodov9"
            target="_blank"
            rel="noreferrer"
          >
            <Send size={18} />
            Telegram
          </a>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.rights}</span>

          <span>
            {t.footer.madeBy} <b>Diyorbek Xojimurodov</b>
          </span>
        </div>
      </footer>
    </>
  );
};