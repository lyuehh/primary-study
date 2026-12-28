const mockForms=['a','b','c'];
function mockRouteKey(foundation,form){
 return (foundation?'foundation':'standard')+(form==='a'?'':'-'+form);
}
function readMockKey(key){
 const match=/^(standard|foundation)(?:-([abc]))?$/.exec(key||'standard');
 return match?{foundation:match[1]==='foundation',form:match[2]||'a'}:null;
}
function mockPicker(subject,form,foundation=false){
 const chinese=subject==='hcl',maths=subject==='math';
 const label=value=>chinese?value.split('¦')[1]:maths?mathPhrase(value.split('¦')[1],value.split('¦')[0]):studioText(subject,value);
 return `<section class="mock-picker"><div><span class="over">PSLE</span><h2>${label('Choose a practice form¦选择模拟套卷')}</h2></div><nav class="tabs" aria-label="${chinese||maths?'模拟套卷':'Practice forms'}">${mockForms.map(letter=>{
  const url=chinese?hclPath('exam',letter):maths?'#/exam/'+mockRouteKey(foundation,letter):studioUrl(subject,'exam',mockRouteKey(foundation,letter));
  const upper=letter.toUpperCase();
  return `<a class="${form===letter?'active':''}" ${form===letter?'aria-current="page"':''} href="${url}">${label(`Form ${upper}¦${upper} 套`)}</a>`;
 }).join('')}</nav></section><details class="mock-book" id="mock-book" data-subj="${subject}" data-set="${form}" data-track="${foundation?'foundation':'standard'}"><summary>${label('Whole form · preview and print¦整套试卷 · 预览与打印')}</summary><div class="book-tools"><button type="button" class="btn" id="book-switch">${label('View answer key¦查看整套答案')}</button><button type="button" class="btn" id="book-print">${label('Print current version¦打印当前版本')}</button></div><div id="book-pages"></div></details>`;
}
function mathExamReturn(item){
 if(item.form)return '#/exam/'+mockRouteKey(item.track==='foundation',item.form);
 return '#/exam/'+(['exam-3','exam-4'].includes(item.id)?'foundation':'standard');
}
function bindMockBook(){
 const book=document.querySelector('#mock-book');
 if(!book)return;
 const {subj:subject,set:form,track}=book.dataset;
 const maths=subject==='math',chinese=subject==='hcl',foundation=track==='foundation';
 let answers=false;
 const text=(en,zh)=>chinese?html(zh):maths?html(mathPhrase(zh,en)):studioText(subject,en+'¦'+zh);
 const markup=value=>maths||chinese?html(value):studioText(subject,value);
 function render(){
  const label=form.toUpperCase(),level=foundation?'foundation-exam':'exam';
  let groups=maths?units.filter(unit=>unit.form===form&&unit.track===track):chinese?hclGroup(0).filter(unit=>(unit.form||'a')===form):studioGroup(subject,level).filter(unit=>(unit.form||'a')===form);
  if(subject==='english')groups=groups.slice().sort((a,b)=>a.paper-b.paper||(a.order||0)-(b.order||0));
  const title=subject==='english'?'English Language':subject==='science'?text('Science','科学'):chinese?'高级华文':text('Mathematics','数学');
  const heading=`<h2>${title} · ${chinese?'':text(foundation?'Foundation':'Standard',foundation?'基础':'标准')+' · '}${text('Form '+label,label+' 套')}</h2><p>${answers?text('Answer key and self-check notes. Not an official mark scheme.','参考答案与自核要点，非官方评分标准。'):text('Learner copy. Work on separate paper. No answers are shown.','作答版：请另备答题纸。此版不显示答案。')}</p>`;
  const body=groups.map(unit=>{
   const tasks=maths?unit.questions:unit.tasks;
   const source=maths?unit.method:chinese?unit.passage:unit.material;
   const guide=unit.listen&&!answers?text('Have a partner read the transcript from the answer-key version twice.','请同伴使用答案版的读稿朗读两遍。'):source.split('\n').map(line=>`<p>${markup(line)}</p>`).join('');
   const note=chinese?unit.lesson:maths?'':unit.guide;
   return `<section class="book-group"><h3>${markup(unit.title)}</h3>${note?`<p>${markup(note)}</p>`:''}<div class="book-material">${guide}${maths||chinese?'':studioDiagram(unit)}</div><ol>${tasks.map((task,index)=>{
    const choices=maths?opts(task):chinese&&task.type==='选'?(task.options?.length?task.options:unit.bank):task.options;
    const response=maths||chinese?task.key:task.kind==='choice'?task.options[task.index]:task.kind==='short'?task.answers[0]:task.model;
    const marks=task.marks??unit.itemMarks?.[index]??unit.marks;
    return `<li><div>${markup(task.prompt??task.text)}${marks?` <small>[${marks}]</small>`:''}</div>${!maths&&!chinese?studioPicture(unit.figures?.[index]):''}${choices?.length?`<div class="book-options">${choices.map((option,pos)=>`<span>(${pos+1}) ${markup(option)}</span>`).join('')}</div>`:''}${answers?`<div class="book-solution"><b>${text('Answer','参考答案')}</b>${String(response).split('\n').map(line=>`<p>${markup(line)}</p>`).join('')}<p>${markup(task.why)}</p></div>`:''}</li>`;
   }).join('')}</ol></section>`;
  }).join('');
  const pages=book.querySelector('#book-pages'),toggle=book.querySelector('#book-switch');
  toggle.innerHTML=answers?text('Back to learner copy','返回作答版'):text('View answer key','查看整套答案');
  pages.innerHTML=heading+body;
  if(maths&&activeStudioLanguage()==='en'){switchText(pages);switchText(toggle);}
 }
 book.ontoggle=()=>{if(book.open&&!book.querySelector('#book-pages').childElementCount)render();};
 book.querySelector('#book-switch').onclick=()=>{answers=!answers;render();};
 book.querySelector('#book-print').onclick=()=>{render();window.print();};
}
