const englishText=new Map();
const translatedUnits=new Set();
function phrases(pairs){
 for(const row of pairs.trim().split('\n')){
  const parts=row.split('|');
  if(parts.length!==2||parts.some(part=>!part.trim()))throw Error('Invalid translation: '+row);
  englishText.set(parts[0],parts[1]);
 }
}
function englishUnit(id,method,example,rows){
 const item=units.find(unit=>unit.id===id),lines=rows.trim().split('\n');
 if(!item||translatedUnits.has(id)||lines.length!==item.questions.length)throw Error('English content mismatch: '+id);
 translatedUnits.add(id);
 englishText.set(item.title,item.english);englishText.set(item.method,method);englishText.set(item.example,example);
 item.questions.forEach((question,index)=>{
  const fields=lines[index].split('|');
  if(fields.length!==3||fields.some(field=>!field.trim()))throw Error('Incomplete English task: '+question.id);
  [question.goal,question.text,question.why].forEach((source,pos)=>englishText.set(source,fields[pos]));
 });
}
const answerNames=new Map();
function answerTerms(pairs){
 phrases(pairs);
 for(const row of pairs.trim().split('\n')){
  const [original,translated]=row.split('|');
  answerNames.set(translated.toLowerCase(),original);
 }
}
answerTerms(`
甲|Group A
乙|Group B
丙|Group C
长方形|rectangle
正方形|square
三角形|triangle
圆|circle
半圆|semicircle
四分之一圆|quarter circle
正方体|cube
长方体|cuboid
圆锥|cone
圆柱|cylinder
球|sphere
三棱柱|triangular prism
四棱锥|square-based pyramid
平行|parallel
垂直|perpendicular
小|smaller
大|larger
相等|equal
小▼|small ▼
大▲|large ▲
大▼|large ▼
一条对角线|a diagonal
一条边所在直线|a line along one side
经过两条对边中点的直线|the line through the midpoints of two opposite sides
四条边一样长|all four sides have the same length
只有一对边平行|only one pair of sides is parallel
有一个角是直角|one angle is a right angle
4 个一|4 ones
4 个十分之一|4 tenths
4 个百分之一|4 hundredths
4 个千分之一|4 thousandths
`);
answerNames.set('rectangular prism','长方体');
answerNames.set('square pyramid','四棱锥');
answerNames.set('semi-circle','半圆');
answerNames.set('quarter-circle','四分之一圆');
