import { useInstallPrompt } from '../hooks/useInstallPrompt';

export default function InstallBanner() {
  const { canInstall, isInstalled, install, showIOSGuide, dismissIOSGuide, isIOS } = useInstallPrompt();

  if (isInstalled) return null;

  return (
    <>
      {canInstall && (
        <div className="install-banner">
          <div className="install-banner-text">
            <span className="install-banner-icon">📱</span>
            <div>
              <div className="install-banner-title">安装到手机</div>
              <div className="install-banner-desc">像 App 一样使用，离线也能学</div>
            </div>
          </div>
          <button className="btn btn-primary install-banner-btn" onClick={install}>
            {isIOS ? '查看方法' : '安装'}
          </button>
        </div>
      )}

      {showIOSGuide && (
        <div className="install-modal-overlay" onClick={dismissIOSGuide}>
          <div className="install-modal" onClick={(e) => e.stopPropagation()}>
            <h3>📱 安装到 iPhone / iPad</h3>
            <ol className="install-steps">
              <li>点击 Safari 底部的 <strong>分享按钮</strong> <span className="share-icon">⬆️</span></li>
              <li>向下滑动，选择 <strong>「添加到主屏幕」</strong></li>
              <li>点击右上角 <strong>「添加」</strong></li>
            </ol>
            <p className="install-tip">添加后，从主屏幕打开即可全屏使用</p>
            <button className="btn btn-primary btn-block" onClick={dismissIOSGuide}>
              我知道了
            </button>
          </div>
        </div>
      )}
    </>
  );
}
