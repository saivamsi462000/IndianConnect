export default function LogoBlock({ logo, logoError, onLogoError, size = 'nav' }) {
  return (
    <div className={`logo-card ${size}`}>
      {!logoError ? (
        <img
          src={logo}
          alt="DesiConnect Logo"
          className={`logo-image logo-${size}`}
          onError={onLogoError}
        />
      ) : (
        <div className={`logo-fallback ${size}`}>D</div>
      )}
    </div>
  );
}
