const slides = [...document.querySelectorAll('.shot')];
let current = 0;
document.querySelectorAll('.controls button').forEach((button,i) => {
  button.onclick = () => {
    slides[current].hidden = true;
    current = (current + (i ? 1 : -1) + slides.length) % slides.length;
    slides[current].hidden = false;
  };
});
const theme = document.querySelector('#theme');
function setDark(on) {
  document.documentElement.classList.toggle('dark',on);
  theme.setAttribute('aria-pressed',String(on));
}
try { setDark(localStorage.getItem('portfolio-theme') === 'dark'); } catch {}
theme.onclick = () => {
  const dark = !document.documentElement.classList.contains('dark');
  setDark(dark);
  try { localStorage.setItem('portfolio-theme',dark ? 'dark' : 'light'); } catch {}
};
const copy = document.querySelector('#copy');
copy.onclick = async () => {
  const email = document.querySelector('.contact-list a[href^="mailto:"]').href.slice(7);
  try {
    await navigator.clipboard.writeText(email);
    copy.textContent = 'Email copied';
    setTimeout(() => copy.textContent = 'Copy email address',2200);
  } catch { window.prompt('Copy email address',email); }
};
