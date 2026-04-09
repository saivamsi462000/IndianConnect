import LogoBlock from './LogoBlock';

export default function Footer({ logo, logoError, onLogoError }) {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <div className="footer-logo-wrap">
          <LogoBlock logo={logo} logoError={logoError} onLogoError={onLogoError} size="footer" />
        </div>
        <div className="footer-brand-text">
          <div className="footer-title">DesiConnect USA</div>
          <div className="footer-subtitle">Trusted Indian Community Platform</div>
        </div>
      </div>
      This website was created by SAI VAMSI for the Indian community across the USA.
    </footer>
  );
}
