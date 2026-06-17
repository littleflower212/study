#!/bin/bash
set -e
cd "$(dirname "$0")"

echo "📦 安装依赖..."
npm install

echo "🔨 构建 Web 资源..."
npm run build

echo "📱 添加 Android 工程（若尚未添加）..."
if [ ! -d "android" ]; then
  npx cap add android
fi

echo "🍎 添加 iOS 工程（若尚未添加）..."
if [ ! -d "ios" ]; then
  npx cap add ios
fi

echo "🔄 同步到原生工程..."
npx cap sync

echo ""
echo "✅ 完成！接下来："
echo "  Android: npm run android  （需安装 Android Studio）"
echo "  iOS:     npm run ios      （需安装 Xcode，仅 Mac）"
echo ""
echo "  Android 打包 APK：在 Android Studio 中 Build → Build APK"
