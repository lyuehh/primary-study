const studioUnits=[];
const studioSources={
 english:'https://www.moe.gov.sg/media/files/primary/b8eb0437-67fb-4042-a26c-64fef2af12df.pdf',
 foundationEnglish:'https://www.moe.gov.sg/media/files/secondary/syllabuses-nt/eng/0cb36845-8a7c-4330-bb52-5bf0b70d3192.pdf',
 science:'https://www.moe.gov.sg/media/files/primary/syllabus/ba3562d3-5b31-4459-8693-45cde7b97273.pdf',
 prelim:'https://www.testpapersfree.com/pdfs/P6_Science_2025_SA2_henrypark.pdf'
};
const studioSpecimen=code=>`https://raw.githubusercontent.com/isomerpages/seab-corp/master/files/PSLE%20Syllabus%20documents/2025%20PSLE/${code}_y25_sp1.pdf`;
function choice(prompt,options,index,why){return {kind:'choice',prompt,options:options.split('~'),index,why};}
function shortAnswer(prompt,answers,why){return {kind:'short',prompt,answers:answers.split('~'),why};}
function written(prompt,model,why){return {kind:'open',prompt,model,why};}
function studioUnit(subject,level,id,title,skill,guide,material,tasks,config={}){
 studioUnits.push({subject,level,id,title,skill,guide,material,tasks:tasks.map((task,index)=>({...task,id:`${id}.${index+1}`})),...config});
}
const el=(...args)=>studioUnit('english',...args);
const sci=(...args)=>studioUnit('science',...args);
