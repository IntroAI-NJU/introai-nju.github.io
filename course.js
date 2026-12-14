'use strict';

const $ = selector => document.querySelector(selector);
const main = $('#content');
const links = [...document.querySelectorAll('#navigation a')];
const list = $('#semester-list');
const switcher = $('#switch');
const menu = $('#menu');
let term, course, page;

const resource = path => /^https?:/.test(path) ? path : archive + term + '/' + path;
const external = (url, text, cls = '', title = '') =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer" class="${cls}"${title ? ` aria-label="${title}" title="${title}"` : ''}>${text}</a>`;
const slide = n => course.slides[n] || resource(`slides/lec${n}.pdf`);
const hw = n => resource(`files/${course.hwPrefix}-${n}.pdf`);
const project = n => resource(`project${n}.html`);
const pad = n => String(n).padStart(2, '0');
const due = d => d === '选做' ? '选做' : d.replace('.', ' 月 ') + ' 日截止';
const heading = text => `<h2>${emblem(page)}${text}</h2>`;

function weekDetails(w) {
  const readings = (w.more || []).map(([text, path]) =>
    external(resource(path), text + icon(path.endsWith('.zip') ? 'download' : 'out'))).join('');
  const tasks = [];
  if (w.hw) {
    const [name, date] = course.homework[w.hw-1];
    tasks.push(external(hw(w.hw), `作业 ${w.hw} · ${name}（${due(date)}）`+icon('out')));
  }
  if (w.project != null) {
    const [name, date] = course.projects[w.project];
    tasks.push(external(project(w.project), `实验 ${w.project} · ${name}（${due(date)}）`+icon('out')));
  }
  const group = (label, items) => items ? `<div><strong>${label}</strong><div>${items}</div></div>` : '';
  return group('教材章节', w.book) + group('拓展资料', readings) + group('本周任务', tasks.join(''));
}

function weekRow(w, i) {
  const num = pad(i+1);
  const info = `<div class="week">第 ${num} 周</div><div class="date">${w.date}</div>`;
  if (w.break) return `<li class="week-block holiday"><div class="grid">${info}<div>${w.break}</div></div></li>`;
  const details = weekDetails(w);
  const tasks = [];
  if (w.hw) tasks.push(external(hw(w.hw), icon('file')+'作业 '+w.hw,'chip purple', '作业 '+w.hw+' · '+course.homework[w.hw-1][0]));
  if (w.project != null) tasks.push(external(project(w.project),icon('code')+'实验 '+w.project,'chip green', '实验 '+w.project+' · '+course.projects[w.project][0]));
  const lectures = w.lectures.map(([n, name, en]) =>
    `<div class="lecture"><div><strong>${name}</strong><span lang="en">${en}</span></div>`+
    external(slide(n),icon('slides')+'课件','chip blue',`第 ${n} 讲 · ${name}（PDF）`)+'</div>').join('');
  return `<li class="week-block">
    <div class="grid${details ? ' interactive' : ''}">
      ${info}
      <div class="lectures">${lectures}</div>
      <div class="tasks">${tasks.join('') || '<span class="dash">—</span>'}</div>
      ${details ? `<button class="toggle" type="button" aria-expanded="false" aria-controls="week-${num}" aria-label="第 ${i+1} 周阅读材料与任务">${icon('down')}</button>` : ''}
    </div>
    ${details ? `<div class="week-details" id="week-${num}" hidden>${details}</div>` : ''}
  </li>`;
}

function calendar() {
  main.innerHTML = `<div class="section-bar">
    ${heading('课程日历')}
    <div class="controls">
      <label class="search">${icon('search')}<input id="query" autocomplete="off" type="search" aria-label="搜索课程、作业、实验或阅读" placeholder="搜索课程、作业…"><kbd>/</kbd></label>
      <button type="button" id="expand" class="outline"></button>
    </div>
    </div>
    <div class="paper schedule">
      <div class="grid columns" aria-hidden="true"><span>周次</span><span>日期</span><span>课程主题</span><span>课程资料</span><span>作业与实验</span></div>
      <ol>${course.weeks.map(weekRow).join('')}</ol>
      <div id="empty" hidden>没有找到匹配的课程。<button type="button" class="action">清空搜索</button></div>
    </div>
    <span id="result" class="sr" role="status"></span>
    <div class="notes">点击课程行查看教材章节、拓展阅读与任务详情。日期均为${course.label}学期的教学安排。</div>`;
  const rows = [...main.querySelectorAll('.week-block')];
  const all = $('#expand');
  const search = $('#query');
  search.placeholder = matchMedia('(max-width:720px)').matches ? '搜索课程' : '搜索课程、作业…';
  const compact = s => s.toLowerCase().replace(/[\s.·\/\-]/g, '');
  const terms = rows.map((row,i) => compact(row.textContent + '第'+(i+1)+'周' + (course.projects[course.weeks[i].project]?.[2] || '')));
  const toggles = () => rows.filter(row => !row.hidden).map(row => row.querySelector('.toggle')).filter(Boolean);
  const open = b => b.getAttribute('aria-expanded') === 'true';
  function sync() {
    const visible = toggles();
    all.disabled = !visible.length;
    all.innerHTML = visible.length && visible.every(open) ? icon('collapse')+'全部收起' : icon('expand')+'全部展开';
    all.title = all.textContent;
  }
  function setOpen(b, value) {
    b.setAttribute('aria-expanded', value);
    document.getElementById(b.getAttribute('aria-controls')).hidden = !value;
  }
  for (const grid of main.querySelectorAll('.interactive')) {
    grid.addEventListener('click', e => {
      if (e.target.closest('a') || (e.detail && window.getSelection().toString())) return;
      const button = grid.querySelector('.toggle');
      setOpen(button, !open(button));
      sync();
    });
  }
  all.onclick = () => {
    const visible = toggles();
    const expand = !visible.every(open);
    visible.forEach(b => setOpen(b, expand));
    sync();
  };
  search.oninput = () => {
    const q = compact(search.value);
    rows.forEach((row, i) => {
      row.hidden = !terms[i].includes(q);
      const button = row.querySelector('.toggle');
      if (button && !row.hidden) setOpen(button, !!q);
    });
    const count = rows.filter(row => !row.hidden).length;
    $('#result').textContent = '共找到 '+count+' 周课程';
    $('#empty').hidden = !!count;
    sync();
  };
  $('#empty button').onclick = () => { search.value = ''; search.oninput(); search.focus(); };
  sync();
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
  main.innerHTML = `<div class="section-bar">${heading('课程考核')}
    ${external(resource('exam.html'),'完整考核说明'+icon('out'),'outline')}</div>
    <div class="paper article">
      <h3>成绩构成</h3>
      <p>本学期不设期中和期末考试。课堂问答可获额外加分，最多 3 分。</p>
      <div class="grade"><strong>平时作业　60%</strong><strong>课程设计　40%</strong></div>
      <p>平时作业包括<a class="action" href="#assignments">理论作业与编程实验</a>，课程设计由学生${course.design}。</p>
      <h3>课程设计</h3><p>${course.brief}</p>
      ${course.topics ? `<ul class="topics">${course.topics.map(x=>'<li>'+x+'</li>').join('')}</ul>
      ${external(resource('exam.html'),'查看候选方向、数据集和参考文献'+icon('out'),'action')}` : ''}
      <h3>学术诚信</h3>
      <p>可以和同学讨论。署名的工作须由本人完成，使用关键公开资料时请明确引用。抄袭者和被抄袭者的成绩都会被取消，请妥善保管自己的作业。</p>
    </div>`;
}

function team() {
  main.innerHTML = `<div class="section-bar">${heading('教学团队')}
    ${external(resource('staff.html'),'成员介绍与联系方式'+icon('out'),'outline')}</div>
    <div class="paper article">
      <h3>授课教师</h3>
      <h4 class="teacher">郭兰哲 <small lang="en">Lan-Zhe Guo</small></h4>
      <p>南京大学智能科学与技术学院</p>
      <div class="link-line">
        ${external('https://www.lamda.nju.edu.cn/guolz','教师主页'+icon('out'),'action')}
        <a class="action" href="mailto:guolz@nju.edu.cn">${icon('mail')}guolz@nju.edu.cn</a>
      </div>
      <h3>助教</h3>
      <ul class="people">${course.assistants.map(n => '<li>'+n+'</li>').join('')}</ul>
      <h3>答疑与交流</h3>
      <p>每周开放交流时间，欢迎讨论课程、学业和生活中的问题。请提前邮件预约${term==='sp2026'?'线上会议':''}。</p>
    </div>`;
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
  $('#source').href = resource('index.html');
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
