'use strict';
const CARD_URL = 'https://kongs7788-afk.github.io/digital-card/kim-hye-jeong/';
const CARD_TITLE = '김혜정 교수 | 경운대학교 임상병리학과';
const $ = id => document.getElementById(id);
let toastTimer;
function toast(message) {
  const status = $('toast');
  status.textContent = message;
  status.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => status.classList.remove('show'), 2400);
}
function openDialog(id) {
  const dialog = $(id);
  if (!dialog.open) dialog.showModal();
}
async function copyLink() {
  try {
    await navigator.clipboard.writeText(CARD_URL);
    toast('명함 링크가 복사되었습니다.');
  } catch {
    openDialog('copy-dialog');
    $('copy-url').focus();
    $('copy-url').select();
  }
}
$('share').addEventListener('click', async () => {
  if (typeof navigator.share !== 'function') return copyLink();
  try { await navigator.share({title:CARD_TITLE, text:'김혜정 교수 온라인 명함', url:CARD_URL}); }
  catch (error) { if (error.name !== 'AbortError') await copyLink(); }
});
$('copy').addEventListener('click', copyLink);
$('qr').addEventListener('click', () => openDialog('qr-dialog'));
$('home').addEventListener('click', () => openDialog('home-dialog'));
for (const button of document.querySelectorAll('[data-close]')) {
  button.addEventListener('click', () => button.closest('dialog').close());
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
// Safari can preview a VCF directly in the native contact-import sheet.
if (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
  $('save-contact').removeAttribute('download');
}
