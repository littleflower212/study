#!/bin/bash
# 从 zispace/hanyu-pinyin-audio 下载标准拼音录音到 public/audio/pinyin/
# 来源：https://github.com/zispace/hanyu-pinyin-audio
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/audio/pinyin"
BLEND="$OUT/blend"
CDN="https://cdn.jsdelivr.net/gh/zispace/hanyu-pinyin-audio@data"

mkdir -p "$OUT" "$BLEND"

encode() {
  python3 -c "import urllib.parse; print(urllib.parse.quote('$1'))"
}

download() {
  local label="$1"
  local url="$2"
  local dest="$3"
  if curl -sfL "$url" -o "$dest" && [ "$(wc -c < "$dest" | tr -d ' ')" -gt 200 ]; then
    echo "✓ $label"
  else
    rm -f "$dest"
    echo "✗ $label"
    return 1
  fi
}

remote() {
  local path=""
  for part in "$@"; do
    local enc
    enc=$(encode "$part")
    path="${path}/${enc}"
  done
  echo "${CDN}${path}"
}

echo "下载声母..."
for sym in b p m f d t n l g k h j q x zh ch sh r z c s y w; do
  url=$(remote "misc" "1-声母" "${sym}.mp3")
  download "声母 $sym" "$url" "$OUT/py-${sym}.mp3"
done

echo "下载韵母..."
download "韵母 a" "$(remote "github-hotoo" "audio" "a.mp3")" "$OUT/py-a.mp3"
for sym in o e i u ai ei ui ao ou iu ie er an en in un ang eng ing ong; do
  url=$(remote "misc" "1-韵母" "${sym}.mp3")
  download "韵母 $sym" "$url" "$OUT/py-${sym}.mp3"
done
download "韵母 ü" "$(remote "misc" "1-韵母" "ü.mp3")" "$OUT/py-v.mp3"
download "韵母 üe" "$(remote "misc" "1-韵母" "üe.mp3")" "$OUT/py-ve.mp3"
download "韵母 ün" "$(remote "misc" "1-韵母" "ün.mp3")" "$OUT/py-vn.mp3"

echo "下载整体认读..."
declare -A WHOLE=(
  [py-zhi]=zhī [py-chi]=chī [py-shi]=shí [py-ri]=rì
  [py-zi]=zì [py-ci]=cí [py-si]=sì [py-yi]=yī
  [py-wu]=wǔ [py-yu]=yú [py-ye]=yè [py-yue]=yuè
  [py-yuan]=yuán [py-yin]=yīn [py-yun]=yún [py-ying]=yīng
)

tone_file() {
  python3 -c "
p='$1'
tones=[('1','āēīōūǖ'),('2','áéíóúǘ'),('3','ǎěǐǒǔǚ'),('4','àèìòùǜ')]
t='1'
for n,chars in tones:
    if any(c in p for c in chars):
        t=n; break
plain=p
for a,b in [('ā','a'),('á','a'),('ǎ','a'),('à','a'),('ē','e'),('é','e'),('ě','e'),('è','e'),('ī','i'),('í','i'),('ǐ','i'),('ì','i'),('ō','o'),('ó','o'),('ǒ','o'),('ò','o'),('ū','u'),('ú','u'),('ǔ','u'),('ù','u'),('ǖ','ü'),('ǘ','ü'),('ǚ','ü'),('ǜ','ü')]:
    plain=plain.replace(a,b)
print(plain+t)
" 
}

for id in "${!WHOLE[@]}"; do
  py="${WHOLE[$id]}"
  file=$(tone_file "$py")
  url=$(remote "misc" "2-所有音节" "${file}.mp3")
  download "整体认读 $id" "$url" "$OUT/${id}.mp3"
done

echo "下载拼读..."
declare -A BLENDS=(
  [py-b]=ba [py-p]=pa [py-m]=ma [py-f]=fa [py-d]=da [py-t]=ta
  [py-n]=na [py-l]=la [py-g]=ga [py-k]=ka [py-h]=ha [py-j]=ji
  [py-q]=qi [py-x]=xi [py-zh]=zhi [py-ch]=chi [py-sh]=shi
  [py-r]=ri [py-z]=zi [py-c]=ci [py-s]=si [py-y]=yi [py-w]=wu
)

for id in "${!BLENDS[@]}"; do
  syl="${BLENDS[$id]}"
  url=$(remote "github-hotoo" "audio" "${syl}.mp3")
  download "拼读 $syl" "$url" "$BLEND/${id}.mp3"
done

count=$(find "$OUT" -name '*.mp3' | wc -l | tr -d ' ')
echo ""
echo "完成！共 ${count} 个 mp3 → public/audio/pinyin/"
