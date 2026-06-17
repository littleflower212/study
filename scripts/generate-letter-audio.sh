#!/bin/bash
# 用 Microsoft 神经网络语音生成标准字母名（只读字母，无多余词）
set -e
DIR="$(cd "$(dirname "$0")/.." && pwd)/public/audio/letters"
mkdir -p "$DIR"
VOICE="en-US-JennyNeural"

if ! command -v edge-tts &>/dev/null; then
  echo "正在安装 edge-tts..."
  pip3 install edge-tts
fi

generate() {
  local id="$1"
  local letter="$2"
  edge-tts --voice "$VOICE" --text "$letter" --write-media "$DIR/${id}.mp3"
  echo "✓ ${id}.mp3 ← ${letter}"
}

for letter in A B C D E F G H I J K L M N O P Q R S T U V W X Y Z; do
  id=$(echo "$letter" | tr '[:upper:]' '[:lower:]')
  generate "$id" "$letter"
done

echo ""
echo "完成！共生成 26 个字母发音 → public/audio/letters/*.mp3"
