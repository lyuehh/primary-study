import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const read=name=>readFileSync(new URL('./src/'+name,import.meta.url),'utf8');
const hclBooks=JSON.parse(read('hcl-characters.json'));
for(const [edition,inventory] of Object.entries({
 2015:[[19,306,187],[19,324,243],[17,282,270],[16,307,260],[17,346,286],[12,250,179]],
 2024:[[19,364,202],[19,382,183],[17,285,269]]
})){
 const pages=hclBooks[edition];
 if(pages.length!==inventory.length*2)throw Error('Incomplete character list: '+edition);
 const reading=new Set(),writing=new Set();
 inventory.forEach(([lessons,readCount,writeCount],index)=>{
  const rows=pages.slice(index*2,index*2+2).flat(),expected='一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九'.split(' ');
  if(rows.length!==lessons||rows.some(([label,read,write],position)=>label!==`第${expected[position]}课`||![read,write].every(text=>typeof text==='string'&&/^[\u3400-\u9fff]+$/u.test(text))))throw Error(`Invalid character lesson: ${edition} P${index+1}`);
  for(const [column,required,seen] of [[1,readCount,reading],[2,writeCount,writing]]){
   const characters=rows.map(row=>row[column]).join('');
   if(characters.length!==required||new Set(characters).size!==required)throw Error(`Wrong character inventory: ${edition} P${index+1}, column ${column}`);
   for(const char of characters)seen.add(char);
  }
 });
 const [uniqueRead,uniqueWrite]=edition==='2015'?[1815,1425]:[1031,627];
 if(reading.size!==uniqueRead||writing.size!==uniqueWrite)throw Error('Wrong distinct character count: '+edition);
 if([...writing].some(char=>!reading.has(char)))throw Error('Writing outside recognition inventory: '+edition);
}
if(hclBooks['2024'][2][0][2]!=='外亲兄合很出对年专听')throw Error('Wrong Primary Chinese P2 writing list');
const content=['course.js','middle.js','upper.js','foundation.js','coverage.js','exam.js','art.js','locale.js','en-lower.js','en-middle.js','en-upper.js','en-foundation.js','en-exam.js','en-ui.js','maths-expansion.js','maths-topups.js','maths-diagnostics.js','challenges.js','challenge-view.js','subjects.js','hcl-course.js','hcl-upper.js','hcl-mock.js','hcl-more.js','studio-bank.js','english-course.js','english-papers.js','english-foundation-paper.js','english-listening.js','science-course.js','science-upper.js','science-papers.js','studio-topups.js','science-topups.js','english-forms.js','english-form-c.js','science-more.js','science-form-c.js','mock-catalog.js'].map(read).join('\n');
const stats=vm.runInNewContext(content+`
const seenIds=new Set();
const studioIds=new Set();
for(const unit of studioUnits){
 if(studioIds.has(unit.id)||!unit.tasks.length)throw Error('Invalid study unit: '+unit.id);
 studioIds.add(unit.id);
 const strings=[unit.title,unit.skill,unit.guide,unit.material];
 for(const task of unit.tasks){
  if(studioIds.has(task.id))throw Error('Duplicate study task: '+task.id);
  studioIds.add(task.id);strings.push(task.prompt,task.why);
  if(task.kind==='choice'){if(!task.options[task.index]||new Set(task.options).size!==task.options.length)throw Error('Invalid choices: '+task.id);strings.push(...task.options);}
  else if(task.kind==='short')strings.push(...task.answers);
  else strings.push(task.model);
 }
 if(strings.some(value=>!value||unit.subject==='science'&&(value.split('¦').length!==2||value.split('¦').some(part=>!part.trim()))||unit.subject==='english'&&/[\\u3400-\\u9fff¦]/.test(value)))throw Error('Missing or unexpected language: '+unit.id);
}
for(const form of mockForms)for(const [subject,level,paper,count,marks] of [['english','exam',1,2,50],['english','exam',2,75,90],['english','exam',3,20,20],['english','exam',4,2,40],['english','foundation-exam',1,2,25],['english','foundation-exam',2,37,40],['english','foundation-exam',3,15,15],['english','foundation-exam',4,2,20],['science','exam',null,40,100],['science','foundation-exam',null,30,70]]){
 const set=studioUnits.filter(u=>u.subject===subject&&u.level===level&&(u.form||'a')===form&&(!paper||u.paper===paper));
 const total=set.reduce((n,u)=>n+u.tasks.reduce((s,t,i)=>s+(u.itemMarks?.[i]??u.marks),0),0);
 if(set.flatMap(u=>u.tasks).length!==count||total!==marks)throw Error('Wrong exam size or marks: '+subject+' '+level+' '+form+' '+total);
 if(subject==='science'){
  const wanted=level==='exam'?[30,4,60,40]:[20,3,40,30],mc=set[0],rest=set[1];
  if(set.length!==2||mc.tasks.length!==wanted[0]||mc.tasks.some(t=>t.kind!=='choice'||t.options.length!==wanted[1])||mc.tasks.length*mc.marks!==wanted[2]||rest.tasks.reduce((n,t,i)=>n+(rest.itemMarks?.[i]??rest.marks),0)!==wanted[3])throw Error('Science booklet mismatch: '+form+' '+level);
 }
}
const hclIds=new Set();
for(const group of hclUnits){
 if(hclIds.has(group.id)||!group.title||!group.passage||!group.lesson||!group.tasks.length)throw Error('Missing Chinese unit: '+group.id);
 hclIds.add(group.id);
 for(const task of group.tasks){
  if(hclIds.has(task.id)||!['选','填','说','做','答','作文'].includes(task.type)||!task.prompt||!task.key||!task.why)throw Error('Invalid Chinese task: '+task.id);
  hclIds.add(task.id);
  const choices=task.options?.length?task.options:group.bank;
  if(task.type==='选'&&(!choices?.includes(task.key)||new Set(choices).size!==choices.length))throw Error('Chinese options: '+task.id);
 }
}
for(let year=1;year<=6;year++)if(hclUnits.filter(group=>group.year===year).length<5)throw Error('Missing Chinese year: '+year);
for(const form of mockForms){
 const hcl=hclUnits.filter(group=>!group.year&&(group.form||'a')===form);
 const counts=[2,5,5,6,7],marks=[80,10,10,16,24];
 if(hcl.length!==5||!hcl[0].writingChoice||hcl.some((g,i)=>g.tasks.length!==counts[i]||g.tasks.reduce((s,t)=>s+t.marks,0)!==marks[i]))throw Error('Chinese mock blueprint: '+form);
 for(const foundation of [false,true]){
  const parts=units.filter(u=>u.form===form&&u.track===(foundation?'foundation':'standard')).sort((a,b)=>a.section-b.section);
  const expect=foundation?[[20,30],[8,16],[10,20],[4,14]]:[[18,26],[12,24],[5,10],[10,40]];
  if(parts.length!==4||parts.some((u,i)=>u.questions.length!==expect[i][0]||u.questions.reduce((s,q)=>s+q.marks,0)!==expect[i][1]))throw Error('Math mock blueprint: '+form);
  for(const q of parts[0].questions){const choices=q.extra.split('~');if(choices.length!==4||new Set(choices.map(Number)).size!==4||choices.some(v=>!Number.isFinite(Number(v))))throw Error('Bad math choices: '+q.id);}
 }
}
for(const problem of challenges){
 if(!/^[a-z0-9-]+$/.test(problem.slug)||seenIds.has(problem.id)||!problem.parts.length||!problem.steps.length)throw Error('Invalid challenge: '+problem.id);
 const pairs=[problem.title,problem.topic,problem.stem,problem.hint,problem.check,...problem.steps,...problem.parts.map(part=>part.slice(0,2))];
 if(pairs.some(pair=>pair.length!==2||pair.some(value=>typeof value!=='string'||!value.trim())))throw Error('Missing bilingual content: '+problem.id);
 if(problem.parts.some(part=>part.length!==4||!part[3]))throw Error('Missing part answer: '+problem.id);
 seenIds.add(problem.id);
}
if(translatedUnits.size!==units.length)throw Error('Missing English units');
for(const [key,scopes] of Object.entries(scopeIndex)){
 const group=units.filter(item=>item.grade===key);
 if(scopes.length!==group.length)throw Error('Missing unit: '+key);
 scopes.forEach((scope,index)=>{
  const expected=expandCodes(scope).sort().join();
  const actual=[...new Set(group[index].questions.flatMap(q=>expandCodes(q.code)))].sort().join();
  if(expected!==actual)throw Error('Outcome mismatch: '+group[index].id+' '+expected+' / '+actual);
 });
}
for(const item of units){
 if(!item.questions.length||(!grades[item.grade]&&item.grade!=='exam'))throw Error(item.id);
 for(const question of item.questions){
  if(seenIds.has(question.id)||[question.code,question.goal,question.text,question.key,question.why].some(val=>!val))throw Error(question.id);
  seenIds.add(question.id);
  if(question.extra.includes('~')&&!question.extra.split('~').includes(question.key))throw Error('Choice '+question.id);
  if(question.extra.includes('@')&&!diagramMap[question.extra.split('@')[1]])throw Error('Diagram '+question.id);
 }
}
Object.keys({...grades,exam:1}).map(key=>[key,units.filter(u=>u.grade===key).length,units.filter(u=>u.grade===key).flatMap(u=>u.questions).length])`);
const output=read('shell.html').replace('/* STYLES */',()=>read('style.css')+'\n'+read('subjects.css')+'\n'+read('hcl-characters.css')).replace('/* CODE */',()=>content+'\nconst hclBooks='+JSON.stringify(hclBooks)+';\n'+read('language.js')+'\n'+read('hcl-view.js')+'\n'+read('hcl-characters.js')+'\n'+read('studio-graphics.js')+'\n'+read('studio-guide.js')+'\n'+read('studio-view.js')+'\n'+read('app.js'));
writeFileSync(new URL('index.html',import.meta.url),output);
console.table(stats.map(([track,units,tasks])=>({track,units,tasks})));
