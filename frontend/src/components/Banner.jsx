const ICONS = {
  error:   '✕',
  warning: '⚠',
  success: '✓',
  info:    'ℹ',
};

export default function Banner({ type = 'info', message, onClose }) {
  return (
    <div className={`banner ${type}`}>
      <span className="banner-icon">{ICONS[type]}</span>
      <span className="banner-msg">{message}</span>
      {onClose && (
        <button className="banner-close" onClick={onClose} aria-label="Fechar">×</button>
      )}
    </div>
  );
}
