import { useInstallPrompt } from '../hooks/useInstallPrompt';

export default function InstallGuide() {
  const { canInstall, isInstalled, install, showIOSGuide, dismissIOSGuide, isIOS } = useInstallPrompt();

  if (isInstalled) {
    return (
      <div className="card install-guide">
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem' }}>✅</div>
          <h3 style={{ fontWeight: 800, marginTop: 8 }}>已安装到手机</h3>
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginTop: 4 }}>
            可以从主屏幕直接打开学习
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="card install-guide">
        <h3 style={{ fontWeight: 800, marginBottom: 12 }}>📱 安装到手机</h3>

        {canInstall ? (
          <>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', lineHeight: 1.7, marginBottom: 16 }}>
              安装后可以像 App 一样从主屏幕打开，支持离线学习，更适合小朋友使用。
            </p>
            <button className="btn btn-primary btn-block" onClick={install}>
              {isIOS ? '查看安装方法' : '一键安装到手机'}
            </button>
          </>
        ) : (
          <div style={{ fontSize: '0.9rem', color: 'var(--text-light)', lineHeight: 1.8 }}>
            <p><strong>Android 手机：</strong></p>
            <p>用 Chrome 浏览器打开本页面，点击浏览器菜单 →「安装应用」或「添加到主屏幕」</p>
            <p style={{ marginTop: 12 }}><strong>iPhone / iPad：</strong></p>
            <p>用 Safari 浏览器打开，点击底部分享按钮 →「添加到主屏幕」</p>
          </div>
        )}

        <div style={{ marginTop: 16, padding: 12, background: 'var(--bg)', borderRadius: 12, fontSize: '0.85rem', color: 'var(--text-light)' }}>
          💡 手机和电脑需在同一 WiFi 下，用电脑 IP 地址访问（如 http://192.168.x.x:5173）
        </div>
      </div>

      {showIOSGuide && (
        <div className="install-modal-overlay" onClick={dismissIOSGuide}>
          <div className="install-modal" onClick={(e) => e.stopPropagation()}>
            <h3>📱 安装到 iPhone / iPad</h3>
            <ol className="install-steps">
              <li>点击 Safari 底部的 <strong>分享按钮</strong> <span className="share-icon">⬆️</span></li>
              <li>向下滑动，选择 <strong>「添加到主屏幕」</strong></li>
              <li>点击右上角 <strong>「添加」</strong></li>
            </ol>
            <button className="btn btn-primary btn-block" onClick={dismissIOSGuide}>
              我知道了
            </button>
          </div>
        </div>
      )}
    </>
  );
}
