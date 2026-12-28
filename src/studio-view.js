const studioByUnit=new Map(studioUnits.map(unit=>[unit.id,unit]));
const studioByTask=new Map(studioUnits.flatMap(unit=>unit.tasks.map(task=>[task.id,{unit,task}])));
const studioSaved={},studioPersistent={};
const studioKey=subject=>`sg-study-atlas-${subject}-v1`;
for(const subject of ['english','science']){
 studioSaved[subject]={};studioPersistent[subject]=true;
 try{const data=JSON.parse(localStorage.getItem(studioKey(subject))||'{}');if(data&&typeof data==='object'&&!Array.isArray(data))studioSaved[subject]=data;}catch{studioPersistent[subject]=false;}
}
function studioRecord(subject,id){return studioSaved[subject][id]||{};}
function studioSave(subject,id,update){
 studioSaved[subject][id]={...studioRecord(subject,id),...update};
 try{localStorage.setItem(studioKey(subject),JSON.stringify(studioSaved[subject]));}catch{studioPersistent[subject]=false;}
}
function studioText(subject,value){
 const [en,zh]=String(value).split('¦');
 if(subject==='english'||zh===undefined)return html(en);
 return `<span data-bilingual class="studio-pair"><span lang="en">${html(en)}</span><span lang="zh-Hans">${html(zh)}</span></span>`;
}
function studioOuter(subject,url,label){return `<a href="${html(url)}" target="_blank" rel="noopener noreferrer">${studioText(subject,label)} ↗</a>`;}
const studioName=subject=>subject==='english'?'English Language':'Science¦科学';
const studioUrl=(subject,area='',key='')=>`#/${subject}${area?'/'+area:''}${key?'/'+key:''}`;
const studioLevel=level=>level==='exam'?'Standard PSLE¦标准科备考':level==='foundation-exam'?'Foundation PSLE¦基础科备考':`Primary ${level[1]}${level[0]==='f'?' · Foundation':Number(level[1])>=5?' · Standard':''}¦小${'一二三四五六'[Number(level[1])-1]}${level[0]==='f'?' · 基础':Number(level[1])>=5?' · 标准':''}`;
const studioState=state=>({right:'Correct¦答对',wrong:'To review¦待复习',seen:'Solution viewed¦已看解析',self:'Self-checked¦自核通过'}[state.status]||(state.draft?'Draft¦草稿':'Not attempted¦未作答'));
const studioDone=state=>['right','self'].includes(state.status);
function studioLink(subject,area,key,label,primary=false){return `<a class="btn ${primary?'primary':''}" href="${studioUrl(subject,area,key)}">${studioText(subject,label)} ${icon('right')}</a>`;}
function studioGroup(subject,level){return studioUnits.filter(unit=>unit.subject===subject&&unit.level===level);}
function studioIntro(subject,kicker,title,body){return `<section class="page-hero"><div class="eyebrow">${studioText(subject,kicker)}</div><h1>${studioText(subject,title)}</h1><p>${studioText(subject,body)}</p></section>`;}
function studioTrail(subject,nodes=[]){
 return `<nav class="trail" aria-label="Breadcrumb"><a href="#/">${studioText(subject,'Subjects¦学科首页')}</a><b>/</b><a href="${studioUrl(subject)}">${studioText(subject,studioName(subject))}</a>${nodes.map(([label,url])=>`<b>/</b>${url?`<a href="${url}">${studioText(subject,label)}</a>`:studioText(subject,label)}`).join('')}</nav>`;
}
const elStageTitles=['Sounds, words and sentences','Sequences, signs and messages','Reasons, reports and questions','Connections and point of view','Evidence, register and revision','Evaluate, synthesise and express'];
const scStageTitles=['Observe and classify¦观察与分类','Connect parts and properties¦联系部件与性质','Trace changes and pathways¦追踪变化与路线','Explain interactions¦解释相互作用'];
function studioHome(subject){
 const english=subject==='english',text=value=>studioText(subject,value),years=english?[1,2,3,4,5,6]:[3,4,5,6];
 return studioTrail(subject)+studioIntro(subject,english?'LANGUAGE STUDIO':'SCIENCE FIELD NOTES¦科学研习册',studioName(subject),english?'Listen for a purpose, read for evidence and write for a real reader. Explore six areas of language learning through original texts, talk and revision.':'Start with observations, compare evidence and explain what happened. Science begins in Primary 3; change the language at any time without losing your answer.¦从观察出发，比较证据，解释现象。小学科学从小三正式开课；随时切换中英文，不会丢失答案。')+
 `<section class="collection"><div class="sect-head"><h2>${text('Learn by year¦按年级学习')}</h2></div><div class="grade-grid">${years.map(year=>`<a class="grade-card" href="${studioUrl(subject,'year','p'+year)}"><span class="over">${text(`PRIMARY ${year}¦小${'一二三四五六'[year-1]}`)}</span><h3>${text(english?elStageTitles[year-1]:scStageTitles[year-3])}</h3><div class="card-end"><span class="meta">${text(year<5?'Common course¦共同课程':'Standard / Foundation¦标准／基础路线')}</span>${icon('right')}</div></a>`).join('')}</div></section>
 <section class="strip"><div><div class="over">PSLE</div><h3>${text('Exam guide and original practice¦考试指南与原创模拟题')}</h3><p>${text(english?'Writing, language use, listening and oral communication.':'Compare the two examination tracks, then try Booklets A and B.¦先区分两条考试路线，再练习甲册与乙册。')}</p></div>${studioLink(subject,'exam','','Explore papers¦进入备考',true)}</section>
 <div class="actions">${studioLink(subject,'sources','','Syllabus and sources¦大纲与依据')}${studioLink(subject,'record','','My practice record¦我的练习记录')}</div>`;
}
function studioTrackTabs(subject,area,base,foundation){
 return `<nav class="tabs">${['Standard¦标准','Foundation¦基础'].map((label,index)=>`<a class="${Boolean(index)===foundation?'active':''}" href="${studioUrl(subject,area,area==='year'?(index?'f':'p')+base:index?'foundation':'standard')}">${studioText(subject,label)}</a>`).join('')}</nav>`;
}
function studioRows(subject,list){
 return `<div class="units">${list.map((unit,index)=>`<a class="unit-row" href="${studioUrl(subject,'unit',unit.id)}"><span class="serial">${String(index+1).padStart(2,'0')}</span><div><h3>${studioText(subject,unit.title)}</h3><small>${studioText(subject,unit.skill)}</small></div><span class="right"><span class="meta">${unit.tasks.filter(task=>studioDone(studioRecord(subject,task.id))).length} / ${unit.tasks.length}</span>${icon('right')}</span></a>`).join('')}</div>`;
}
function studioYear(subject,level){
 const group=studioGroup(subject,level),year=Number(level[1]),english=subject==='english',foundation=level[0]==='f';
 const desc=english?'This is the atlas’s suggested lesson sequence, not a prescribed annual word list. Listening, viewing, speaking, reading, writing, grammar and vocabulary develop together.':'The unit list follows the year-by-year overview in MOE Table 2. Open a unit for a learning note, its syllabus page, evidence and practice.¦单元按教育部表2的年级主题编排。进入各单元可查看学习要点、大纲原页、情境资料与练习。';
 return studioTrail(subject,[[studioLevel(level)]])+studioIntro(subject,studioName(subject),studioLevel(level),desc)+(year>=5?studioTrackTabs(subject,'year',year,foundation):'')+`<section class="collection"><div class="sect-head"><h2>${studioText(subject,'Study units¦学习单元')}</h2></div>${studioRows(subject,group)}</section>${studioLink(subject,'sources','','Check the scope¦查阅课程范围')}`;
}
function studioExam(subject,foundation,form='a'){
 const english=subject==='english',level=foundation?'foundation-exam':'exam',text=value=>studioText(subject,value);
 const selected=studioGroup(subject,level).filter(unit=>(unit.form||'a')===form);
 return studioTrail(subject,[['Exam guide¦备考指南']])+studioIntro(subject,'PSLE','Exam guide and practice¦考试指南与练习','Choose the specification for the subject you are taking. The official format and the atlas activities are identified separately.¦先选自己的报考路线。官方卷型与本站练习分别标明。')+studioTrackTabs(subject,'exam','',foundation)+mockPicker(subject,form,foundation)+
 (english?[1,2,3,4].map(paper=>`<section class="collection"><div class="sect-head"><h2>Form ${form.toUpperCase()} · Paper ${paper}</h2></div>${studioRows(subject,selected.filter(unit=>unit.paper===paper).sort((first,second)=>(first.order||0)-(second.order||0)))}</section>`).join(''):`<section class="collection"><h2>${text(`Form ${form.toUpperCase()} · Original booklets¦${form.toUpperCase()} 套 · 原创模拟题册`)}</h2>${studioRows(subject,selected)}</section>`)+studioGuide(subject,foundation);
}
function studioPicture(id){
 const tiles={
  'repair-cues':[
   ['A peg','<path d="m17 49 47-25 3 5-47 27zm2 7 50-20 2 6-50 20z" fill="#d4ac72" stroke="#73583f"/><circle cx="40" cy="43" r="4" fill="#666"/>'],
   ['A clock','<circle cx="42" cy="40" r="24" fill="#faf5e5" stroke="#586659" stroke-width="3"/><path d="M42 22v18l11 7" fill="none" stroke="#455d50" stroke-width="3"/>'],
   ['A folding screen','<path d="m11 23 20-6 21 7 19-7v40l-19 7-21-8-20 7z" fill="#a0b9a6" stroke="#466752"/><path d="M31 17v39m21-32v40" stroke="#466752"/>']
  ],
  'signal-cues':[
   ['A flag','<path d="M23 65V14" stroke="#685e48" stroke-width="4"/><path d="M25 15q10-5 19 1t16 0v24q-11 5-19-2t-16 0z" fill="#dab85e"/>'],
   ['A torch','<path d="m17 54 27-27 10 10-27 27z" fill="#627b70"/><path d="m41 26 7-9 17 17-10 8z" fill="#b7ab78"/>'],
   ['A noticeboard','<rect x="10" y="19" width="64" height="43" fill="#bfa786" stroke="#72583c"/><path d="M16 24h22v18H16zm29 7h18v21H45z" fill="#fff8df"/>']
  ],
  'lost-story':[
   ['Cap on a hook','<path d="M18 43q2-22 24-16 11 3 13 15l12 4-47 2z" fill="#7d9e8a"/><path d="M40 21v-8" stroke="#715940" stroke-width="4"/>'],
   ['Empty hook','<path d="M31 18v24q0 15 13 13 11-1 11-13" fill="none" stroke="#715940" stroke-width="5"/>'],
   ['A child with a cap','<circle cx="26" cy="30" r="9" fill="#bb8d65"/><path d="m25 40 9 12 20-10m-27-3v25" fill="none" stroke="#5c7b6a" stroke-width="4"/><path d="M42 41q3-17 16-12l6 10 8 3z" fill="#7d9e8a"/>']
  ],
  'spilled-story':[
   ['Cup near an edge','<path d="M8 53h62v14M49 31h20l-4 20H53z" stroke="#6a6659" fill="none" stroke-width="3"/>'],
   ['Water by the drawing','<path d="m9 48 27-18 27 14-25 19z" fill="#fff5da" stroke="#9f885f"/><ellipse cx="58" cy="52" rx="16" ry="6" fill="#99c3ca"/>'],
   ['A cloth and fresh paper','<rect x="36" y="22" width="34" height="32" fill="#fff9e7" stroke="#ab9776"/><path d="m12 51 15-21 14 16 11 12-32 3z" fill="#a5b8a3"/>']
  ],
  cues:[
   ['A ribbon','<path d="M14 51q9-41 30-22t-6 24q-17-4-8-19t26-6l17 22" fill="none" stroke="#ae6656" stroke-width="5"/>'],
   ['A key','<circle cx="29" cy="37" r="12" fill="none" stroke="#a28242" stroke-width="5"/><path d="m39 41 30 13 2-7m-9 4 2-7" fill="none" stroke="#a28242" stroke-width="5"/>'],
   ['A stool','<path d="m19 31 36-5 16 7-38 6z" fill="#b39372" stroke="#785d43"/><path d="m23 35-5 24m43-24 5 24m-22-21 1 25" fill="none" stroke="#785d43" stroke-width="5"/>']
  ],
  story:[
   ['The loose strap','<rect x="20" y="32" width="39" height="28" rx="4" fill="#71917a"/><path d="M24 34C23 9 49 10 51 22m5 7 4 4" fill="none" stroke="#3a5f4a" stroke-width="4"/>'],
   ['Books on the path','<path d="m8 53 24-7 7 9-23 7zm34-9 20-5 7 10-22 5z" fill="#bd9065" stroke="#805e41"/><ellipse cx="55" cy="62" rx="18" ry="4" fill="#91bdc5"/>'],
   ['A spare bag','<circle cx="19" cy="23" r="7" fill="#b88865"/><path d="m19 33 8 14 18-8m-25-7v25" fill="none" stroke="#586f62" stroke-width="5"/><path d="M41 40h24l-2 21H43z" fill="#cbb875"/><path d="M45 40q6-18 15 0" stroke="#8c7945" fill="none"/>']
  ],
  bench:[['A bag on a bench','<path d="M10 47h65M14 51v14m57-14v14M10 32h65" stroke="#867457" stroke-width="5"/><rect x="14" y="32" width="21" height="12" rx="3" fill="#638a79"/><path d="M18 32q6-12 12 0" stroke="#638a79" stroke-width="2" fill="none"/>']]
 };
 return tiles[id]?`<figure class="studio-fig"><div>${tiles[id].map(([label,body])=>`<svg viewBox="0 0 84 80" role="img" aria-label="${label}"><title>${label}</title>${body}</svg>`).join('')}</div><figcaption>${tiles[id].map(([label])=>label).join(' · ')} — original illustration</figcaption></figure>`:'';
}
function studioEvidence(unit,task=null){
 const {subject}=unit,text=value=>studioText(subject,value);
 if(task&&[1,4].includes(unit.paper)&&unit.tasks.indexOf(task)>0)return '';
 const material=unit.material.split('\n').map(line=>`<p>${text(line)}</p>`).join('');
 if(unit.listen)return `<section class="pane"><h2>Listen first</h2><p>Preview the questions. Ask a partner to read the script twice, or play it twice with a local English voice if your device has one. Keep the transcript closed while you listen.</p>${studioDiagram(unit)}<div class="actions"><button type="button" class="btn" id="studio-play">Play script</button><button type="button" class="quiet" id="studio-stop" hidden>Stop</button></div><span id="studio-audio-status" class="notice" role="status"></span><details class="lesson-row"><summary>Reader’s script / transcript</summary><div class="detail-body">${material}</div></details></section>`;
 return `<section class="pane studio-evidence${unit.display?' poster':''}"><div class="over">${text('SOURCE MATERIAL¦学习材料')}</div>${material}${studioDiagram(unit)}</section>`;
}
function studioUnitPage(unit){
 const {subject}=unit,text=value=>studioText(subject,value),exam=unit.level.includes('exam');
 return studioTrail(subject,[[studioLevel(unit.level),studioUrl(subject,exam?'exam':'year',exam?mockRouteKey(unit.level==='foundation-exam',unit.form||'a'):unit.level)],[unit.title]])+
 studioIntro(subject,unit.skill,unit.title,unit.guide)+studioEvidence(unit)+
 `<section class="collection"><div class="sect-head"><h2>${text('Practice tasks¦练习任务')}</h2></div><div class="units">${unit.tasks.map((task,pos)=>`<a class="unit-row" href="${studioUrl(subject,'task',task.id)}"><span class="serial">${String(pos+1).padStart(2,'0')}</span><div><strong>${text(task.prompt)}</strong><small class="hcl-sub">${text(studioState(studioRecord(subject,task.id)))}</small></div><span class="right">${icon('right')}</span></a>`).join('')}</div></section>
 ${unit.page?studioOuter(subject,studioSources.science+'#page='+unit.page,'See this topic in the MOE syllabus (PDF)¦查看教育部大纲对应主题原页'):' '}`;
}
function studioTaskPage(unit,task){
 const {subject}=unit,text=value=>studioText(subject,value),index=unit.tasks.indexOf(task),state=studioRecord(subject,task.id),open=task.kind==='open',marks=unit.itemMarks?.[index]??unit.marks;
 const input=task.kind==='choice'?`<fieldset class="hcl-choices"><legend>${text('Choose one answer¦选择一个答案')}</legend>${task.options.map((option,pos)=>`<label class="option"><input name="answer" type="radio" required value="${pos}" ${state.draft===String(pos)?'checked':''}><b>${pos+1}</b> ${text(option)}</label>`).join('')}</fieldset>`:
 `<label class="fieldlabel" for="studio-entry">${text(open?'Your response or notes on your spoken answer¦你的作答或口头练习记录':'Your answer¦你的答案')}</label>${open?`<textarea id="studio-entry" class="hcl-entry" rows="${unit.paper===1?9:4}" name="answer">${html(state.draft||'')}</textarea>`:`<input name="answer" id="studio-entry" class="entry" required autocomplete="off" value="${html(state.draft||'')}">`}`;
 return studioTrail(subject,[[unit.title,studioUrl(subject,'unit',unit.id)],['Practice¦练习']])+`<div class="quizwrap"><div class="quizhead"><strong>${text(unit.title)}</strong><span class="meta">${index+1} / ${unit.tasks.length}</span></div><p class="notice">${text(unit.guide)}</p>${studioEvidence(unit,task)}<article class="answerbox"><div class="over">${text(open?'EXPLAIN AND SELF-CHECK¦表达与自核':'CHECK YOUR UNDERSTANDING¦理解与核对')}${marks?' · '+marks+' '+text(marks===1?'mark¦分':'marks¦分'):''}</div><h2>${text(task.prompt)}</h2>${studioPicture(unit.figures?.[index])}<form id="studio-form">${input}${unit.paper===1?'<div id="studio-words" class="helper"></div>':''}<div class="actions">${open?'':`<button type="submit" class="btn primary">${text('Check answer¦核对答案')}</button>`}<button type="button" class="btn ${open?'primary':''}" id="studio-reveal">${text(open?'Show model and checklist¦查看参考作答与核对要点':'See explanation¦查看解析')}</button></div></form><div id="studio-feedback" aria-live="polite"></div></article>
 <div class="quizfoot">${index?studioLink(subject,'task',unit.tasks[index-1].id,'Previous¦上一题'):studioLink(subject,'unit',unit.id,'Contents¦本组目录')}${index+1<unit.tasks.length?studioLink(subject,'task',unit.tasks[index+1].id,'Next¦下一题'):studioLink(subject,'unit',unit.id,'Back to contents¦返回题目目录')}</div></div>`;
}
function studioNormal(value){return String(value).normalize('NFKC').replace(/[’‘]/g,"'").trim().replace(/\s+/g,' ').toLowerCase();}
function studioAccepted(task,value){
 return task.kind==='choice'?value===String(task.index):task.kind==='short'&&task.answers.some(pair=>pair.split('¦').some(answer=>studioNormal(value)===studioNormal(answer)));
}
function bindStudio(page){
 const {subject,unit,task}=page,text=value=>studioText(subject,value);
 if(unit?.listen){
  const play=document.getElementById('studio-play'),stop=document.getElementById('studio-stop'),msg=document.getElementById('studio-audio-status');
  window.speechSynthesis?.getVoices();
  play.onclick=()=>{
   const voice=window.speechSynthesis?.getVoices().find(v=>v.localService&&/^en\b/i.test(v.lang));
   if(!voice||!window.SpeechSynthesisUtterance){msg.textContent='No local English voice is available. Use the partner-reading script below.';return;}
   const speech=new SpeechSynthesisUtterance(unit.material);speech.voice=voice;speech.lang=voice.lang;speech.rate=.9;
   const finish=()=>{stop.hidden=true;play.disabled=false;};speech.onend=finish;speech.onerror=()=>{finish();msg.textContent='Playback stopped. The reader’s script is available below.';};
   stop.onclick=()=>{window.speechSynthesis.cancel();finish();msg.textContent='Playback stopped.';};
   stop.hidden=false;play.disabled=true;msg.textContent='Playing on this device.';window.speechSynthesis.speak(speech);
  };
 }
 if(!task)return;
 const form=document.getElementById('studio-form'),result=document.getElementById('studio-feedback'),open=task.kind==='open',get=()=>String(new FormData(form).get('answer')??'');
 const updateCount=()=>{const elem=document.getElementById('studio-words');if(elem)elem.textContent=`Draft word count: ${get().trim().split(/\s+/).filter(Boolean).length} (practice estimate).`;};
 function feedback(status){
  const label={seen:'Model and explanation¦参考作答与解析',right:'Correct¦答对了',wrong:'Not quite yet¦再试一次',self:'Self-check complete¦已自核通过'}[status];
  if(!label){result.replaceChildren();return;}
  const answer=open?task.model:task.kind==='choice'?task.options[task.index]:task.answers[0];
  result.innerHTML=`<div class="feedback ${status==='wrong'?'bad':''}"><b>${text(label)}</b>${status==='wrong'?`<p>${text('Revisit the evidence and the question. You may try again or open the explanation.¦重新查看材料和题意，可以再练或打开解析。')}</p>`:`<div class="studio-model">${answer.split('\n').map(line=>`<p>${text(line)}</p>`).join('')}</div><p>${text(task.why)}</p>`}
  ${status==='seen'&&open?`<div class="actions"><button id="studio-pass" class="btn" type="button">${text('I checked my own work¦我已完成并核对')}</button><button id="studio-retry" class="quiet">${text('Practise again¦仍需练习')}</button></div><p id="studio-reminder" class="helper"></p>`:''}</div>`;
  const pass=document.getElementById('studio-pass');
  if(pass)pass.onclick=()=>{if(!get().trim()){document.getElementById('studio-reminder').innerHTML=text('Enter a response or a note about your spoken work before marking it complete.¦请先写下答案或口头练习记录，再标记完成。');document.getElementById('studio-entry').focus();return;}studioSave(subject,task.id,{draft:get(),status:'self'});feedback('self');};
  const retry=document.getElementById('studio-retry');if(retry)retry.onclick=()=>{studioSave(subject,task.id,{status:'wrong'});feedback('wrong');};
 }
 form.oninput=()=>{studioSave(subject,task.id,{draft:get(),status:''});updateCount();if(!open||!document.getElementById('studio-pass'))result.replaceChildren();};
 form.onsubmit=event=>{event.preventDefault();if(open)return;const status=studioAccepted(task,get())?'right':'wrong';studioSave(subject,task.id,{draft:get(),status});feedback(status);};
 document.getElementById('studio-reveal').onclick=()=>{const state=studioRecord(subject,task.id);const status=studioDone(state)?state.status:'seen';studioSave(subject,task.id,{draft:get(),status});feedback(status);};
 updateCount();feedback(studioRecord(subject,task.id).status);
}
function studioRecordPage(subject){
 const text=value=>studioText(subject,value),all=studioUnits.filter(unit=>unit.subject===subject).flatMap(unit=>unit.tasks),started=all.filter(task=>{const record=studioRecord(subject,task.id);return record.status||record.draft;});
 const categories=[['To review¦待复习',started.filter(task=>['wrong','seen'].includes(studioRecord(subject,task.id).status))],['Continue a draft¦继续草稿',started.filter(task=>!studioRecord(subject,task.id).status)]];
 return `<div class="stats"><div><strong>${started.length}</strong>${text('Started¦已开始')}</div><div><strong>${started.filter(task=>studioDone(studioRecord(subject,task.id))).length}</strong>${text('Passed¦已通过')}</div><div><strong>${categories[0][1].length}</strong>${text('To review¦待复习')}</div></div>${categories.map(([title,list])=>`<section class="pane"><h2>${text(title)}</h2>${list.length?`<ul class="linklist">${list.map(task=>`<li><a href="${studioUrl(subject,'task',task.id)}">${text(studioByTask.get(task.id).unit.title)} · ${text(task.prompt)}</a></li>`).join('')}</ul>`:`<p>${text('Nothing here yet.¦目前没有记录。')}</p>`}</section>`).join('')}<p class="notice">${text(studioPersistent[subject]?'Records stay in this browser, separate from other subjects. Viewed solutions do not count as independently correct.¦记录只保存在当前浏览器，并与其他学科分开；看过解析不等于独立答对。':'Saving is unavailable; records last only while this page is open.¦本机保存不可用；记录仅在本次打开期间有效。')}</p>`;
}
function studioRoute(subject,area,key){
 let unit,task,title,view,nav='years';
 const group=area==='year'&&studioGroup(subject,key);
 if(!area&&!key){title=studioName(subject);view=studioHome(subject);}
 else if(group?.length){title=studioLevel(key);view=studioYear(subject,key);}
 else if(area==='exam'&&readMockKey(key)){const {foundation,form}=readMockKey(key);title='Exam guide¦备考指南';view=studioExam(subject,foundation,form);nav='exam';}
 else if((area==='unit'&&studioByUnit.get(key)?.subject===subject)||(area==='task'&&studioByTask.get(key)?.unit.subject===subject)){
  if(area==='unit')unit=studioByUnit.get(key);else ({unit,task}=studioByTask.get(key));
  title=unit.title;nav=unit.level.includes('exam')?'exam':'years';view=task?studioTaskPage(unit,task):studioUnitPage(unit);
 }else if(area==='record'&&!key){title='My practice record¦我的练习记录';nav='record';view=studioTrail(subject,[[title]])+studioIntro(subject,studioName(subject),title,'Review your work or continue an unfinished task.¦重温需要巩固的题，或继续未完成的草稿。')+studioRecordPage(subject);}
 else if(area==='sources'&&!key){title='Syllabus and sources¦大纲与资料';nav='';view=studioTrail(subject,[[title]])+studioIntro(subject,studioName(subject),title,'Distinguish the curriculum, the examination specification and this original practice collection.¦区分课程大纲、考试说明和本站原创练习。')+studioSourcesPage(subject);}
 else{title='Page not found¦没有找到这一页';view=studioTrail(subject)+studioIntro(subject,studioName(subject),title,'Choose a unit from the year list.¦请从年级目录重新选择。')+studioLink(subject,'','','Back to subject¦返回学科');}
 return {subject,title,nav,view,unit,task};
}
