const languageKey='sg-math-atlas-language';
let language='zh-Hans';
try{if(localStorage.getItem(languageKey)==='en')language='en';}catch{}
const originalText=new WeakMap(),originalLabels=new WeakMap();
let pageTitle='学习地图';
const dynamicMessages=[
 [/^(\d+) 个单元$/,count=>`${count} ${count==='1'?'unit':'units'}`],
 [/^(\d+) 道任务$/,count=>`${count} ${count==='1'?'task':'tasks'}`],
 [/^已通过 (\d+)(?: 道)?$/,count=>`${count} passed`],
 [/^MOE 第 ([\d–]+) 页$/,pages=>`MOE pp. ${pages}`],
 [/^MOE 大纲第 (\d+) 页$/,page=>`MOE syllabus p. ${page}`],
 [/^本路线有 (\d+) 个编号条目。编号随主题重新起算；同一题可以练多个目标，同一目标也可以有多道题。$/,count=>`This track has ${count} numbered outcomes. Numbers restart within topics. A task can cover several outcomes, and an outcome can have several tasks.`],
 [/^第 31–50 页共 (\d+) 个编号条目（同一编号下的项目符号不另计）。点击路线查看每个条目对应的练习。三大领域按该年新列内容展示，并非每年都有新增统计。$/,count=>`Pages 31–50 contain ${count} numbered outcomes, not counting sub-points separately. Choose a track to find linked tasks. Content strands show new material listed for the year; not every year adds statistics.`],
 [/^重练这 (\d+) 题$/,count=>`Review ${count} ${count==='1'?'question':'questions'}`],
 [/^本组共 (\d+) 道任务，按最近状态统计。跳过的题目不会算作通过。$/,count=>`This set contains ${count} ${count==='1'?'task':'tasks'}. Results show the latest status. Skipped tasks do not count as passed.`],
 [/^(\d+) \/ (\d+) 道已通过$/,(passed,total)=>`${passed} / ${total} passed`],
 [/^答错或看过解析：(\d+) 题；尚未作答：(\d+) 题。$/,(review,newCount)=>`Incorrect or solution viewed: ${review}. Not yet attempted: ${newCount}.`],
 [/^(\d+)×2 分$/,count=>`${count} × 2 marks`],
 [/^(\d+) 分钟，(\d+) 分，不可使用计算器。$/,(minutes,marks)=>`${minutes} minutes, ${marks} marks. No calculator. `],
 [/^(\d+) 分钟，(\d+) 分，可用准许的计算器。$/,(minutes,marks)=>`${minutes} minutes, ${marks} marks. An approved calculator is allowed.`],
 [/^时钟：短针刚过 (\d+)，长针从 12 起走了 (\d+) 小格$/,(hour,minutes)=>`Clock: the short hand is past ${hour}; the long hand is ${minutes} small divisions clockwise from 12.`]
];
function englishMessage(source){
 const text=source.trim();
 if(englishText.has(text))return englishText.get(text);
 for(const [pattern,format] of dynamicMessages){
  const match=text.match(pattern);
  if(match)return format(...match.slice(1));
 }
 if(text.endsWith(' ↗'))return englishMessage(text.slice(0,-2))+' ↗';
 if(text.endsWith(' ／'))return englishMessage(text.slice(0,-2))+' /';
 const separator=text.match(/\s+·\s+/);
 if(separator)return englishMessage(text.slice(0,separator.index))+' · '+englishMessage(text.slice(separator.index+separator[0].length));
 if(text.includes('；'))return text.split('；').map(englishMessage).join('; ');
 return text.replaceAll('＋','+').replaceAll('－','−').replaceAll('、',', ').replaceAll('？','?').replaceAll('。','.');
}
function switchText(root,locale=language){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
  acceptNode:node=>node.parentElement?.closest('script,style,textarea,noscript,[data-language-picker],[data-bilingual]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT
 });
 while(walker.nextNode()){
  const node=walker.currentNode;
  if(locale==='en'){
   const source=originalText.get(node)??node.data;
   if(!source.trim())continue;
   const translated=source.replace(/^(\s*)(.*?)(\s*)$/s,(_,before,text,after)=>before+englishMessage(text)+after);
   if(translated!==source){originalText.set(node,source);node.data=translated;}
  }else if(originalText.has(node)){node.data=originalText.get(node);originalText.delete(node);}
 }
 for(const node of root.querySelectorAll('[aria-label]')){
  if(node.closest('[data-language-picker],[data-bilingual]'))continue;
  if(locale==='en'){
   const source=originalLabels.get(node)??node.getAttribute('aria-label');
   originalLabels.set(node,source);node.setAttribute('aria-label',englishMessage(source));
  }else if(originalLabels.has(node)){node.setAttribute('aria-label',originalLabels.get(node));originalLabels.delete(node);}
 }
}
function languageChrome(){
 const active=activeStudioLanguage();
 document.documentElement.lang=active;
 const titleParts=pageTitle.split('¦');
 document.title=active==='en'?englishMessage(titleParts[0])+' · Singapore Study Atlas':(titleParts[1]??pageTitle)+' · 狮城学册';
 document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
 document.querySelector('[data-language-picker]').setAttribute('aria-label',active==='en'?'Choose language':'选择语言');
 document.querySelector('meta[name=description]').content=active==='en'?'Singapore primary study library: Higher Chinese, Mathematics, English Language, Science and PSLE preparation.':'新加坡小学学习题库：高级华文、数学、英语和科学，按年级学习与小六备考。';
}
function activeStudioLanguage(){const zone=document.body.dataset.subject;return zone==='english'?'en':zone==='hcl'?'zh-Hans':language;}
function setLanguage(next){
 if(['hcl','english'].includes(document.body.dataset.subject)||(next!=='en'&&next!=='zh-Hans'))return;
 language=next;
 try{localStorage.setItem(languageKey,next);}catch{}
 switchText(document.body);languageChrome();
}
