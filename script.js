const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const card = document.querySelector('#profile-card');
const cardFaces = [...document.querySelectorAll('.card-face')];

function setTheme(theme) {
  root.dataset.theme = theme;
  const light = theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(light));
  themeToggle.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} theme`);
  themeToggle.querySelector('.theme-label').textContent = `${light ? 'Dark' : 'Light'} mode`;
  document.querySelector('meta[name="theme-color"]').content = light ? '#f3f1f8' : '#0b0e16';
}

let savedTheme;
try { savedTheme = localStorage.getItem('profile-card-theme'); } catch { /* Storage may be unavailable in private browsing. */ }
setTheme(savedTheme === 'light' ? 'light' : 'dark');

themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('profile-card-theme', next); } catch { /* The current page still updates without storage. */ }
});

function showCardBack(showBack) {
  card.classList.toggle('is-flipped', showBack);
  const visibleFace = cardFaces[showBack ? 1 : 0];
  const hiddenFace = cardFaces[showBack ? 0 : 1];
  visibleFace.inert = false;
  visibleFace.setAttribute('aria-hidden', 'false');
  visibleFace.querySelector('[data-flip]').focus({ preventScroll: true });
  hiddenFace.inert = true;
  hiddenFace.setAttribute('aria-hidden', 'true');
}
document.querySelectorAll('[data-flip]').forEach(button => button.addEventListener('click', () => showCardBack(!card.classList.contains('is-flipped'))));

document.querySelectorAll('.magnetic').forEach(element => {
  element.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const bounds = element.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    element.style.transform = `translate(${x * .13}px, ${y * .18}px)`;
  });
  element.addEventListener('pointerleave', () => { element.style.transform = ''; });
});

document.querySelectorAll('[data-download]').forEach(button => button.addEventListener('click', () => {
  const isBack = card.classList.contains('is-flipped');
  const light = root.dataset.theme === 'light';
  const canvas = document.createElement('canvas');
  const scale = 2;
  canvas.width = 800 * scale;
  canvas.height = 980 * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  const colors = light
    ? { base:'#f4f1fb', card:'#ffffff', ink:'#202134', muted:'#6c6d80', accent:'#7456dc', line:'rgba(30,33,50,.16)', pill:'#f1eff7' }
    : { base:'#0c101a', card:'#171c2a', ink:'#f2f2f4', muted:'#a2a7b5', accent:'#b7a4ff', line:'rgba(255,255,255,.16)', pill:'#242938' };
  const gradient = ctx.createLinearGradient(0, 0, 800, 980);
  gradient.addColorStop(0, colors.base); gradient.addColorStop(1, light ? '#e7e3f1' : '#111725');
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 800, 980);
  const glow = ctx.createRadialGradient(390, 390, 30, 400, 430, 400);
  glow.addColorStop(0, light ? 'rgba(116,86,220,.18)' : 'rgba(116,86,220,.24)'); glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 800, 980);
  ctx.fillStyle = colors.card; ctx.strokeStyle = colors.line; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(90, 55, 620, 870, 34); ctx.fill(); ctx.stroke();
  ctx.fillStyle = colors.ink; ctx.font = '700 12px "DM Sans", sans-serif'; ctx.fillText(isBack ? 'A LITTLE MORE / 02' : 'PROFILE / 01', 130, 103);
  if (!isBack) {
    const avatar = ctx.createRadialGradient(340, 300, 3, 400, 350, 100);
    avatar.addColorStop(0, '#7866a4'); avatar.addColorStop(1, colors.pill);
    ctx.fillStyle = avatar; ctx.beginPath(); ctx.arc(400, 335, 86, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = colors.ink; ctx.font = '600 54px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('BA', 400, 363);
    ctx.fillStyle = colors.accent; ctx.font = '700 13px "DM Sans", sans-serif'; ctx.fillText('FULL STACK ENGINEER', 400, 492);
    ctx.fillStyle = colors.ink; ctx.font = '600 42px Manrope, sans-serif'; ctx.fillText('Brendan Aucoin', 400, 555);
    ctx.fillStyle = colors.muted; ctx.font = '15px "DM Sans", sans-serif'; ctx.fillText('Thrives in fast-moving, high-ownership teams.', 400, 590);
    const tags = ['Distributed Systems', 'System Design', 'TypeScript'];
    ctx.font = '13px "DM Sans", sans-serif';
    const widths = tags.map(tag => ctx.measureText(tag).width + 30);
    const gap = 10; let x = (800 - widths.reduce((sum, width) => sum + width, 0) - gap * 2) / 2;
    tags.forEach((tag, i) => { ctx.fillStyle = colors.pill; ctx.beginPath(); ctx.roundRect(x, 730, widths[i], 40, 20); ctx.fill(); ctx.fillStyle = colors.muted; ctx.textAlign = 'center'; ctx.fillText(tag, x + widths[i] / 2, 755); x += widths[i] + gap; });
  } else {
    ctx.fillStyle = colors.ink; ctx.font = '500 42px Manrope, sans-serif'; ctx.fillText("Shipping isn't the", 130, 300); ctx.fillText('finish line.', 130, 350);
    ctx.fillStyle = colors.muted; ctx.font = '16px "DM Sans", sans-serif';
    ["I like getting things built and shipped quickly without", "sacrificing reliability, something three years at a startup", "really drilled into me. Staying curious keeps me sharp", "there, especially with AI, since I'm always looking for", "ways to use it to build better, not just more. I also like", "staying close to what I ship after it's out, keeping an eye", "on things so small issues get caught before they turn into", "real ones."].forEach((line, i) => ctx.fillText(line, 130, 410 + i * 28));
    ctx.fillStyle = colors.ink; ctx.font = '14px "DM Sans", sans-serif';
    ctx.fillText('GitHub  ·  github.com/baucoin3', 130, 690);
    ctx.fillText('LinkedIn  ·  linkedin.com/in/brendan-aucoin-11ab2a372/', 130, 730);
    ctx.fillText('Email  ·  bq.aucoin3@gmail.com', 130, 770);
  }
  ctx.strokeStyle = colors.line; ctx.beginPath(); ctx.moveTo(130, 830); ctx.lineTo(670, 830); ctx.stroke();
  ctx.fillStyle = colors.muted; ctx.font = '13px "DM Sans", sans-serif'; ctx.textAlign = 'left'; ctx.fillText('Dec 19th 2026', 130, 862);
  const link = document.createElement('a');
  link.download = `brendan-aucoin-profile-${isBack ? 'about' : 'profile'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}));

