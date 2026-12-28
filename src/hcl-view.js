const hclByUnit=new Map(hclUnits.map(unit=>[unit.id,unit]));
const hclTasks=hclUnits.flatMap(unit=>unit.tasks);
const hclByTask=new Map(hclUnits.flatMap(unit=>unit.tasks.map(task=>[task.id,{unit,task}])));
const hclStorage='sg-study-atlas-hcl-v1';
let hclSaved={},hclPersistent=true;
try{const stored=JSON.parse(localStorage.getItem(hclStorage)||'{}');if(stored&&typeof stored==='object'&&!Array.isArray(stored))hclSaved=stored;}catch{hclPersistent=false;}
function hclRecord(id){return hclSaved[id]&&typeof hclSaved[id]==='object'?hclSaved[id]:{};}
function hclSave(id,fields){
 hclSaved[id]={...hclRecord(id),...fields};try{localStorage.setItem(hclStorage,JSON.stringify(hclSaved));}catch{hclPersistent=false;}
}
const hclDone=task=>['right','self'].includes(hclRecord(task.id).status);
const hclStatus=task=>({right:'答对',self:'自核通过',wrong:'待练',seen:'已看参考'}[hclRecord(task.id).status]||(hclRecord(task.id).draft?'草稿':'未作答'));
const hclGroup=year=>hclUnits.filter(unit=>unit.year===year);
const hclTaskType={选:'选择',填:'短答',答:'开放题',说:'口头任务',做:'动手任务',作文:'写作'};
const hclPath=(area='',key='')=>'#/hcl'+(area?'/'+area:'')+(key?'/'+key:'');
const hclTrail=(...places)=>`<div class="trail" aria-label="当前位置"><a href="#/">学科首页</a><b>/</b><a href="#/hcl">高级华文</a>${places.map(([label,path])=>`<b>/</b>${path?`<a href="${path}">${html(label)}</a>`:`<span>${html(label)}</span>`}`).join('')}</div>`;
const hclParagraphs=text=>text.split('\n').map(line=>`<p>${html(line)}</p>`).join('');
function hclRows(units){
 return `<div class="units">${units.map((unit,index)=>`<a class="unit-row" href="${hclPath('unit',unit.id)}"><span class="serial">${String(index+1).padStart(2,'0')}</span><div><h3>${html(unit.title)}</h3><small>${html(unit.skills)}</small></div><span class="right"><span class="meta">已通过 ${unit.tasks.filter(hclDone).length} / ${unit.tasks.length}</span>${icon('right')}</span></a>`).join('')}</div>`;
}
function hclHome(){
 return hclTrail()+head('语文研习册　／　按年级学习','高级华文','先读或听一份材料，再用自己的话回应。从小一的完整句，到小六有证据的阅读答案和有转折的记叙文。',['纯中文','小一至小六','原创练习'])+
 `<section class="collection"><div class="sect-head"><div><div class="over">第一辑　／　分级研习</div><h2>选择年级</h2></div></div><div class="grade-grid">${hclYears.map(([label,title,desc],index)=>`<a class="grade-card hcl-card" href="${hclPath('year',String(index+1))}"><span class="over">${label} · ${index<4?'奠基阶段':'定向阶段'}</span><h3>${title}</h3><p>${desc}</p><div class="card-end"><span class="meta">${hclGroup(index+1).length} 组专题 · ${hclGroup(index+1).flatMap(unit=>unit.tasks).length} 项任务</span>${icon('arrow')}</div></a>`).join('')}</div></section>
 <section class="strip hcl-strip"><div><div class="over">分级字库　／　《欢乐伙伴》</div><h3>这个字，哪一课认？哪一课写？</h3><p>按年级、上下册和课次查两栏生字，也可以单独找一个字、打印本课练写纸。</p></div>${link('#/hcl/characters','打开分级生字表','primary','arrow')}</section>
 <section class="strip hcl-strip"><div><div class="over">第二辑　／　小六离校考试</div><h3>从综合填空，到写完一个故事</h3><p>依高级华文科目 0015 的两卷蓝图练习。日常听说活动不列为这两卷的考试项目。</p></div>${link('#/hcl/exam','进入模拟卷','primary','arrow')}</section>
 <section class="pane"><h2>先看读本，再看练习</h2><p>每个专题都附材料、作答要求和解析。客观题可即时核对；阅读问答、作文和口语任务重在表达，用参考答案与要点自评，不以字句相同作为答对的条件。</p><div class="actions">${link('#/hcl/sources','课标与选题依据')}${link('#/hcl/record','我的华文记录')}</div></section>`;
}
function hclYearPage(year){
 const [label,title,desc,aims]=hclYears[year-1],group=hclGroup(year);
 return hclTrail([label])+head(`${label}　／　${year<=4?'奠基阶段':'定向阶段'}`,title,desc)+
 `<section class="pane"><h2>本年级怎样练</h2><p>${aims}</p><p class="notice">这是本站的分年级练习安排，不是逐课必考清单。课标按阶段递进：${year<=4?'小一至小四着重聆听、说话、口语互动、识字与写字，并发展基础阅读与写话、写段。':'小五至小六综合各项语言技能，着重阅读、写作与书面互动。'}低年级留言属有支架的写话或延伸活动。</p><p class="notice">以 2026 学年为例，本年级参照${year<=3?'2024':'2015'}版；2024 版在${2023+year}年实施到${label}。${link('#/hcl/sources','核对课标与字量')}</p></section>
 <aside class="strip"><div><strong>${label}识读字与识写字</strong><p>${year===2?'本入口使用 2024 版《小学华文生字表》，按课本上下册练字；本页的高华专题不变。':'两册生字逐课列出，可查字或打印练写纸。入口按 2026 学年选版；也可按课本自行切换。'}</p></div>${link(hclCharUrl(year<=3?'2024':'2015',year),'打开'+label+'生字表','primary','arrow')}</aside>
 <section class="collection"><div class="sect-head"><h2>本年级专题</h2><span class="meta">学、练、核对</span></div>${hclRows(group)}</section>`;
}
function hclExam(form='a'){
 return hclTrail(['模拟试卷'])+head('小六离校考试　／　高级华文 0015','原创模拟试卷','对应考试局列入 2026 年考试目录的高级华文说明（文件注明自 2017 年起考试）。练习材料全部原创，不是历年全国试卷。',['两份笔试','总分100分','合计130分钟'])+
 mockPicker('hcl',form)+`<section class="collection"><div class="sect-head"><h2>${form.toUpperCase()} 套 · 按卷练习</h2></div><p>卷一二选一；卷二完成四组后核对。每套的阅读篇章和作文选题不同，草稿按题保存。网页不计时，也不换算正式成绩。</p>${hclRows(hclGroup(0).filter(unit=>(unit.form||'a')===form))}</section>
 <section class="pane"><h2>考什么，怎样练</h2><p>考查对词语（包括成语、习用语）和句子结构的认识与运用，以及阅读理解、写作。不要把普通华文的口试、听力试卷或看图作文套到高华 0015 上。</p>
 <div class="tablewrap"><table class="spec"><tr><th>试卷及时间</th><th>项目</th><th>题数／方式</th><th>分值</th></tr>
 <tr><td>卷一 · 50分钟</td><td>命题作文／完成文章</td><td>二选一，记叙文，字数须在200以上</td><td>40分</td></tr>
 <tr><td rowspan="4">卷二 · 80分钟</td><td>综合填空</td><td>5题，多项选择</td><td>10分</td></tr><tr><td>字词改正</td><td>5题，客观式</td><td>10分</td></tr><tr><td>阅读理解（一）</td><td>6题，开放式</td><td>16分</td></tr><tr><td>阅读理解（二）</td><td>7题，开放式</td><td>24分</td></tr></table></div>
 <p class="notice">卷二共23题、60分。两卷分别占总分的40%和60%。官方说明容许按需要调整蓝图；本站阅读分问的配分与自评提示不代表官方评分细则。${outer(hclSources.exam,'核对考试局原文')}</p></section>
 <section class="pane"><h3>预考卷里值得学什么？</h3><p>参考 2024 年英华小学小六高华预考卷二：综合填空要读上下文；阅读（一）需要从事件的前后变化辨析主题，阅读（二）有归纳与限字概括。本站分别以“食堂意见角”“还书木箱”和“校园地图”重写情境，训练同类能力，没有移录原文或答案。</p>${outer(hclSources.prelim,'参考：2024 年校内预考卷（第三方收录）')}</section>`;
}
function hclSourcesPage(){
 return hclTrail(['课标与资料'])+head('使用说明　／　版本核对','课标、考纲与选题依据','课程规定学生逐步发展哪些能力；考试说明规定一科怎样考；校内预考卷只用作题型参照。这三者不能互相代替。')+
 `<section class="pane"><h2>先按入学届别选课标</h2><p>2024 版从 2024 年小一开始，每年推高一个年级：小一 2024、小二 2025、小三 2026、小四 2027、小五 2028、小六 2029。因此，以 2026 年为例，小一至小三对照新版，小四至小六仍对照 2015 版。不能把 2024 版当作 2026 年小六已经全面实行的版本。</p>
 <ul class="linklist"><li>${outer(hclSources.old,'教育部《小学华文课程标准》2015')}：印刷页11–14看课程架构，15–26看分项目标；第20和22页分别列识字、写字要求。</li><li>${outer(hclSources.current,'教育部《小学华文课程标准》2024')}：印刷页14–19看架构，20–32看分项目标，34看实施时间。文件阅读器页码比这几页的印刷页码大2。</li><li>${outer(hclSources.exam,'考试局：高级华文 0015')}：2026 年目录文件，第1页为考试目标，第2–3页为卷别和蓝图。未来考生应核对报考年度的考试说明。</li><li>${outer(hclSources.prelim,'2024 年英华小学小六高华预考卷二')}：校内模拟／预考材料，非全国真题；第三方收录，不作为课标依据。</li></ul></section>
 <section class="pane"><h2>高级华文字量：认得与会写不是同一件事</h2><p>下表按两个版本表格中“高级华文”的着色栏读取，列的是阶段水平，不能相加，也不是本网站收录的字数。认读要联系形、音、义；能打字不等于能按笔顺手写。</p><div class="tablewrap"><table class="spec"><tr><th>阶段</th><th>2015版辨识</th><th>2024版辨识</th><th>两版书写</th></tr><tr><td>小一、小二</td><td>600–650字</td><td>700–750字</td><td>400–450字</td></tr><tr><td>小三、小四</td><td>1200–1300字</td><td>1300–1350字</td><td>950–1000字</td></tr><tr><td>小五、小六</td><td>1800–1900字</td><td>1800–1900字</td><td>1400–1500字</td></tr></table></div>
 <p class="notice">直接对照：${outer(hclSources.old+'#page=20','2015 阅读表')}、${outer(hclSources.old+'#page=22','2015 写作表')}、${outer(hclSources.current+'#page=28','2024 阅读表')}、${outer(hclSources.current+'#page=30','2024 写作表')}。</p><p>打开<a href="#/hcl/characters">本站分级生字表</a>，可以离线查各课的两栏。2015 版按${outer(hclSources.chars15,'《欢乐伙伴》高级华文生字表（小一至小六）')}；2024 版小一、小三按${outer(hclSources.chars24,'《欢乐伙伴2.0》小学高级华文生字表')}，小二上下册按${outer(hclSources.chars24Chinese+'#page=3','《欢乐伙伴2.0》小学华文生字表（二上、二下）')}。收录字表不等于每个字都是单独的计分题。</p></section>
 <section class="pane"><h2>把六项能力放回学习情境</h2><div class="tablewrap"><table class="spec"><tr><th>能力</th><th>观察什么</th><th>练习示例</th></tr>${[
 ['聆听','听取、辨别、推断信息；听清指示及改变。','2-ears','变更集合地点'],
 ['说话','发音与语气合适，有条理地叙述、说明或发表看法。','3-ears','转述访谈'],
 ['口语互动','听对方说完，再澄清、提问、协商或回应。','4-ears','长椅该放哪里'],
 ['阅读','辨识形音义，读出具体信息、隐含意思和主题，并举证评价。','6-read','值日表中的误会'],
 ['写作','规范书写与拼音输入；从写句、写段到选材、组篇及修改。','5-write','从提纲到片段'],
 ['书面互动','考虑对象、目的和媒介，针对来信传意、回应感受或看法。','6-write','回复组员的疑问']
 ].map(([skill,descr,id,label])=>`<tr><td>${skill}</td><td>${descr}</td><td><a href="${hclPath('unit',id)}">${label}</a></td></tr>`).join('')}</table></div>
 <p>课程还培养人文素养（价值观、华族文化、本土文化与跨文化理解）和通用能力（思维、学习、社交与情绪管理、资讯科技运用能力）。本站通过中秋灯笼、社区修补摊、照片发布等具体任务练习，不把它们另算作会考卷别。</p><p class="notice">课程的核心单元是共同基础；校本或深广单元用来回应不同需要。这里的分年级专题、学习标题和自核清单均是本站编排，不是教育部规定的单元名或年度字表。各校开课和进度以学校安排为准。本册是练习选编，不替代教材及完整字词表。</p></section>`;
}
function hclPassage(unit){
 const content=`<div class="hcl-text">${hclParagraphs(unit.passage)}</div>`;
 if(unit.listening)return `<section class="pane hcl-material"><div class="over">听前准备</div><h2>先听，再作答</h2><p>请家人或同伴打开读稿，用自然语速读一至两遍；作答者先不要看文字。有本机中文语音的设备也可朗读，不上传录音。</p><div class="actions"><button id="hcl-listen" class="btn" type="button">尝试本机朗读</button><button id="hcl-stop" class="quiet" type="button" hidden>停止朗读</button></div><p id="hcl-audio-note" class="notice" role="status"></p><details class="lesson-row"><summary>给领读者的读稿／听后核对</summary><div class="detail-body">${content}</div></details></section>`;
 return `<section class="pane hcl-material"><div class="over">原创材料</div><h2>${unit.writingChoice?'作答要求':'先读材料'}</h2>${content}</section>`;
}
function hclUnitPage(unit){
 const year=unit.year,place=year?[hclYears[year-1][0],hclPath('year',String(year))]:['模拟试卷',hclPath('exam',unit.form||'a')];
 return hclTrail(place,[unit.title])+head(year?`${place[0]}　／　专题学习`:`小六模拟　／　${unit.range}`,unit.title,unit.lesson,[unit.skills])+
 hclPassage(unit)+`<section class="collection"><div class="sect-head"><h2>${unit.writingChoice?'选择一道作文题':'本组任务'}</h2><span class="meta">${unit.tasks.length} 项</span></div><div class="units">${unit.tasks.map((task,index)=>`<a class="unit-row" href="${hclPath('task',task.id)}"><span class="serial">${String(index+1).padStart(2,'0')}</span><div><strong>${html(task.prompt)}</strong><span class="hcl-sub">${hclTaskType[task.type]}${task.marks?' · '+task.marks+'分':''} · ${hclStatus(task)}</span></div><span class="right">${icon('right')}</span></a>`).join('')}</div></section>`;
}
function hclTaskPage(unit,task){
 const index=unit.tasks.indexOf(task),state=hclRecord(task.id),open=!['选','填'].includes(task.type),label=hclTaskType[task.type];
 const options=task.options?.length?task.options:unit.bank;
 const answerBox=task.type==='选'?`<fieldset class="hcl-choices"><legend>选一个答案</legend>${options.map((v,i)=>`<label class="option"><input name="response" type="radio" value="${html(v)}" ${state.draft===v?'checked':''} required><b>${i+1}</b> ${html(v)}</label>`).join('')}</fieldset>`:task.type==='填'?`<label for="hcl-entry" class="fieldlabel">你的答案</label><input id="hcl-entry" class="entry" name="response" value="${html(state.draft||'')}" required autocomplete="off">`:
 `<label for="hcl-entry" class="fieldlabel">${task.type==='说'||task.type==='做'?'练习记录：写下你说过的要点或完成情况':'你的作答'}</label><textarea id="hcl-entry" class="hcl-entry" name="response" rows="${task.type==='作文'?11:4}" placeholder="${task.type==='作文'?'先构思，再分段写作……':'写下自己的想法……'}">${html(state.draft||'')}</textarea>${task.type==='作文'?'<div id="hcl-count" class="helper"></div>':''}`;
 return hclTrail([unit.title,hclPath('unit',unit.id)],[label])+`<div class="quizwrap"><div class="quizhead"><strong>${html(unit.title)}</strong><span class="meta">${index+1} / ${unit.tasks.length}</span></div><p class="notice">${html(unit.lesson)}</p>${hclPassage(unit)}<article class="answerbox"><div class="chips">${tag(label)}${task.marks?tag(`模拟配分 ${task.marks} 分`):''}</div><h2>${html(task.prompt)}</h2><form id="hcl-form">${answerBox}<div class="actions">${open?'':`<button type="submit" class="btn primary">核对答案</button>`}<button id="hcl-show" type="button" class="btn ${open?'primary':''}">${open?'查看参考与自核要点':'查看解析'}</button></div></form><div id="hcl-feedback" aria-live="polite"></div></article>
 <div class="quizfoot">${index?link(hclPath('task',unit.tasks[index-1].id),'上一题'):link(hclPath('unit',unit.id),'本组目录')}${index+1<unit.tasks.length?link(hclPath('task',unit.tasks[index+1].id),unit.writingChoice?'看另一道选题':'下一题','','arrow'):link(unit.year?hclPath('year',String(unit.year)):hclPath('exam',unit.form||'a'),'返回专题目录','','arrow')}</div></div>`;
}
function bindHclAudio(unit){
 const start=document.getElementById('hcl-listen');if(!start||!unit?.listening)return;
 window.speechSynthesis?.getVoices();
 const stop=document.getElementById('hcl-stop'),note=document.getElementById('hcl-audio-note');
 start.onclick=()=>{
  const voice=window.speechSynthesis?.getVoices().find(v=>v.localService&&/^zh(?:[-_](?:CN|SG|Hans|TW))?$|^cmn/i.test(v.lang));
  if(!voice||!window.SpeechSynthesisUtterance){note.textContent='本机暂未提供可用的中文朗读，请让家人或同伴使用下方读稿。';return;}
  const utterance=new SpeechSynthesisUtterance(unit.passage);utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=.85;
  stop.onclick=()=>{window.speechSynthesis.cancel();stop.hidden=true;start.disabled=false;note.textContent='已停止朗读。';};
  utterance.onend=()=>{stop.hidden=true;start.disabled=false;};utterance.onerror=()=>{stop.hidden=true;start.disabled=false;note.textContent='朗读未完成，可使用下方读稿。';};
  stop.hidden=false;start.disabled=true;note.textContent='正在使用本机中文语音。';window.speechSynthesis.speak(utterance);
 };
}
function hclMatch(input,key){
 const clean=value=>value.trim().normalize('NFKC').replace(/\s+/g,'');
 return key.split('／').some(value=>clean(value)===clean(input));
}
function bindHclTask(task){
 const form=document.getElementById('hcl-form'),feedback=document.getElementById('hcl-feedback');
 if(!form)return;
 const open=!['选','填'].includes(task.type),answer=()=>String(new FormData(form).get('response')||'');
 const count=document.getElementById('hcl-count');
 function updateCount(){if(count)count.textContent=`草稿约 ${[...answer()].filter(c=>/\p{Script=Han}/u.test(c)).length} 个汉字（不计标点，仅供练习参考）。`;}
 function show(status){
  const reveal=['seen','right','self'].includes(status),heading={right:'答对了',wrong:'再试一次',seen:open?'参考作答与核对要点':'参考答案',self:'已标记：自核通过'}[status];
  feedback.innerHTML=`<div class="feedback ${status==='wrong'?'bad':''}"><b>${heading}</b>${reveal?`<div class="hcl-model">${hclParagraphs(task.key)}</div><p>${html(task.why)}</p>`:'<p>再看一遍题目和前后文。意思相近但写法不同的答案，可打开解析讨论。</p>'}${open&&status==='seen'?'<div class="actions"><button id="hcl-pass" type="button" class="btn">已完成并按要点核对</button><button id="hcl-retry" type="button" class="quiet">仍需练习</button></div>':''}</div>`;
  const pass=document.getElementById('hcl-pass');if(pass)pass.onclick=()=>{if(!answer().trim()){feedback.querySelector('.hcl-remind')?.remove();pass.insertAdjacentHTML('afterend','<span class="hcl-remind notice">请先写下作答或练习记录，再自核。</span>');document.getElementById('hcl-entry').focus();return;}hclSave(task.id,{draft:answer(),status:'self'});show('self');};
  const retry=document.getElementById('hcl-retry');if(retry)retry.onclick=()=>{hclSave(task.id,{status:'wrong'});show('wrong');};
 }
 form.oninput=()=>{hclSave(task.id,{draft:answer(),status:''});updateCount();if(!open||!document.getElementById('hcl-pass'))feedback.replaceChildren();};
 form.onsubmit=event=>{event.preventDefault();if(open)return;const status=hclMatch(answer(),task.key)?'right':'wrong';hclSave(task.id,{draft:answer(),status});show(status);};
 document.getElementById('hcl-show').onclick=()=>{const prev=hclRecord(task.id).status;const status=['right','self'].includes(prev)?prev:'seen';hclSave(task.id,{status,draft:answer()});show(status);};
 updateCount();if(hclRecord(task.id).status)show(hclRecord(task.id).status);
}
function hclRecordPage(){
 const marked=hclTasks.filter(task=>hclRecord(task.id).status||hclRecord(task.id).draft),retry=marked.filter(task=>['wrong','seen'].includes(hclRecord(task.id).status)),draft=marked.filter(task=>!hclRecord(task.id).status&&hclRecord(task.id).draft);
 const listing=list=>list.map(task=>`<li><a href="${hclPath('task',task.id)}">${html(hclByTask.get(task.id).unit.title)} · ${html(task.prompt)}</a></li>`).join('');
 return hclTrail(['华文记录'])+head('个人学习簿','我的华文记录','客观题答对或开放题自核后计入通过。只看过解析、答错或仍需练习的题，可以再练；未核对的文字单列为草稿。')+
 `<div class="stats"><div><strong>${marked.length}</strong>已开始</div><div><strong>${marked.filter(hclDone).length}</strong>已通过</div><div><strong>${retry.length}</strong>待复习</div></div><section class="pane"><h2>待复习</h2>${retry.length?`<ul class="linklist">${listing(retry)}</ul>`:'<p>暂时没有待复习题。</p>'}</section><section class="pane"><h2>继续草稿</h2>${draft.length?`<ul class="linklist">${listing(draft)}</ul>`:'<p>暂时没有未核对的草稿。</p>'}</section><p class="notice">${hclPersistent?'记录仅保存在当前浏览器，不与数学混算，也不上传。':'当前浏览器不允许本地保存；记录只在本次打开期间有效。'}</p>`;
}
function hclRoute(area,key){
 const bad=()=>({view:hclTrail(['未找到'])+head('高级华文','没有找到这一页','请返回华文年级目录。')+link('#/hcl','返回高级华文'),title:'未找到'});
 if(!area&&!key)return {view:hclHome(),title:'高级华文'};
 if(area==='characters')return hclCharactersRoute(key)||bad();
 if(area==='year'&&/^[1-6]$/.test(key||''))return {view:hclYearPage(Number(key)),title:hclYears[Number(key)-1][0]+'高级华文'};
 if(area==='unit'&&hclByUnit.has(key)){const unit=hclByUnit.get(key);return {view:hclUnitPage(unit),title:unit.title,unit};}
 if(area==='task'&&hclByTask.has(key)){const {unit,task}=hclByTask.get(key);return {view:hclTaskPage(unit,task),title:unit.title,task,unit};}
 if(area==='exam'&&(!key||mockForms.includes(key)))return {view:hclExam(key||'a'),title:'高华模拟试卷'};
 if(!key&&area==='record')return {view:hclRecordPage(),title:'华文记录'};
 if(!key&&area==='sources')return {view:hclSourcesPage(),title:'高华课标与资料'};
 return bad();
}
