import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const read=name=>readFileSync(new URL('./src/'+name,import.meta.url),'utf8');
const content=['course.js','middle.js','upper.js','foundation.js','coverage.js','exam.js','art.js','locale.js','en-lower.js','en-middle.js','en-upper.js','en-foundation.js','en-exam.js','en-ui.js','challenges.js','challenge-view.js'].map(read).join('\n');
const stats=vm.runInNewContext(content+`
const seenIds=new Set();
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
const output=read('shell.html').replace('/* STYLES */',()=>read('style.css')).replace('/* CODE */',()=>content+'\n'+read('language.js')+'\n'+read('app.js'));
writeFileSync(new URL('index.html',import.meta.url),output);
console.table(stats.map(([track,units,tasks])=>({track,units,tasks})));
