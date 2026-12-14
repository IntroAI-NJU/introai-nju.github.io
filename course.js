'use strict';

const $ = selector => document.querySelector(selector);
const main = $('#content');
const links = [...document.querySelectorAll('#navigation a')];
const list = $('#semester-list');
const switcher = $('#switch');
const menu = $('#menu');
let term, course, page;

function resource(path) {
  if (/^https?:/.test(path)) return path;
  return course.downloads?.[path] ?? term + '/' + path;
}
const external = (url, text, cls = '', title = '') =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer" class="${cls}"${title ? ` aria-label="${title}" title="${title}"` : ''}>${text}</a>`;
const slide = n => resource(`slides/lec${course.slides?.[n] ?? n}.pdf`);
const hw = n => resource(`files/${course.hwPrefix}-${n}.pdf`);
const project = n => resource(`project${n}.html`);
const pad = n => String(n).padStart(2, '0');
const due = d => d === '选做' ? '选做' : d.replace('.', ' 月 ') + ' 日截止';
const heading = text => `<h2>${emblem(page)}${text}</h2>`;

function weekReadings(w) {
  const book = w.book ? `<span class="book">${icon('book')}${w.book}</span>` : '';
  const links = (w.more || []).map(([text, path]) =>
    external(resource(path), text + icon(path.endsWith('.zip') ? 'download' : 'out'))
  ).join('');
  return book + links;
}

function weekTasks(w) {
  const tasks = [];
  function add(url, label, symbol, color, [name, date]) {
    const chip = external(url, icon(symbol) + label, 'chip ' + color, label + ' · ' + name);
    const deadline = date === '选做' ? date : date + ' 截止';
    tasks.push(`<div>${chip}<span>${deadline}</span></div>`);
  }
  if (w.hw) add(hw(w.hw), '作业 ' + w.hw, 'file', 'purple', course.homework[w.hw-1]);
  if (w.project != null) add(project(w.project), '实验 ' + w.project, 'code', 'green', course.projects[w.project]);
  return tasks.join('');
}

function weekRow(w, i) {
  const info = `<div class="when"><div class="week">第 ${pad(i+1)} 周</div><div class="date">${w.date}</div></div>`;
  if (w.break) return `<li class="week-block holiday"><div class="grid">${info}<div>${w.break}</div></div></li>`;
  const dash = '<span class="dash">—</span>';
  const lectures = w.lectures.map(([n, name, en]) =>
    `<div class="lecture"><div><strong>${name}</strong><span lang="en">${en}</span></div>`+
    external(slide(n),icon('slides')+'课件','chip blue',`第 ${n} 讲 · ${name}（PDF）`)+'</div>').join('');
  return `<li class="week-block">
    <div class="grid">
      ${info}
      <div class="lectures">${lectures}</div>
      <div class="readings" role="group" aria-label="教材与拓展阅读">${weekReadings(w) || dash}</div>
      <div class="tasks">${weekTasks(w) || dash}</div>
    </div>
  </li>`;
}

function calendar() {
  main.innerHTML = `<div class="section-bar">
    ${heading('课程日历')}
    <label class="search">${icon('search')}<input id="query" autocomplete="off" type="search" aria-label="搜索课程、阅读、作业或实验" placeholder="搜索课程、阅读、作业…"><kbd>/</kbd></label>
    </div>
    <div class="paper schedule">
      <div class="grid columns" aria-hidden="true">
        <div class="when"><span>周次</span><span>日期</span></div>
        <span>课程主题</span><span>课件</span><span>教材与拓展阅读</span><span>作业与实验</span>
      </div>
      <ol>${course.weeks.map(weekRow).join('')}</ol>
      <div id="empty" hidden>没有找到匹配的课程。<button type="button" class="action">清空搜索</button></div>
    </div>
    <span id="result" class="sr" role="status"></span>
    <div class="notes">日期均为${course.label}学期的教学安排。</div>`;
  const rows = [...main.querySelectorAll('.week-block')];
  const search = $('#query');
  if (matchMedia('(max-width:720px)').matches) search.placeholder = '搜索课程、阅读';
  const compact = s => s.toLowerCase().replace(/[\s.·\/\-]/g, '');
  const terms = rows.map((row, i) => {
    const w = course.weeks[i];
    return compact([row.textContent, '第'+(i+1)+'周', course.homework[w.hw-1]?.[0],
      course.projects[w.project]?.[0], course.projects[w.project]?.[2]].join(' '));
  });
  search.oninput = () => {
    const q = compact(search.value);
    rows.forEach((row, i) => { row.hidden = !terms[i].includes(q); });
    const count = rows.filter(row => !row.hidden).length;
    $('#result').textContent = '共找到 '+count+' 周课程';
    $('#empty').hidden = !!count;
  };
  $('#empty button').onclick = () => { search.value = ''; search.oninput(); search.focus(); };
}

function assignments() {
  const homework = course.homework.map(([name, date], i) => `
    <div class="item">
      <span class="chip purple">${icon('file')}作业 ${i+1}</span>
      <h4>${name}</h4>
      <span class="due">${due(date)}</span>
      ${external(hw(i+1),'题目 PDF'+icon('out'),'action')}
    </div>`).join('');
  const labs = course.projects.map(([name, date, text], i) => `
    <div class="item lab">
      <span class="chip green">${icon('code')}实验 ${i}</span>
      <div class="lab-description">
        <h4>${name}</h4><p>${text}</p>
        ${course.files[i].map(file => external(resource('files/'+file), icon('download')+file,'action')).join('')}
      </div>
      <span class="due">${due(date)}</span>
      ${external(project(i),'实验说明'+icon('out'),'action')}
    </div>`).join('');
  main.innerHTML = `<div class="section-bar">${heading('作业与实验')}</div>
    <h3>理论作业</h3><div class="paper">${homework}</div>
    <h3>编程实验</h3><div class="paper">${labs}</div>`;
}

function assessment() {
  const directions = course.topics?.map(({title, prompt, links}, i) => `
    <li>
      <h4><span>${pad(i+1)}</span>${title}</h4>
      <div>
        <p>${prompt}</p>
        <div class="link-line">${links.map(([text, url]) => external(url,text+icon('out'),'action')).join('')}</div>
      </div>
    </li>`).join('');
  main.innerHTML = `<div class="section-bar">${heading('课程考核')}</div>
    <div class="paper article">
      <h3>成绩构成</h3>
      <p>本学期不设期中和期末考试。课堂问答可获额外加分，最多 3 分。</p>
      <div class="grade"><strong>平时作业　60%</strong><strong>课程设计　40%</strong></div>
      <p>平时作业包括<a class="action" href="#assignments">理论作业与编程实验</a>，课程设计由学生${course.design}。</p>
      <h3>课程设计</h3><p>${course.brief}</p>
      ${directions ? `<p>可以使用 AI 辅助检索和阅读论文、构思方案、编写代码与开展实验。报告格式可参考
      ${external('https://media.neurips.cc/Conferences/NeurIPS2025/Styles.zip','NeurIPS 论文模板'+icon('download'),'action')}。</p>
      <h3>候选方向与参考资料</h3>
      <ol class="topics">${directions}</ol>` : ''}
      <h3>学术诚信</h3>
      <p>可以和同学讨论。署名的工作须由本人完成，使用关键公开资料时请明确引用。直接复制或仅稍作改写他人文本均属于剽窃。抄袭者和被抄袭者的成绩都会被取消，请妥善保管自己的作业。</p>
    </div>`;
}

function team() {
  const portrait = name => portraits[name] ?
    `<button type="button" class="portrait" aria-label="查看${name}的照片" aria-haspopup="dialog">
       <img src="images/team/${portraits[name]}.webp" alt="${name}">
     </button>` : '';
  main.innerHTML = `<div class="section-bar">${heading('教学团队')}</div>
    <div class="paper article">
      <div class="staff">
        <section>
          <h3>授课教师</h3>
          <div class="instructor">
            ${portrait('郭兰哲')}
            <div>
              <h4>郭兰哲 <small lang="en">Lan-Zhe Guo</small></h4>
              <p>南京大学智能科学与技术学院</p>
              <div class="contacts">
                ${external('https://guolz1996.github.io/','教师主页'+icon('out'),'action')}
                <a class="action" href="mailto:guolz@nju.edu.cn">${icon('mail')}guolz@nju.edu.cn</a>
              </div>
            </div>
          </div>
        </section>
        <section>
          <h3>助教</h3>
          <ul class="people">${course.assistants.map(({name, year, email}) =>
            `<li>${portrait(name)}
              <div>${name}<small>${year}</small></div>
              <a href="mailto:${email}" class="action" aria-label="给${name}发邮件">${icon('mail')}邮箱</a>
            </li>`).join('')}</ul>
        </section>
      </div>
      <h3>答疑与交流</h3>
      <p>郭兰哲老师的办公室位于南雍楼东 523。每周开放交流时间，欢迎讨论课程、学业和生活中的问题。请提前邮件预约${term==='sp2026'?'线上会议':''}。</p>
    </div>
    <dialog id="photo-view" aria-labelledby="photo-name">
      <div><strong id="photo-name"></strong><button type="button" aria-label="关闭照片" autofocus>${icon('close')}</button></div>
      <img alt="">
    </dialog>`;
  const viewer = $('#photo-view');
  const full = viewer.querySelector('img');
  for (const button of main.querySelectorAll('.portrait')) {
    button.onclick = () => {
      const photo = button.querySelector('img');
      full.src = photo.src;
      full.alt = photo.alt;
      $('#photo-name').textContent = photo.alt;
      viewer.showModal();
    };
  }
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
}

function resources() {
  const books = [['人工智能：现代方法（第四版）','https://aima.cs.berkeley.edu/'],
    ['动手学深度学习','https://zh.d2l.ai/'],['动手学强化学习','https://hrl.boyuai.com/chapter/intro']];
  const conferences = ['ICML','NeurIPS','ICLR','AAAI'].map(n=>[n,'https://openreview.net/group?id='+n+(n==='AAAI'?'.org':'.cc')]);
  conferences.push(['IJCAI','https://www.ijcai.org/all_proceedings']);
  if (term==='sp2026') conferences.push(['ACL','https://aclanthology.org/venues/acl/']);
  const journals = [['Nature Machine Intelligence','https://www.nature.com/natmachintell/'],['Artificial Intelligence','https://aij.ijcai.org/'],['JMLR','https://www.jmlr.org/'],['TMLR','https://jmlr.org/tmlr/'],['中国科学：信息科学','https://www.sciengine.com/SSI/home?slug=abstracts&abbreviated=scp']];
  const more = course.weeks.flatMap(w => w.more || []);
  const group = (title,items) => items.length ? `<section class="group"><h3>${title}</h3><div class="link-line">${items.map(([name,url])=>external(resource(url),name+icon(url.endsWith('.zip')?'download':'out'),'action')).join('')}</div></section>` : '';
  main.innerHTML = `<div class="section-bar">${heading('学习资源')}</div><div class="paper article">
    ${group('参考教材', books)}
    ${group('课堂演示与代码',more.filter(([,url])=>url.startsWith('slides/')))}
    ${group('课程选读',more.filter(([,url])=>url.startsWith('readings/')))}
    ${group('会议论文集',conferences)}
    ${group('学术期刊',journals)}
    ${group('论文平台',[['arXiv','https://arxiv.org/'],['Hugging Face 每日论文','https://huggingface.co/papers']])}
    </div>`;
}

function setMenu(show) {
  menu.setAttribute('aria-expanded', show);
  menu.innerHTML = icon(show ? 'close' : 'menu');
  $('#navigation').classList.toggle('show', show);
}
function setList(show) {
  switcher.setAttribute('aria-expanded', show);
  list.hidden = !show;
}
function render() {
  const params = new URLSearchParams(location.search);
  const chosen = params.get('term');
  term = Object.hasOwn(semesters, chosen) ? chosen : Object.keys(semesters)[0];
  course = semesters[term];
  const views = {calendar, assignments, assessment, team, resources};
  const fragment = location.hash.slice(1);
  page = Object.hasOwn(views, fragment) ? fragment : 'calendar';
  document.body.dataset.art = course.art;
  $('#current-term').textContent = course.label;
  switcher.setAttribute('aria-label', '切换学期，当前为'+course.label);
  $('#meeting').textContent = course.day+' '+course.time;
  $('#room').textContent = course.room;
  list.innerHTML = Object.entries(semesters).map(([key,{label}])=>
    `<a href="?term=${key}#${page}" ${key===term ? 'aria-current="true"' : ''}>${label}${key===term ? icon('check') : ''}</a>`).join('');
  for (const a of links) {
    if (a.hash === '#'+page) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  document.title = `${$('#navigation [aria-current]').textContent} · 人工智能导论 · ${course.label} · 南京大学`;
  setMenu(false);
  setList(false);
  views[page]();
}
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = icon(el.dataset.icon);
document.addEventListener('click', e => {
  if (!e.target.closest('.terms')) setList(false);
  if (!e.target.closest('#menu')) setMenu(false);
  if (e.target.closest('#switch')) setList(list.hidden);
  if (e.target.closest('#menu')) setMenu(menu.getAttribute('aria-expanded')!=='true');
  const a = e.target.closest('a');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target || a.origin!==location.origin || a.pathname!==location.pathname || a.classList.contains('skip')) return;
  if (!a.hash) return;
  e.preventDefault();
  const termChange = list.contains(a);
  if (location.protocol === 'file:' && termChange) {
    location.href = a.href;
    return;
  }
  if (a.href !== location.href) history.pushState(null, '', a.href);
  render();
  window.scrollTo(0,0);
  if (termChange) switcher.focus();
  else if (!e.detail) main.focus({preventScroll:true});
});
document.addEventListener('keydown', e => {
  if (e.key==='Escape') {
    if (!list.hidden) { setList(false); switcher.focus(); }
    if (menu.getAttribute('aria-expanded')==='true') { setMenu(false); menu.focus(); }
  }
  if (e.key==='/' && !e.metaKey && !e.ctrlKey && !e.altKey && page==='calendar' && e.target.tagName!=='INPUT') {
    e.preventDefault();
    setList(false); setMenu(false); $('#query').focus();
  }
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.terms')) setList(false);
  if (!e.target.closest('#navigation,#menu')) setMenu(false);
});
window.addEventListener('popstate', render);
$('#top').onclick = () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
render();
