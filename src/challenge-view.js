phrases(`
压轴挑战|Challenge lab
小六压轴挑战|Primary 6 challenge lab
从公开真题出发，练习标准数学卷二的多步推理。这里的“压轴”指思考难度，不代表正式试卷的最后一题。|Start with a published PSLE question and practise multi-step reasoning for Standard Mathematics Paper 2. “Challenge” describes the style, not a question’s position in an official paper.
真题读解|Past-paper study
原创挑战|Original challenge
原创挑战题单|Original challenge collection
题目目录|Challenge contents
进入压轴挑战|Explore the challenges
题干、提示和每一步解法都有中英文对照。|Read the question, hint and each solution step in Chinese and English.
2022 年 PSLE 数学卷二第 14 题|2022 PSLE Mathematics · Paper 2 · Question 14
教育部公开题图|Original diagram published by MOE
教育部讲话第 45 段|MOE speech, paragraph 45
按原题条件重述，双语措辞和解析由本站编写。原题两问分别为 2 分及 3 分。|Retold using the original conditions. The bilingual wording and solutions are ours. The original parts carried 2 and 3 marks respectively.
以下均为本站原创模拟题，不是历年原卷题，也不提供官方评分。|The following problems are original practice, not past-paper questions or an official marking scheme.
标准数学卷二考试说明|Standard Mathematics Paper 2 specification
已答对|Solved
未作答|Not attempted
中英文题干|Bilingual question
只看一个提示|Show one hint
分问作答|Answer each part
只填答案，不要重复填写单位。先写自己的方法，再与解析对照。|Enter answers without units. Write your own method first, then compare it with the solution.
核对此题|Check this problem
逐步解析与答案|Worked solution and answers
查看双语解析|Reveal bilingual solution
双语验算|Check the result
参考答案|Answers
回到挑战题单|Back to challenge list
上一道挑战|Previous challenge
下一道挑战|Next challenge
对了|Correct
再试一次|Try again
挑战题也会记入本机的练习记录。|Challenge attempts are saved in your practice record on this device.
结论正确不等于步骤得满分；请对照每一步的理由。|A correct final answer does not guarantee full method marks. Compare the reasoning step by step.
本题已看过解析，可以再独立尝试。|You have viewed the solution. Try the problem independently again.
本题上次未全部答对，可以再试一次。|Your last attempt was not fully correct. Try again.
两块空白区域和中间涂色的重叠区域|Two unshaded gaps around the shaded overlap
长方形的对角线 AC 与线段 BE 相交，阴影 BCX 的面积是 36 平方厘米|Diagonal AC meets BE in the rectangle. Shaded triangle BCX has area 36 square centimetres.
示意图不按比例绘制|Diagram not to scale
张|cards
人|readers
页|pages
颗|counters
本|books
个|buns
最简分数|simplest fraction
`);
const challengeUnits={cards:'张',readers:'人',pages:'页',counters:'颗',books:'本',buns:'个',min:'min','':'最简分数'};
const challengePath=problem=>'#/challenge/'+problem.slug;
const challengeOrigin=problem=>problem.past?'真题读解':'原创挑战';
const challengeStatus=problem=>({right:'已答对',wrong:'待复习',seen:'待复习'}[record(problem.id).status]||'未作答');
function parallelPassage(pair){
 return `<div class="parallel-passage" data-bilingual><div lang="zh-Hans"><small>中文</small><p>${html(pair[0])}</p></div><div lang="en"><small>English</small><p>${html(pair[1])}</p></div></div>`;
}
function challengeFigure(type){
 if(!type)return '';
 const triangle=type==='triangle';
 const description=triangle?'长方形的对角线 AC 与线段 BE 相交，阴影 BCX 的面积是 36 平方厘米':'两块空白区域和中间涂色的重叠区域';
 const drawing=triangle?`<path d="M35 24h210v126H35z" fill="#f8f8ed"/><path d="M245 24v126l-84-50.4z" fill="#bbd7b9"/><path d="M35 24l210 126M245 24 105 150" fill="none"/><g class="figure-letters"><text x="18" y="22">A</text><text x="251" y="22">B</text><text x="251" y="162">C</text><text x="18" y="162">D</text><text x="100" y="169">E</text><text x="144" y="100">X</text><text x="177" y="103">36 cm²</text></g>`:
 `<path d="M78 24h124v124H78z" fill="#faf5df"/><path d="M202 24a124 124 0 0 1 -124 124 124 124 0 0 1 124-124z" fill="#b7d4b9"/><g class="figure-letters"><text x="60" y="24">A</text><text x="209" y="24">B</text><text x="209" y="160">C</text><text x="60" y="160">D</text></g>`;
 return `<figure class="challenge-figure"><svg viewBox="0 0 280 180" role="img" aria-label="${description}"><g stroke="#456a55" stroke-width="1.7" stroke-linejoin="round">${drawing}</g></svg><figcaption>示意图不按比例绘制</figcaption></figure>`;
}
function challengeList(){
 const rows=(items)=>items.map(problem=>`<a class="challenge-row" href="${challengePath(problem)}"><span class="serial">${String(challenges.indexOf(problem)+1).padStart(2,'0')}</span><span><strong>${html(problem.title[0])}</strong><span class="helper">${html(problem.topic[0])}</span></span><span class="challenge-state">${challengeStatus(problem)}</span>${icon('right')}</a>`).join('');
 return crumb(['压轴挑战'])+head('PROBLEM LAB　/　P6 STANDARD','小六压轴挑战','从公开真题出发，练习标准数学卷二的多步推理。这里的“压轴”指思考难度，不代表正式试卷的最后一题。')+
 `<section class="pane"><div class="over">01　/　PAST PAPER</div><h2>真题读解</h2><p class="notice">2022 年 PSLE 数学卷二第 14 题</p>${rows(challenges.filter(problem=>problem.past))}<p class="notice">${outer(waterReference,'教育部公开题图')} · ${outer(speech,'教育部讲话第 45 段')}</p></section>
 <section class="pane"><div class="over">02　/　ORIGINAL PROBLEMS</div><h2>原创挑战题单</h2><p>以下均为本站原创模拟题，不是历年原卷题，也不提供官方评分。</p><p class="notice">题干、提示和每一步解法都有中英文对照。</p>${rows(challenges.filter(problem=>!problem.past))}</section>
 <div class="strip"><p>挑战题也会记入本机的练习记录。</p>${outer(spec('0008'),'标准数学卷二考试说明')}</div>`;
}
function challengeExercise(problem,reviewIndex=null){
 const index=challenges.indexOf(problem),old=record(problem.id),review=reviewIndex!==null;
 const formRows=problem.parts.map(([zh,en,unit],pos)=>`<div class="part-prompt" id="part-text-${pos}"><strong>(${String.fromCharCode(97+pos)})</strong>${parallelPassage([zh,en])}</div><div class="part-input"><input class="entry" name="part-${pos}" aria-labelledby="part-text-${pos} part-unit-${pos}" autocomplete="off" spellcheck="false" maxlength="80" required value="${html(old.parts?.[pos]||'')}"><span id="part-unit-${pos}">${html(challengeUnits[unit]??unit)}</span></div>`).join('');
 const solution=problem.steps.map((step,pos)=>`<li><span class="over">STEP ${String(pos+1).padStart(2,'0')}</span>${parallelPassage(step)}</li>`).join('');
 const leaves=problem.parts.map((part,pos)=>{const label=part[2];return `<span>(${String.fromCharCode(97+pos)}) <b>${html(part[3])}</b>${label?` <span>${html(challengeUnits[label]??label)}</span>`:''}</span>`;}).join('　');
 const back=review?(reviewIndex===0?link('#/progress','练习记录'):link(quizPath('review',reviewIndex-1),'上一题')):(index>0?link(challengePath(challenges[index-1]),'上一道挑战'):link('#/challenge','回到挑战题单'));
 const next=review?link(quizPath('review',reviewIndex+1),reviewIndex===reviewIds.length-1?'本组小结':'下一题','','arrow'):index+1<challenges.length?link(challengePath(challenges[index+1]),'下一道挑战','','arrow'):link('#/challenge','回到挑战题单','','arrow');
 return crumb(['压轴挑战','#/challenge'],[problem.title[0]])+
 `<div class="challenge-sheet"><div class="page-hero"><div class="over">PROBLEM LAB　/　${String(index+1).padStart(2,'0')}</div><h1>${html(problem.title[0])}</h1><div class="chips">${tag(challengeOrigin(problem))}${tag(problem.topic[0])}${tag(challengeStatus(problem))}</div></div>
 ${problem.past?`<aside class="example"><strong>2022 年 PSLE 数学卷二第 14 题</strong><p>按原题条件重述，双语措辞和解析由本站编写。原题两问分别为 2 分及 3 分。</p>${outer(waterReference,'教育部公开题图')} · ${outer(speech,'教育部讲话第 45 段')}</aside>`:''}
 <section class="pane"><h2>中英文题干</h2>${parallelPassage(problem.stem)}${challengeFigure(problem.figure)}
 <form id="challenge-form"><h3>分问作答</h3><p class="helper">只填答案，不要重复填写单位。先写自己的方法，再与解析对照。</p>${formRows}
 <details class="note"><summary>只看一个提示</summary>${parallelPassage(problem.hint)}</details>
 <details class="note" ${old.notes?'open':''}><summary>草稿 / 解题步骤（可选）</summary><label class="helper" for="lab-notes">草稿只供自己核对，网页不自动评方法分。</label><textarea id="lab-notes">${html(old.notes||'')}</textarea></details>
 <div class="actions"><button type="submit" class="btn primary">核对此题</button><button id="lab-reveal" type="button" class="btn" aria-controls="lab-solution" aria-expanded="false">查看双语解析</button></div></form>
 <div id="lab-result" aria-live="polite"></div></section>
 <section id="lab-solution" class="pane" hidden><div class="over">WORKED SOLUTION</div><h2>逐步解析与答案</h2><div class="example"><strong>参考答案</strong>　${leaves}</div><ol class="challenge-steps">${solution}</ol><h3>双语验算</h3>${parallelPassage(problem.check)}<p class="notice">结论正确不等于步骤得满分；请对照每一步的理由。</p></section>
 <div class="quizfoot">${back}${next}</div></div>`;
}
function bindChallenge(problem){
 const form=document.getElementById('challenge-form'),result=document.getElementById('lab-result'),panel=document.getElementById('lab-solution'),reveal=document.getElementById('lab-reveal');
 if(!form)return;
 const fields=[...form.querySelectorAll('input')],values=()=>fields.map(field=>field.value);
 function updateBadge(){
  const badges=document.querySelectorAll('.challenge-sheet .page-hero .tag');
  const badge=badges[badges.length-1];
  badge.replaceChildren(document.createTextNode(challengeStatus(problem)));
  if(language==='en')switchText(badge);
 }
 function applyFeedback(message,correct,detail=''){
  result.innerHTML=`<div class="feedback ${correct?'':'bad'}"><b>${message}</b>${detail}</div>`;
  if(language==='en')switchText(result);
  updateBadge();
 }
 function openSolution(){
  panel.hidden=false;reveal.setAttribute('aria-expanded','true');
 }
 form.addEventListener('input',event=>{
  if(event.target.id==='lab-notes'){save(problem.id,{notes:event.target.value});return;}
  save(problem.id,{parts:values()});result.replaceChildren();
 });
 form.onsubmit=event=>{
  event.preventDefault();
  const answers=values(),checks=problem.parts.map((part,pos)=>isCorrect(answers[pos],{key:part[3],text:'',extra:problem.exact?.includes(pos)?'exact':''}));
  const correct=checks.every(Boolean);
  save(problem.id,{parts:answers,status:correct?'right':'wrong'});
  const detail=checks.map((pass,pos)=>`<span>(${String.fromCharCode(97+pos)}) <span>${pass?'对了':'再试一次'}</span></span>`).join('　');
  applyFeedback(correct?'答对了':'还差一步',correct,detail);
  if(correct)openSolution();
 };
 reveal.onclick=()=>{
  if(panel.hidden){
   if(record(problem.id).status!=='right')save(problem.id,{status:'seen'});
   updateBadge();openSolution();panel.scrollIntoView({block:'start'});
  }else{panel.hidden=true;reveal.setAttribute('aria-expanded','false');}
 };
 const old=record(problem.id);
 if(old.status==='seen')applyFeedback('本题已看过解析，可以再独立尝试。',false);
 if(old.status==='wrong')applyFeedback('本题上次未全部答对，可以再试一次。',false);
}
