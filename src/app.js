const html=value=>String(value).replace(/[&<>"']/g,token=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[token]));
const allQuestions=units.flatMap(item=>item.questions).concat(challenges);
const byId=new Map(units.map(item=>[item.id,item]));
const questionsById=new Map(allQuestions.map(item=>[item.id,item]));
const tracks=key=>units.filter(item=>item.grade===key);
const gradeName=key=>key==='exam'?'PSLE 备考':grades[key][0]+(key[0]==='f'?' · 基础数学':Number(key[1])>=5?' · 标准数学':'');
const dig=question=>question.extra.includes('@')?diagramMap[question.extra.split('@')[1]]||'':'';
const opts=question=>question.extra.includes('~')?question.extra.split('~'):null;
const paperTask=question=>question.extra.startsWith('draw');
const storageKey='sg-math-atlas-v1';
let saved={},persistent=true,reviewIds=[];
try{const data=JSON.parse(localStorage.getItem(storageKey)||'{}');if(data&&typeof data==='object'&&!Array.isArray(data))saved=data;}catch{persistent=false;}
function record(id){return saved[id]&&typeof saved[id]==='object'?saved[id]:{};}
function save(id,data){saved[id]={...record(id),...data};try{localStorage.setItem(storageKey,JSON.stringify(saved));}catch{persistent=false;}}
function norm(value){return String(value).normalize('NFKC').toLowerCase().trim().replace(/[−–]/g,'-').replace(/⁄|∕/g,'/').replace(/\s*\/\s*/g,'/').replace(/\s*:\s*/g,':').replace(/(\d)\s*又\s*(?=\d+\/)/g,'$1 ').replace(/\s+/g,' ');}
function rationalValue(text){
  if(text.length>80)return null;
  if(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)){
    const [whole,decimal='']=text.split('.');
    return [BigInt((whole+decimal).replace(/^\+/,'')||'0'),10n**BigInt(decimal.length)];
  }
  const fraction=/^(?:(\d+) )?(\d+)\/([1-9]\d*)$/.exec(text);
  if(!fraction)return null;
  const denominator=BigInt(fraction[3]);
  return [BigInt(fraction[1]||0)*denominator+BigInt(fraction[2]),denominator];
}
function isCorrect(input,question){
  const target=norm(question.key),value=norm(input);
  if(value===target)return true;
  if(question.extra==='words'){
    const words=text=>text.replace(/[-,]/g,' ').replace(/\band\b/g,' ').replace(/\s+/g,' ').trim();
    return words(value)===words(target);
  }
  if(opts(question)||paperTask(question))return false;
  const parts=value.split(/[;；、\n]+/).map(norm),keys=target.split(';').map(norm);
  if(parts.length!==keys.length)return false;
  return keys.every((key,index)=>{
    const entry=answerNames.get(parts[index])??parts[index];
    if(entry===key)return true;
    const aliases={'立方体':'正方体','圆锥体':'圆锥','圆柱体':'圆柱','球体':'球','圆形':'圆','矩形':'长方形'};
    if(Object.hasOwn(aliases,entry)&&aliases[entry]===key)return true;
    if((entry==='l'||entry==='升')&&key===norm('ℓ'))return true;
    if(/^0\d:\d\d$/.test(entry)&&entry.slice(1)===key)return true;
    if(question.extra==='exact')return false;
    if(key.includes(':')||!entry)return false;
    if(key.includes('/')&&(question.text.includes('分数')||question.text.includes('几分之几'))&&!entry.includes('/'))return false;
    if(key.includes('.')&&entry.includes('/')&&(question.text.includes('小数')||question.text.includes('多少元')))return false;
    const left=rationalValue(entry),right=rationalValue(key);
    return !!left&&!!right&&left[0]*right[1]===right[0]*left[1];
  });
}
const link=(href,text,kind='',glyph='')=>`<a class="btn ${kind}" href="${href}">${text}${glyph?icon(glyph):''}</a>`;
const outer=(url,label)=>`<a href="${html(url)}" target="_blank" rel="noopener noreferrer">${html(label)} ↗</a>`;
const tag=text=>`<span class="tag">${html(text)}</span>`;
const crumb=(...links)=>`<div class="trail" aria-label="当前位置"><a href="#/math">学习地图</a>${links.map(([text,path])=>`<b>/</b>${path?`<a href="${path}">${html(text)}</a>`:`<span>${html(text)}</span>`}`).join('')}</div>`;
const head=(caption,title,desc,labels=[])=>`<section class="page-hero"><div class="eyebrow">${html(caption)}</div><h1>${html(title)}</h1><p>${html(desc)}</p>${labels.length?`<div class="chips">${labels.map(tag).join('')}</div>`:''}</section>`;
const unitPath=item=>`#/lesson/${item.id}`;
const quizPath=(id,index=0)=>`#/practice/${id}/${index+1}`;
const countDone=list=>list.filter(q=>['right','self'].includes(record(q.id).status)).length;
const studyUnits=units.filter(item=>item.grade!=='exam');
const studyCount=studyUnits.reduce((sum,item)=>sum+item.questions.length,0);
function home(){
  const cards=Object.keys(grades).slice(0,6).map((key,index)=>{
    const data=grades[key],both=index>=4?[...tracks(key),...tracks('f'+key[1])]:tracks(key);
    return `<a class="grade-card" href="#/grade/${key}" style="--tint:${['#ecf3e9','#f9f0df','#eaf1f5','#f1edf5','#f9eee6','#f0f3e5'][index]}"><div class="grade-line">${gradeArt(index+1)}<div><small>PRIMARY 0${index+1}</small><h3>${data[0]}</h3></div></div><p>${data[1]}</p><div class="card-end"><span class="meta">${index<4?'共同课程':'标准 / 基础'} · ${both.length} 个单元</span>${icon('arrow')}</div></a>`;
  }).join('');
  return `<section class="hero"><div><div class="eyebrow">SINGAPORE MATH ATLAS　/　学习地图</div><h1>新加坡小学数学</h1><p>从小一数数，到小六解决多步问题。按年级找到要学的知识点，读一个例子，再动手做一道题。</p><div class="actions">${link('#/grade/p1','从小一开始','primary','arrow')}${link('#/exam','PSLE 备考指南','','exam')}</div></div>${heroArt()}</section>
  <section class="collection"><div class="sect-head"><div><div class="over">01　/　CURRICULUM</div><h2>按年级学习</h2></div><span class="meta">P1 — P6　·　${studyUnits.length} 个单元</span></div><div class="grade-grid">${cards}</div></section>
  <div class="strip challenge-strip"><div><div class="over">PROBLEM LAB　/　P6 STANDARD</div><h3>小六压轴挑战</h3><p>题干、提示和每一步解法都有中英文对照。</p></div>${link('#/challenge','进入压轴挑战','primary','arrow')}</div>
  <div class="strip"><div><div class="over">FIELD NOTES　/　编写说明</div><h3>学什么，为什么这样考？</h3><p>对照 MOE 分级大纲与 SEAB 考核目标，区分课程要求、原创练习和公开真题解读。</p></div>${link('#/sources','查看资料依据','','file')}</div>`;
}
function unitRow(item,index){
  return `<a class="unit-row" href="${unitPath(item)}"><span class="serial">${String(index+1).padStart(2,'0')}</span><div><h3>${html(item.title)}</h3><div class="eng">${html(item.english)}</div></div><span class="right"><span class="meta">${item.questions.length} 道任务 · 已通过 ${countDone(item.questions)}</span>${icon('right')}</span></a>`;
}
const gradeAims={
 p1:['用计数、十位和个位解释答案。','用实物或图演示合并、比较、等组与平分。','读出长度、钟面和简单图表，说清单位。'],
 p2:['熟练表内乘除，用反向运算验算。','区别整体的等份、钱币面值和测量单位。','按图例读数，描述有一项或两项属性的规律。'],
 p3:['用估算或乘除互逆检查笔算。','画时间线，通分或换算复名数，再解决情境题。','区分周长与面积，正确读条形图刻度。'],
 p4:['说明位值、近似、因倍数和不同数表示之间的关系。','分割组合图，正确量角和作图，说明折叠或对称的依据。','在表格、折线图与饼图中提取并解释资料。'],
 p5:['无计算器处理指定整数、小数与分数运算。','为折扣、单位率、三角形面积及水量选择合适模型。','用图形性质给出求角次序，不只报答案。'],
 p6:['在分数、百分数、比与代数之间选取合适表示。','分析变化前后哪些量不变；写出多步关系。','检验边界、单位、平均数基数与答案合理性。'],
 f5:['无计算器做指定范围的核心四则运算。','在时间、换单位和单位率情境中选择正确算式。','读图表、用工具作图，并解释面积、周长和体积的差别。'],
 f6:['掌握分数除法、小数运算和百分数应用。','读懂简单的生活情境，分清容积、水量和周界。','利用饼图、平均数或几何性质作出有依据的推断。']
};
function gradePage(key){
 const data=grades[key],group=tracks(key),year=key[1],upper=Number(year)>=5;
 return crumb([gradeName(key)])+head(`PRIMARY 0${year}　/　${key[0]==='f'?'FOUNDATION':upper?'STANDARD':'COMMON'}`,`${data[0]} · ${data[1]}`,data[2],[`${group.length} 个单元`,`${group.flatMap(item=>item.questions).length} 道任务`,`MOE 第 ${data[3]} 页`])+
 (upper?`<nav class="tabs" aria-label="课程路线">${['p','f'].map(prefix=>`<a class="${prefix===key[0]?'active':''}" href="#/grade/${prefix+year}">${prefix==='p'?'标准数学 Standard':'基础数学 Foundation'}</a>`).join('')}</nav>`:'')+
 `<div class="pane"><div class="over">LEARNING OUTCOMES</div><h3>学完本年级，试着做到</h3><ul class="coverage">${gradeAims[key].map(aim=>`<li>${aim}</li>`).join('')}</ul><p class="notice">这是本册的掌握检查，不是校内考试配分。目录按本级大纲列出，已学内容继续使用。${outer(moe+`#page=${data[3].split('–')[0]}`,'对照原页')}</p></div>`+
 strands.map((name,strand)=>{const selected=group.filter(item=>item.strand===strand);return selected.length?`<section class="band"><div class="sect-head"><h2>${icon(['layers','pencil','progress'][strand])} ${name}</h2><span class="meta">${selected.length} 个单元</span></div><div class="units">${selected.map(item=>unitRow(item,group.indexOf(item))).join('')}</div></section>`:'';}).join('')+
 `<div class="strip"><p>检查是否学过每一个条目：从官方编号直接定位到对应练习。</p>${link('#/coverage/'+key,'逐项对照表','','right')}</div>`;
}
function coverage(key){
 const group=tracks(key),count=scopeIndex[key].flatMap(expandCodes).length;
 return crumb([gradeName(key),'#/grade/'+key],['逐项对照表'])+head('SYLLABUS CROSSWALK',gradeName(key)+' · 逐项对照',`本路线有 ${count} 个编号条目。编号随主题重新起算；同一题可以练多个目标，同一目标也可以有多道题。`)+
 group.map((item,index)=>`<section class="pane"><div class="over">${strands[item.strand]} ／ ${outer(moe+'#page='+item.page,'MOE p.'+item.page)}</div><h2>${html(item.title)}</h2><table class="spec"><thead><tr><th>编号</th><th>相关练习 · 点击作答</th></tr></thead><tbody>${expandCodes(scopeIndex[key][index]).map(code=>`<tr><td>${html(code)}</td><td>${item.questions.map((q,pos)=>expandCodes(q.code).includes(code)?`<a href="${quizPath(item.id,pos)}">${html(q.goal)}</a>`:'').filter(Boolean).join(' ／ ')}</td></tr>`).join('')}</tbody></table></section>`).join('');
}
function sourceLine(item){return item.form?mathPhrase('原创整套模拟卷 · 分值供练习参考','Original full-length practice form · practice marks only'):item.grade==='exam'?'原创模拟短练 · 标签指本册对应的主要考核目标':`MOE 大纲第 ${item.page} 页 · ${strands[item.strand]} · 编号须连同主题阅读`;}
function lesson(item){
 const isExam=item.grade==='exam';
 return crumb([gradeName(item.grade),isExam?mathExamReturn(item):'#/grade/'+item.grade],[item.title])+
 head(item.english.toUpperCase(),item.title,sourceLine(item),[`${item.questions.length} 道任务`,`已通过 ${countDone(item.questions)} 道`])+
 `<div class="pane"><div class="over">${isExam?'PRACTICE NOTES':'FIELD GUIDE'}</div><h2>${isExam?'答题说明':'先理解，再计算'}</h2><p>${html(item.method)}</p><div class="example"><strong>${isExam?'练习提醒':'例子'}　</strong>${html(item.example)}</div><div class="actions">${link(quizPath(item.id),'开始本组练习','primary','arrow')}</div></div>
 <section><div class="sect-head"><h2>${isExam?'题目导航':'掌握清单'}</h2><span class="meta">${isExam?'原创 · 非历年试题':outer(moe+'#page='+item.page,'核对官方原页')}</span></div>
 ${item.questions.map((question,index)=>`<details class="lesson-row"><summary>${html(question.goal)}　<span class="meta">${html(question.code)}</span></summary><div class="detail-body"><p>${html(question.text)}</p>${dig(question)}${link(quizPath(item.id,index),'练这一题','','pencil')}</div></details>`).join('')}</section>`;
}
const examTab=foundation=>`<nav class="tabs" aria-label="考试路线"><a class="${!foundation?'active':''}" href="#/exam/standard">标准数学 0008</a><a class="${foundation?'active':''}" href="#/exam/foundation">基础数学 0038</a></nav>`;
function examPage(foundation,form='a'){
 const rows=foundation?[['卷一 A','选择','10×1 分＋10×2 分','30'],['卷一 B','简答','8×2 分','16'],['卷二','简答','10×2 分','20'],['卷二','结构题','4 题，每题 3 或 4 分','14']]:
 [['卷一 A','选择','10×1 分＋8×2 分','26'],['卷一 B','简答','12×2 分','24'],['卷二','简答','5×2 分','10'],['卷二','结构／长答','10 题，每题 3、4 或 5 分','40']];
 const full=tracks('exam').filter(item=>item.form===form&&item.track===(foundation?'foundation':'standard'));
 return crumb(['PSLE 专区'])+head('EXAM FIELD GUIDE　/　2026','小六离校考试 · 数学','考的不只是算对，还包括读懂资料、选择方法和解释推理。先确认自己的课程路线，再按卷别练习。')+examTab(foundation)+mockPicker('math',form,foundation)+
 `<section class="collection"><div class="sect-head"><h2>${mathPhrase(`模拟 ${form.toUpperCase()} 套`,`Practice form ${form.toUpperCase()}`)}</h2><span class="meta">${full.reduce((sum,item)=>sum+item.questions.length,0)} Q · ${foundation?80:100} pts</span></div><div class="units">${full.map(unitRow).join('')}</div><p class="notice">${mathPhrase('按卷一、卷二的顺序练习；A、B、C 为固定平行卷，部分同型但数据不同。原有短练仍在下方。','Work through Papers 1 and 2 in order. Forms A, B and C are fixed parallel forms; some task designs recur with different data. The original short sets remain below.')}</p></section>`+
 `<div class="pane"><div class="over">01　/　ASSESSMENT OBJECTIVES</div><h2>三类考核目标</h2><p><strong>AO1　回忆与计算：</strong>回忆事实、概念、规则和公式；完成直接计算${foundation?'。':'及基本代数步骤。'}</p><p><strong>AO2　理解与应用：</strong>解读资料，在${foundation?'多种简单情境':'不同情境'}中应用概念和技能。</p><p><strong>AO3　分析与推理：</strong>${foundation?'在简单情境中分析资料、推断并说明理由。':'作数学推理，分析资料、作出推断，并选择合适策略解决问题。'}</p></div>
 <section class="pane"><div class="over">02　/　PAPER FORMAT</div><h2>${foundation?'基础数学':'标准数学'}考试格式</h2><p>同日两份笔试，中间休息，共三本题册。<strong>${foundation?'42 题 · 80 分 · 共 1 小时 45 分':'45 题 · 100 分 · 共 2 小时 30 分'}</strong>。</p><div class="tablewrap"><table class="spec"><thead><tr><th>卷别</th><th>题型</th><th>题量与配分</th><th>分数</th></tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(cell=>`<td>${cell}</td>`).join('')+'</tr>').join('')}</tbody></table></div><p><strong>卷一：</strong>${foundation?'60 分钟，46 分':'70 分钟，50 分'}，不可使用计算器。<strong>卷二：</strong>${foundation?'45 分钟，34 分':'80 分钟，50 分'}，可用准许的计算器。</p><p class="notice">正式选择题四选一；两分简答若分两问，各 1 分；单问若答案错而方法正确可得 1 分。结构／长答须写清步骤，按题给单位作答。${outer(spec(foundation?'0038':'0008'),'SEAB 原文')}</p></section>
 <section class="pane"><div class="over">03　/　PAST-PAPER LENS</div><h2>读一道真题：水为什么会溢出？</h2><p>教育部在 2026 年讲话中解释了 2022 年 PSLE 的一道结构题：先求容器 X 的水量（2 分），再处理从 Y 倒回 X 时的溢水（3 分）。第一问提供第二问所需的中间量。</p><div class="example"><strong>可迁移的方法　</strong>画出水位 → 算剩余容量 → 与倒入量比较。如果倒入量不超过剩余容量，溢出量就是零。不能假设两次倾倒后总水量仍不变。</div><p class="notice">${outer(speech,'教育部讲话第 45 段及题图')}。两条路线的卷二均有同思路的新题；并非两种考试均出过原题。</p></section>
 <section class="band"><div class="sect-head"><div><div class="over">04　/　ORIGINAL PRACTICE</div><h2>分卷模拟短练</h2></div></div><div class="units">${tracks('exam').slice(foundation?2:0,foundation?4:2).map(unitRow).join('')}</div><p class="helper">短练体现题型，不模拟完整题量、时长或难度分布；网页反馈不是正式分数。</p>${foundation?'':link('#/challenge','进入压轴挑战','','arrow')}</section>`;
}
function sources(){
 return crumb(['资料与使用说明'])+head('EDITORIAL NOTES　/　资料依据','这本数册是怎样编写的？','以年级课程确定学习边界，以考试说明确定题型，以公开题例观察真实的推理过程。')+
 `<section class="pane"><h2>一手资料与适用范围</h2><ol class="linklist"><li>${outer(moe,'MOE《Mathematics Syllabus: Primary One to Six》')}：2021 小一入学 cohort 起实施，2025 年 10 月更新。第 30 页说明从 2026 年起适用于小六；第 31–50 页是分级依据。</li>
 <li>SEAB《PSLE Mathematics》，${outer(spec('0008'),'0008 标准数学')} 及 ${outer(spec('0038'),'0038 基础数学')}：均标明 For Examination from 2026。分别核对目标、题型、题量、分值、时长及计算器规则。</li>
 <li>${outer(speech,'MOE 2026 年 3 月 3 日国会拨款委员会讲话')}：第 45 段公开说明 2022 年水箱题如何分问。本册只概述设计并编写新情境，没有复制原卷。</li></ol>
 <p class="notice">课程适用版本：2026 小六起。中文名称、讲解、掌握建议、题目和图示为独立编写，不是官方译本或认可教材。学校的教学顺序可不同；赴考前应复核报考年度说明。</p></section>
 <section class="pane"><h2>覆盖索引</h2><p>第 31–50 页共 ${officialCount} 个编号条目（同一编号下的项目符号不另计）。点击路线查看每个条目对应的练习。三大领域按该年新列内容展示，并非每年都有新增统计。</p><div class="tablewrap"><table class="spec"><thead><tr><th>路线对照表</th><th>大纲页</th><th>单元</th><th>练习任务</th></tr></thead><tbody>${Object.keys(grades).map(key=>`<tr><td><a href="#/coverage/${key}">${gradeName(key)}</a></td><td>${grades[key][3]}</td><td>${tracks(key).length}</td><td>${tracks(key).flatMap(item=>item.questions).length}</td></tr>`).join('')}</tbody></table></div><p class="notice">例：比和平均数在标准小六；饼图和展开图在小四；百分数分别在标准小五、基础小六。不要直接套用旧大纲的年级表。基础路线承接共同课程，但小五、小六应以其独立条目为准。</p></section>
 <section class="pane"><h2>怎样学习与自评</h2><p>先用实物摆一摆，再画等份长条、方格图或时间线，最后写算式。应用题按「理解问题 → 选方法 → 执行 → 回看」：尝试画图、列表、找规律、倒推或分步骤；用单位、估算和逆运算检查。</p><p>课程框架以解决问题为中心，同时发展概念、技能、过程、态度与元认知。练习后说一句「我为什么这样算」，比只看对错更有用。低年级的活动不是小六统考试卷，本站也不推算 AL 等级。</p><p>读数、几何作图及量尺任务有自核标准；建议备方格纸、直尺、三角尺与量角器。网页示意图不保证屏幕上的厘米比例。考试在英文语境下进行，本册可切换中英文。</p></section>
 <section class="pane"><h2>离线与记录</h2><p>全站自包含在一个 HTML 文件内。打开后学习无需网络；官方资料链接需要联网。练习记录和草稿只保存在当前浏览器，不上传。更换设备、换网址或清理浏览器数据不会保留原记录。</p></section>`;
}
function progress(){
 const attempted=allQuestions.filter(q=>record(q.id).status),retry=attempted.filter(q=>['wrong','seen'].includes(record(q.id).status));
 const groups=[...Object.keys(grades),'exam','challenge'].map(key=>{
  const lab=key==='challenge',group=lab?challenges:tracks(key).flatMap(item=>item.questions);
  return `<tr><td><a href="${lab||key==='exam'?'#/'+key:'#/grade/'+key}">${lab?'压轴挑战':gradeName(key)}</a></td><td>${countDone(group)} / ${group.length}</td><td>${group.filter(q=>['wrong','seen'].includes(record(q.id).status)).length}</td></tr>`;
 }).join('');
 return crumb(['练习记录'])+head('MY FIELD NOTES　/　本机记录','我的练习记录','每题显示最近一次状态；「已通过」含答对和动手自核通过。只看了解析而未独立完成，会进入待复习。')+
 `<div class="stats"><div><strong>${attempted.length}</strong>已做或已看</div><div><strong>${countDone(attempted)}</strong>已通过</div><div><strong>${retry.length}</strong>待复习</div></div>
 <section class="pane"><h2>待复习题单</h2>${retry.length?`<p>从最近有困难的题目重新开始，先独立作答再对照方法。</p><button id="review" class="btn primary">重练这 ${retry.length} 题 ${icon('arrow')}</button>`:`<p>目前没有待复习题。${attempted.length?'可以继续下一个单元。':'提交过的答案和看过解析的题会记录在这里。'}</p>${link('#/math','选择年级','','arrow')}`}</section>
 <section class="pane"><h2>按路线查看</h2><table class="spec"><tr><th>路线</th><th>通过 / 全部</th><th>待复习</th></tr>${groups}</table><p class="notice">${persistent?'记录仅存于本机浏览器。':'浏览器阻止了本地保存，当前记录只在本次打开期间有效。'}</p></section>`;
}
function practice(id,index){
 const review=id==='review',item=byId.get(id);
 const qs=review?reviewIds.map(key=>questionsById.get(key)).filter(Boolean):item?.questions;
 if(!qs?.length)return progress();
 if(index<0||!Number.isInteger(index)||index>qs.length)return notFound();
 const back=review?'#/progress':unitPath(item),title=review?'待复习题单':item.title;
 if(index===qs.length)return crumb([title,back],['本组小结'])+head('PRACTICE SUMMARY','本组练习小结',`本组共 ${qs.length} 道任务，按最近状态统计。跳过的题目不会算作通过。`)+
 `<div class="pane"><h2>${countDone(qs)} / ${qs.length} 道已通过</h2><p>答错或看过解析：${qs.filter(q=>['wrong','seen'].includes(record(q.id).status)).length} 题；尚未作答：${qs.filter(q=>!record(q.id).status).length} 题。</p><div class="actions">${link('#/progress','查看记录','primary')}${link(back,'返回目录')}</div></div>`;
 const q=qs[index];
 if(q.slug)return challengeExercise(q,index);
 const owner=byId.get(q.id.split('.')[0]),exam=owner.grade==='exam',drawing=paperTask(q),options=opts(q),old=record(q.id);
 const hasSteps=exam&&/结构|长答/.test(q.code);
 const answer=options?`<fieldset style="border:0;padding:0;margin:0"><legend class="fieldlabel">选择一个答案</legend>${options.map((option,pos)=>`<label class="option"><input type="radio" name="answer" value="${html(option)}" required ${old.draft===option?'checked':''}><b>${'ABCD'[pos]}</b> ${html(option)}</label>`).join('')}</fieldset>`:
 `<label class="fieldlabel" for="entry">你的答案</label><input id="entry" class="entry" name="answer" autocomplete="off" spellcheck="false" required value="${html(old.draft||'')}" aria-describedby="format"><div class="helper" id="format">${q.key.includes(';')?'请按题意用分号分隔各项，例如 3；5。':'按题目要求填数值或名称，不重复写题目给定的单位。'} 分数如 3/4，带分数如 1 2/3。</div>`;
 return `<div class="quizwrap">${crumb([title,back],['练习'])}<div class="quizhead"><strong>${html(title)}</strong><span class="meta">TASK　${index+1} / ${qs.length}</span></div><div class="meter"><span style="width:${(index+1)/qs.length*100}%"></span></div>
 <article class="answerbox"><div class="chips" style="margin-top:0">${tag(drawing?'动手自核':options?'选择题':hasSteps?'步骤自核＋核对答案':'独立作答')}${tag(q.code)}</div><h2>${html(q.text)}</h2>${dig(q)}
 <form id="form">${drawing?'<p>请先在纸上完成。完成后打开核对标准，再决定是否通过。</p>':answer}
 ${!drawing?`<details class="note" ${hasSteps||old.notes?'open':''}><summary>${hasSteps?'写出你的解题步骤':'草稿 / 解题步骤（可选）'}</summary><label class="helper" for="notes">草稿只供自己核对，网页不自动评方法分。</label><textarea id="notes">${html(old.notes||'')}</textarea></details>`:''}
 <div class="actions">${drawing?'<button type="button" id="show" class="btn primary">查看核对标准</button>':`<button class="btn primary" type="submit">核对答案 ${icon('check')}</button><button class="quiet" id="show" type="button">直接看解析</button>`}</div></form>
 <div id="result" aria-live="polite"></div></article><div class="quizfoot">${index>0?link(quizPath(id,index-1),'上一题'):link(back,'返回目录')} ${link(quizPath(id,index+1),index===qs.length-1?'本组小结':'下一题','','arrow')}</div><p class="notice">${sourceLine(owner)} · ${html(q.goal)}</p></div>`;
}
function bindPractice(id,index){
 const qs=id==='review'?reviewIds.map(key=>questionsById.get(key)):byId.get(id)?.questions,q=qs?.[index],form=document.querySelector('#form');
 if(q?.slug)return bindChallenge(q);
 if(!q||!form)return;
 const result=document.querySelector('#result'),old=record(q.id);
 const feedback=(status,showAnswer=true)=>{
   const titles={right:'答对了',wrong:'还差一步',self:'已标记：自核通过',seen:paperTask(q)?'动手核对标准':'解析 · 建议再独立做一次'};
   result.innerHTML=`<div class="feedback ${['wrong','seen'].includes(status)?'bad':''}"><b>${titles[status]}</b>${showAnswer?`${paperTask(q)?'':`<p>参考答案：<strong>${html(q.key.replaceAll(';','；'))}</strong></p>`}<p>${html(q.why)}</p>`:'<p>检查单位、位值和运算顺序，再试一次；也可以点「直接看解析」。</p>'}
   ${paperTask(q)&&status==='seen'?'<div class="actions"><button type="button" id="self" class="btn">已按标准核对，通过</button><button type="button" id="again" class="btn">仍需练习</button></div>':''}</div>`;
   if(language==='en')switchText(result);
   document.querySelector('#self')?.addEventListener('click',()=>{save(q.id,{status:'self'});feedback('self');});
   document.querySelector('#again')?.addEventListener('click',()=>{save(q.id,{status:'wrong'});feedback('wrong');});
 };
 form.addEventListener('input',event=>{
   if(event.target.id==='notes')save(q.id,{notes:event.target.value});
   else if(event.target.name==='answer')save(q.id,{draft:event.target.value});
 });
 form.addEventListener('submit',event=>{event.preventDefault();const input=new FormData(form).get('answer')||'';
   const status=isCorrect(input,q)?'right':'wrong';save(q.id,{draft:input,status});feedback(status,status==='right');
 });
 document.querySelector('#show').onclick=()=>{save(q.id,{status:'seen'});feedback('seen');};
 if(old.status&&id!=='review')feedback(old.status,old.status!=='wrong');
}
function notFound(){return head('FIELD GUIDE','没有找到这一页','请从学习地图重新选择年级或课程。')+link('#/math','返回学习地图','primary');}
function router(){
 const [route,key,step]=location.hash.replace(/^#\/?/,'').split('/');
 const main=document.querySelector('main');
 const zone=['hcl','english','science'].includes(route)?route:!route||route==='main'?'portal':'math';
 if(document.getElementById('hcl-stop')?.hidden===false)window.speechSynthesis?.cancel();
 if(document.getElementById('studio-stop')?.hidden===false)window.speechSynthesis?.cancel();
 subjectShell(zone);
 let view='',nav='home',title='学习地图',chinesePage,studioPage;
 if(zone==='portal'){view=subjectHome();title='新加坡小学学习题库';nav='shelf';}
 else if(zone==='hcl'){chinesePage=hclRoute(key,step);view=chinesePage.view;title=chinesePage.title;nav=chinesePage.characters?'hcl-characters':key==='exam'||chinesePage.unit?.year===0?'hcl-exam':key==='record'?'hcl-record':key==='sources'?'':'hcl';}
 else if(zone==='english'||zone==='science'){studioPage=studioRoute(zone,key,step);({view,title,nav}=studioPage);}
 else if(route==='math')view=home();
 else if(route==='grade'&&Object.hasOwn(grades,key)){view=gradePage(key);title=gradeName(key);}
 else if(route==='coverage'&&Object.hasOwn(grades,key)){view=coverage(key);title='大纲逐项对照';}
 else if(route==='lesson'&&byId.has(key)){const item=byId.get(key);view=lesson(item);title=item.title;if(item.grade==='exam')nav='exam';}
 else if(route==='practice'&&(key==='review'||byId.has(key))){view=practice(key,Number(step||1)-1);title='练习';nav=key==='review'?'progress':byId.get(key)?.grade==='exam'?'exam':'home';}
 else if(route==='exam'&&readMockKey(key)){const {foundation,form}=readMockKey(key);view=examPage(foundation,form);title='PSLE 备考指南';nav='exam';}
 else if(route==='challenge'&&(!key||challengesBySlug.has(key))){const problem=challengesBySlug.get(key);view=problem?challengeExercise(problem):challengeList();title=problem?problem.title[0]:'小六压轴挑战';nav='challenge';}
 else if(route==='sources'){view=sources();title='资料依据';nav='';}
 else if(route==='progress'){view=progress();title='练习记录';nav='progress';}
 else view=notFound();
 main.innerHTML=view;pageTitle=title;languageChrome();
 switchText(document.body,activeStudioLanguage());
 document.querySelectorAll('[data-nav]').forEach(anchor=>{if(anchor.dataset.nav===nav)anchor.setAttribute('aria-current','page');else anchor.removeAttribute('aria-current');});
 if(route==='practice')bindPractice(key,Number(step||1)-1);
 if(route==='challenge'&&challengesBySlug.has(key))bindChallenge(challengesBySlug.get(key));
 if(chinesePage){bindHclAudio(chinesePage.unit);if(chinesePage.task)bindHclTask(chinesePage.task);if(chinesePage.characters)bindHclCharacters();}
 if(studioPage)bindStudio(studioPage);
 bindMockBook();
 document.querySelector('#review')?.addEventListener('click',()=>{reviewIds=allQuestions.filter(q=>['wrong','seen'].includes(record(q.id).status)).map(q=>q.id);try{sessionStorage.setItem('atlas-review',JSON.stringify(reviewIds));}catch{}location.hash=quizPath('review');});
 window.scrollTo(0,0);main.focus({preventScroll:true});
}
try{const cached=JSON.parse(sessionStorage.getItem('atlas-review')||'[]');if(Array.isArray(cached))reviewIds=cached.filter(key=>questionsById.has(key));}catch{}
document.getElementById('logo').innerHTML=wordmark();
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();document.querySelector('main').focus();});
window.addEventListener('hashchange',router);router();
