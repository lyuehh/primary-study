import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const read=name=>readFileSync(new URL('./src/'+name,import.meta.url),'utf8');
const content=['course.js','middle.js','upper.js','foundation.js','coverage.js','exam.js','art.js','locale.js','en-lower.js','en-middle.js','en-upper.js','en-foundation.js','en-exam.js','en-ui.js','challenges.js','challenge-view.js','subjects.js','hcl-course.js','hcl-upper.js','hcl-mock.js','studio-bank.js','english-course.js','english-papers.js','english-foundation-paper.js','english-listening.js','science-course.js','science-upper.js','science-papers.js'].map(read).join('\n');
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
for(const [subject,level,paper,count,marks] of [['english','exam',1,2,50],['english','exam',2,75,90],['english','exam',3,20,20],['english','exam',4,2,40],['english','foundation-exam',1,2,25],['english','foundation-exam',2,37,40],['english','foundation-exam',3,15,15],['english','foundation-exam',4,2,20],['science','exam',null,40,100],['science','foundation-exam',null,30,70]]){
 const set=studioUnits.filter(u=>u.subject===subject&&u.level===level&&(!paper||u.paper===paper));
 const total=set.reduce((n,u)=>n+u.tasks.reduce((s,t,i)=>s+(u.itemMarks?.[i]??u.marks),0),0);
 if(set.flatMap(u=>u.tasks).length!==count||total!==marks)throw Error('Wrong exam size or marks: '+subject+' '+level+' '+total);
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
for(let year=1;year<=6;year++)if(hclUnits.filter(group=>group.year===year).length!==4)throw Error('Missing Chinese year: '+year);
for(const [id,count,marks] of [['exam-write',2,80],['exam-cloze',5,10],['exam-edit',5,10],['exam-read-one',6,16],['exam-read-two',7,24]]){
 const tasks=hclUnits.find(group=>group.id===id)?.tasks;
 if(tasks?.length!==count||tasks.reduce((sum,task)=>sum+task.marks,0)!==marks)throw Error('Chinese mock blueprint: '+id);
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
const output=read('shell.html').replace('/* STYLES */',()=>read('style.css')+'\n'+read('subjects.css')).replace('/* CODE */',()=>content+'\n'+read('language.js')+'\n'+read('hcl-view.js')+'\n'+read('studio-graphics.js')+'\n'+read('studio-guide.js')+'\n'+read('studio-view.js')+'\n'+read('app.js'));
writeFileSync(new URL('index.html',import.meta.url),output);
console.table(stats.map(([track,units,tasks])=>({track,units,tasks})));
