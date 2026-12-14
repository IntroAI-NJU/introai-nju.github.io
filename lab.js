'use strict';

const directory = document.querySelector('.layout nav');
const sections = Array.from(directory.querySelectorAll('a'), link => ({
  link, heading: document.getElementById(link.hash.slice(1))
}));
let active;
function markSection() {
  const threshold = document.querySelector('.mast').offsetHeight + 48;
  const current = sections.filter(s => s.heading.getBoundingClientRect().top <= threshold).pop();
  if (active === current) return;
  if (active) active.link.removeAttribute('aria-current');
  active = current;
  if (!active) return;
  active.link.setAttribute('aria-current', 'location');
  const box = directory.getBoundingClientRect();
  const pos = active.link.getBoundingClientRect();
  if (pos.top < box.top || pos.bottom > box.bottom) directory.scrollTop += pos.top-box.top-24;
  if (pos.left < box.left || pos.right > box.right) directory.scrollLeft += pos.left-box.left-10;
}
window.addEventListener('scroll',markSection,{passive:true});
window.addEventListener('resize',markSection);
markSection();

for (const pre of document.querySelectorAll('article pre')) {
  const block = document.createElement('div');
  block.className = 'snippet';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '复制';
  button.setAttribute('aria-live','polite');
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent);
      button.textContent = '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = '已选中';
    }
    setTimeout(()=>{button.textContent='复制';},1800);
  };
  pre.before(block);
  block.append(pre,button);
}
