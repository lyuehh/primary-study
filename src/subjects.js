phrases(`
狮城学册|Singapore Study Atlas
狮城学册首页|Singapore Study Atlas home
学科首页|Subjects
学科总览|Subject library
华文|Chinese
数学|Mathematics
英语|English Language
科学|Science
高级华文|Higher Chinese
数学学习地图|Maths learning map
数学资料依据|Maths sources
新加坡小学学习题库|Singapore primary study library
选一门学科，开始今天的练习。|Choose a subject to start practising.
学科书架|Subject shelf
按年级练习听说读写，再挑战小六离校考试的作文和阅读。题目、讲解和作答全用中文。|Practise language skills by year, then tackle PSLE writing and reading. All Higher Chinese learning material is in Chinese.
从数与形到小六压轴题，按年级学习、分步解题，中英文均可练习。|From numbers and shapes to P6 challenges: explore the syllabus and practise with worked solutions in Chinese or English.
进入高级华文|Study Higher Chinese
进入数学|Study mathematics
即将扩充|Planned subjects
规划中，尚未开放练习。|Planned, with no exercises available yet.
小一至小六|Primary 1–6
学习与自测|Learn and practise
独立编写 · 本机保存|Independent learning material · Records stay on this device
`);
function subjectHome(){
 return `<section class="shelf-heading"><div class="eyebrow">学科总览</div><h1>新加坡小学学习题库</h1><p>选一门学科，开始今天的练习。</p></section>
 <section aria-label="学科书架" class="subject-shelf">
 <a class="subject-volume chinese-volume" href="#/hcl"><span class="spine-no">01</span><div class="bookplate ink-plate" aria-hidden="true"><span>文</span></div><div class="volume-copy"><div class="over">小一至小六</div><h2>华文</h2><strong>高级华文</strong><p>按年级练习听说读写，再挑战小六离校考试的作文和阅读。题目、讲解和作答全用中文。</p><b>进入高级华文 ${icon('arrow')}</b></div></a>
 <a class="subject-volume maths-volume" href="#/math"><span class="spine-no">02</span><div class="bookplate maths-plate" aria-hidden="true">${gradeArt(6)}</div><div class="volume-copy"><div class="over">小一至小六</div><h2>数学</h2><strong>学习与自测</strong><p>从数与形到小六压轴题，按年级学习、分步解题，中英文均可练习。</p><b>进入数学 ${icon('arrow')}</b></div></a></section>
 <aside class="shelf-next"><div><span class="over">即将扩充</span><p>规划中，尚未开放练习。</p></div><span>英语</span><span>科学</span></aside>`;
}
function subjectShell(zone){
 const nav=document.querySelector('.head-inner nav'),source=document.querySelector('.source-link'),picker=document.querySelector('[data-language-picker]');
 const menus=zone==='math'?[['/','shelf','学科首页'],['/math','home','学习地图'],['/exam','exam','PSLE 专区'],['/challenge','challenge','压轴挑战'],['/progress','progress','练习记录']]:
 zone==='hcl'?[['/','shelf','学科首页'],['/hcl','hcl','高华年级'],['/hcl/exam','hcl-exam','模拟试卷'],['/hcl/record','hcl-record','华文记录']]:
 [['/','shelf','学科首页'],['/hcl','hcl','高级华文'],['/math','home','数学']];
 nav.innerHTML=menus.map(([path,id,label])=>`<a href="#${path}" data-nav="${id}">${label}</a>`).join('');
 source.hidden=zone==='portal';source.href=zone==='hcl'?'#/hcl/sources':'#/sources';
 source.replaceChildren(document.createTextNode('资料依据 ↗'));
 picker.hidden=zone==='hcl';
 const brand=document.querySelector('.brand');
 brand.setAttribute('aria-label','狮城学册首页');
 brand.querySelector('.brand-name').innerHTML=zone==='hcl'?'狮城学册<small>高级华文 · 学习册</small>':'狮城学册<small>STUDY ATLAS</small>';
 document.querySelector('.site-footer').innerHTML=`<span>狮城学册</span><span>独立编写 · 本机保存</span>${zone==='portal'?'':`<a href="${source.hash}">资料与使用说明 ↗</a>`}`;
 document.body.dataset.subject=zone;
}
