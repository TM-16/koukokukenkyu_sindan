/**
 * 診断結果カードをPNG画像としてダウンロードするスクリプト
 */
function setupSaveCardButton(getCurrentResultData) {
  const saveBtn = document.getElementById('save-card-btn');
  if (!saveBtn) return;

  saveBtn.addEventListener('click', async (e) => {
    e.preventDefault();

    const data = getCurrentResultData();
    if (!data) return;

    const btnText = saveBtn.querySelector('span');
    const originalText = btnText.textContent;
    btnText.textContent = '作成中...';

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      // 画面に表示されているキャラ画像要素を直接取得
      const domImg = document.getElementById('fairy-main-img');
      const charImg = (domImg && domImg.complete && domImg.naturalWidth > 0)
        ? domImg
        : await loadPlainImage(data.charImg);

      // QRコード画像（太陽光診断.png）を読み込み
      const qrImg = await loadPlainImage('image/太陽光診断.png');

      const pngUrl = await renderCardToPng(data, charImg, qrImg);
      triggerDownload(pngUrl, `my-eco-fairy_${data.score}percent.png`);

    } catch (err) {
      console.warn('ローカルファイル制限のためファイル選択フォールバックを起動します:', err);
      alert(
        '画像の取得に失敗しました。\n' +
        'ブラウザのセキュリティ制限により、ローカルファイルから画像を読み込めません。\n' +
        '画像を保存するには、Webサーバー経由でページを開いてください。'
      );
      openLocalImagePickerFallback(data);
    } finally {
      btnText.textContent = originalText;
    }
  });
}

// カード全体をCanvasに描画してDataURLを返す
async function renderCardToPng(data, charImg, qrImg) {
  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // 1. 外枠の背景（エメラルドグリーン）
  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, '#129789');
  bgGrad.addColorStop(1, '#1cb5a3');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  // 2. 内側の白い角丸カード
  const pad = 56;
  const cardW = size - pad * 2;
  const cardH = size - pad * 2;
  const radius = 44;

  drawRoundRect(ctx, pad, pad, cardW, cardH, radius);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // 3. 下部の薄黄色エリア
  ctx.save();
  drawRoundRect(ctx, pad, pad, cardW, cardH, radius);
  ctx.clip();
  ctx.fillStyle = '#fef6dc';
  ctx.fillRect(pad, 710, cardW, cardH - (710 - pad));
  ctx.restore();

  // 4. 上部テキスト「あなたは・・・」＆ タイプ名
  ctx.fillStyle = '#129789';
  ctx.font = 'bold 34px "Stick", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('あなたは・・・', size / 2, 155);

  ctx.fillStyle = '#ff6a00';
  ctx.font = 'bold 74px "Stick", sans-serif';
  ctx.fillText(data.typeTitle, size / 2, 260);

  // 5. 中央左：淡いミント色の丸背景 ＋ キャラクター画像
  const circleCenterX = 335;
  const circleCenterY = 495;
  const circleR = 165;

  ctx.fillStyle = '#f0faf8';
  ctx.beginPath();
  ctx.arc(circleCenterX, circleCenterY, circleR, 0, Math.PI * 2);
  ctx.fill();

  if (charImg) {
    const imgW = charImg.naturalWidth || charImg.width;
    const imgH = charImg.naturalHeight || charImg.height;
    const maxImgSize = 270;
    const ratio = Math.min(maxImgSize / imgW, maxImgSize / imgH);
    const drawW = imgW * ratio;
    const drawH = imgH * ratio;
    ctx.drawImage(
      charImg,
      circleCenterX - drawW / 2,
      circleCenterY - drawH / 2,
      drawW,
      drawH
    );
  }

  // 6. 中央右：「リサイクル度」バッジ ＋ パーセント表示
  const rightCenterX = 740;
  drawRoundRect(ctx, rightCenterX - 135, 385, 270, 56, 28);
  ctx.fillStyle = '#ff7b1c';
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 31px "Stick", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('リサイクル度', rightCenterX, 424);

  ctx.fillStyle = '#ff6a00';
  ctx.font = 'bold 142px "Stick", sans-serif';
  ctx.fillText(`${data.score}%`, rightCenterX, 585);

  // 7. 下部：強みボックス
  const boxX = 104;
  const boxY = 738;
  const boxW = size - 208;
  const boxH = 182;

  drawRoundRect(ctx, boxX, boxY, boxW, boxH, 32);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#f5d996';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  const badgeCenterX = boxX + 82;
  const badgeCenterY = boxY + boxH / 2;
  ctx.fillStyle = '#e8f6ef';
  ctx.beginPath();
  ctx.arc(badgeCenterX, badgeCenterY, 46, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2e7d32';
  ctx.font = 'bold 30px "Stick", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('強み', badgeCenterX, badgeCenterY + 11);

  ctx.fillStyle = '#444444';
  ctx.font = '500 27px "Kiwi Maru", sans-serif';
  ctx.textAlign = 'left';
  data.strengths.forEach((item, index) => {
    ctx.fillText(`✦ ${item}`, boxX + 156, boxY + 52 + index * 46);
  });

  // 8. 最下部ハッシュタグ
  ctx.fillStyle = '#129789';
  ctx.font = 'bold 28px "Stick", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('#私のエコ妖精', size / 2, 982);

  // 9. 右下にQRコード（image/太陽光診断.png）を控えめに配置
  if (qrImg && qrImg.naturalWidth > 0) {
    const qrSize = 72;
    const qrPad = 6;
    const qrBoxSize = qrSize + qrPad * 2;
    const qrX = pad + cardW - qrBoxSize - 24;
    const qrY = pad + cardH - qrBoxSize - 16;

    drawRoundRect(ctx, qrX, qrY, qrBoxSize, qrBoxSize, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#e6d7b0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.drawImage(qrImg, qrX + qrPad, qrY + qrPad, qrSize, qrSize);
  }

  return canvas.toDataURL('image/png');
}

// file:// 環境用：ユーザー選択で安全にDataURL化してキャラ入りPNGを生成
function openLocalImagePickerFallback(data) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        const pngUrl = await renderCardToPng(data, img, null);
        triggerDownload(pngUrl, `my-eco-fairy_${data.score}percent.png`);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };
  input.click();
}

function loadPlainImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function triggerDownload(url, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function drawRoundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}