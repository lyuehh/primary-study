const hclEditions={
 '2015':{title:'欢乐伙伴',scope:'小一至小六',source:hclSources.chars15},
 '2024':{title:'欢乐伙伴 2.0',scope:'小一至小三',source:hclSources.chars24}
};
const hclCharUrl=(edition,grade,number)=>hclPath('characters',[edition,grade,number].filter(Boolean).join('-'));
const hclCharYear=grade=>hclYears[grade-1][0];
const hclCharVolumes=['上册','下册'];
const hclCharIndex=Object.fromEntries(Object.entries(hclBooks).map(([edition,pages])=>[edition,
 pages.flatMap((rows,page)=>rows.map(([label,read,write],offset)=>({
  grade:Math.floor(page/2)+1,volume:page%2,page:page+1,number:offset+1+(page%2?pages[page-1].length:0),label,read,write
 })))
]));
const hclCharCount=(lessons,field)=>new Set(lessons.map(lesson=>lesson[field]).join('')).size;
const hclCharYearCount=edition=>hclBooks[edition].length/2;
const hclCharGrades=(edition,grade)=>hclCharIndex[edition].filter(lesson=>lesson.grade===grade);
function hclCharBook(edition,grade){
 const book=hclEditions[edition];
 return edition==='2024'&&grade===2?{...book,track:'小学华文',source:hclSources.chars24Chinese}:{...book,track:'高级华文'};
}

function hclCharVersions(edition,grade){
 return `<nav class="char-versions" aria-label="选择字表版本">${Object.entries(hclEditions).map(([key,book])=>
  `<a href="${hclCharUrl(key,grade<=hclCharYearCount(key)?grade:0)}"${key===edition?' aria-current="true"':''}><strong>${key} 版 · ${book.title}</strong><span>${book.scope}</span></a>`).join('')}</nav>`;
}
function hclCharSearch(edition){
 return `<section class="pane char-search" data-char-edition="${edition}"><h2><label for="char-query">按字查课次</label></h2>
 <p id="char-hint">输入一个汉字，分别查它在哪一课认、哪一课写。查找范围：${edition} 版${hclEditions[edition].scope}。</p>
 <input id="char-query" class="entry" type="search" placeholder="例如：鱼" aria-describedby="char-hint" autocomplete="off">
 <div id="char-results" aria-live="polite" aria-atomic="true"></div></section>`;
}
function hclCharSearchResult(edition,query){
 if(!query)return '';
 if(!/^\p{Script=Han}$/u.test(query))return '<p>请一次输入一个汉字，不加拼音或标点。</p>';
 const source=hclCharIndex[edition];
 const items=[['识读',source.filter(lesson=>lesson.read.includes(query))],['识写',source.filter(lesson=>lesson.write.includes(query))]];
 return `<p><strong>「${html(query)}」</strong> · ${edition} 版</p><ul>${items.map(([skill,matches])=>`<li><b>${skill}</b>：${matches.length?
  matches.map(lesson=>`<a href="${hclCharUrl(edition,lesson.grade,lesson.number)}">${hclCharYear(lesson.grade)}${hclCharVolumes[lesson.volume]} · ${lesson.label}</a>${edition==='2024'?`（${hclCharBook(edition,lesson.grade).track}）`:''}`).join('；'):'本版已收录的这一栏没有列出'}</li>`).join('')}</ul>`;
}
function hclCharCatalog(edition){
 const book=hclEditions[edition],lessons=hclCharIndex[edition];
 return hclTrail(['分级生字表'])+head('高级华文　／　识字与写字','分级生字表','先看课本封面选版本，再选年级。每一课都按教育部字表原有的两栏排列：识读字要认得，识写字还要能动笔写。')+
 hclCharVersions(edition,0)+`<section class="pane"><div class="over">${edition} 版　／　${book.scope}</div><h2>《${book.title}》年级目录</h2>
 <p>${edition==='2015'?'这是六个年级的完整字表。小六结束时，课标的累计目标是辨识 1800–1900 字、书写 1400–1500 字；下表列的是生字表实际字数。':'小二上下册使用《小学华文生字表》，小一和小三仍使用《小学高级华文生字表》。合计按栏跨年级去重，重复出现的字只计一次；这不是单一课程的官方累计字数。'}</p>
 <div class="tablewrap"><table class="spec char-summary"><caption>按栏统计，同一字可分别计入识读与识写，两栏不相加。</caption><thead><tr><th scope="col">年级</th><th scope="col">课数</th><th scope="col">识读字</th><th scope="col">识写字</th></tr></thead><tbody>
 ${Array.from({length:hclCharYearCount(edition)},(_,index)=>{
  const grade=index+1,rows=hclCharGrades(edition,grade);return `<tr><th scope="row"><a aria-label="查看${hclCharYear(grade)}生字表" href="${hclCharUrl(edition,grade)}">${hclCharYear(grade)} →</a></th><td>${rows.length}</td><td>${hclCharCount(rows,'read')}</td><td>${hclCharCount(rows,'write')}</td></tr>`;
 }).join('')}</tbody><tfoot><tr><th scope="row">合计</th><td>${lessons.length}</td><td>${hclCharCount(lessons,'read')}</td><td>${hclCharCount(lessons,'write')}</td></tr></tfoot></table></div>
 <p class="notice">教育部原表：${edition==='2024'?outer(hclCharBook(edition,2).source+'#page=3','小二：小学华文')+' · ':''}${outer(book.source,edition==='2024'?'小一、小三：高级华文':'小一至小六：高级华文')} · <a href="#/hcl/sources">查课程标准与实施届别</a></p></section>`+hclCharSearch(edition);
}
function hclCharPair(lesson){
 return `<div class="char-pair">${[['read','识读字'],['write','识写字']].map(([field,label])=>`<div class="char-column" data-char-column="${field}"><h4>${label}<small>${lesson[field].length} 字</small></h4><p>${lesson[field]}</p></div>`).join('')}</div>`;
}
function hclCharGradePage(edition,grade){
 const year=hclCharYear(grade),book=hclCharBook(edition,grade),lessons=hclCharGrades(edition,grade);
 return hclTrail(['分级生字表',hclCharUrl(edition)],[year])+head(`${edition} 版　／　《${book.title}》${book.track}`,year+'生字表',`本年级上下册共 ${lessons.length} 课，识读 ${hclCharCount(lessons,'read')} 字，识写 ${hclCharCount(lessons,'write')} 字。认和写有时安排在不同课，两栏按原表保留。`)+
 hclCharVersions(edition,grade)+`<nav class="char-grade-nav" aria-label="本版年级">${Array.from({length:hclCharYearCount(edition)},(_,index)=>`<a href="${hclCharUrl(edition,index+1)}"${index+1===grade?' aria-current="page"':''}>${hclCharYear(index+1)}</a>`).join('')}<a href="${hclCharUrl(edition)}">年级总表</a></nav>
 <section class="pane char-controls" aria-label="筛选字表"><label>选择分册 <select id="char-volume"><option value="all">上下册</option><option value="0">上册</option><option value="1">下册</option></select></label><label>显示字栏 <select id="char-field"><option value="all">识读和识写</option><option value="read">只看识读字</option><option value="write">只看识写字</option></select></label></section>
 ${hclCharVolumes.map((volume,index)=>`<section class="collection char-volume" data-char-volume="${index}"><div class="sect-head"><h2>${year}${volume}</h2>${outer(book.source+'#page='+((grade-1)*2+index+1),'对照本册原表')}</div>${lessons.filter(lesson=>lesson.volume===index).map(lesson=>`<article class="pane char-lesson"><div class="char-lesson-head"><h3>${lesson.label}</h3><a href="${hclCharUrl(edition,grade,lesson.number)}" aria-label="${lesson.label}单课练写纸">单课练写纸 →</a></div>${hclCharPair(lesson)}</article>`).join('')}</section>`).join('')}`+hclCharSearch(edition);
}
function hclCharWorksheet(edition,lesson){
 const {grade,volume,label,write}=lesson,year=hclCharYear(grade),book=hclCharBook(edition,grade);
 const caption=`${edition} 版《${book.title}》${book.track} · ${year}${hclCharVolumes[volume]} · ${label}`;
 return `<div class="char-sheet-intro">${hclTrail(['分级生字表',hclCharUrl(edition)],[year+'生字表',hclCharUrl(edition,grade)],[label])}
 ${head(caption,'单课练写纸','先认读本课的字，再读范字、组个词。动笔时先照样写一个，再遮住范字自己写，最后打开范字逐笔核对。')}
 <section class="pane">${hclCharPair(lesson)}</section></div>
 <section class="pane char-paper"><div class="over">${caption}</div><h2>识写练习 · ${write.length} 字</h2>
 <div class="char-paper-tools"><label><input type="checkbox" id="char-cover"> 遮住格中的范字</label><button type="button" id="char-print" class="btn">打印练写纸</button></div>
 <div class="pen-rows">${[...write].map(char=>`<div class="pen-row"><span class="pen-cell"><b>${char}</b></span>${'<span class="pen-cell" aria-hidden="true"></span>'.repeat(3)}</div>`).join('')}</div></section>
 <div class="actions char-back">${link(hclCharUrl(edition,grade),'返回'+year+'生字表')}${outer(book.source+'#page='+lesson.page,'对照本课出处')}</div>`;
}
function hclCharactersRoute(key){
 const match=/^(2015|2024)(?:-([1-6])(?:-([1-9]\d?))?)?$/.exec(key||'2015');
 if(!match)return null;
 const [,edition,gradeText,numberText]=match,grade=Number(gradeText);
 if(!gradeText)return {view:hclCharCatalog(edition),title:edition+' 版分级生字表',characters:true};
 if(grade>hclCharYearCount(edition))return null;
 if(!numberText)return {view:hclCharGradePage(edition,grade),title:hclCharYear(grade)+'生字表',characters:true};
 const lesson=hclCharGrades(edition,grade).find(row=>row.number===Number(numberText));
 return lesson?{view:hclCharWorksheet(edition,lesson),title:hclCharYear(grade)+lesson.label+'练写纸',characters:true}:null;
}
function bindHclCharacters(){
 const search=document.querySelector('.char-search');
 if(search){
  const query=search.querySelector('input'),result=search.querySelector('#char-results');
  const refresh=()=>{result.innerHTML=hclCharSearchResult(search.dataset.charEdition,query.value.trim());};
  query.addEventListener('input',event=>{if(!event.isComposing)refresh();});query.addEventListener('compositionend',refresh);
 }
 document.querySelector('#char-volume')?.addEventListener('change',event=>{
  for(const section of document.querySelectorAll('[data-char-volume]'))section.hidden=event.target.value!=='all'&&section.dataset.charVolume!==event.target.value;
 });
 document.querySelector('#char-field')?.addEventListener('change',event=>{
  for(const column of document.querySelectorAll('[data-char-column]'))column.hidden=event.target.value!=='all'&&column.dataset.charColumn!==event.target.value;
 });
 document.querySelector('#char-cover')?.addEventListener('change',event=>{
  for(const sample of document.querySelectorAll('.pen-cell b'))sample.hidden=event.target.checked;
 });
 document.querySelector('#char-print')?.addEventListener('click',()=>window.print());
}
