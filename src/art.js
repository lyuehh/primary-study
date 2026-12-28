const iconPaths={
 book:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 exam:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8 10h8M8 14h5"/>',
 progress:'<path d="M4 20h17M6 16v-5m6 5V4m6 12V8"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',right:'<path d="m9 5 7 7-7 7"/>',
 file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h5"/>',
 back:'<path d="m11 5-7 7 7 7M4 12h16"/>',check:'<path d="m4 12 5 5L20 6"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
 layers:'<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 pencil:'<path d="m4 16 12-12 4 4L8 20l-5 1zM14 6l4 4"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-11v1"/>'
};
function icon(name){return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;}
function wordmark(){return `<svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#225746"/><path d="M7 13l11-4v19l-11 4z" fill="#e5edc1"/><path d="M21 9l12 4v19l-12-4z" fill="#a3cfac"/><path d="M11 18l4-1.5m-4 6 4-1.5m9-5 6 2" stroke="#34624d" stroke-width="1.5"/></svg>`;}
function cube(x,y,size,colors){
  const h=size*.54;
  return `<g transform="translate(${x} ${y})" stroke="#2b5749" stroke-linejoin="round" stroke-width="1.3"><path fill="${colors[0]}" d="M0 0l${size} ${-h} ${size} ${h} ${-size} ${h}z"/><path fill="${colors[1]}" d="M0 0l${size} ${h}v${size}l${-size} ${-h}z"/><path fill="${colors[2]}" d="M${size} ${h}l${size} ${-h}v${size}l${-size} ${h}z"/></g>`;
}
const greenCube=['#d8e9c6','#a5caaa','#6ba084'], sunCube=['#fae4a7','#e9c670','#d2a24d'], coralCube=['#f2cfba','#e7ac91','#c88870'];
function heroArt(){
 const grid=Array.from({length:12},(_,i)=>`<path d="M${i*27-120} 113l255 138m${-280+i*2} -6 250-135"/>`).join('');
 return `<svg class="hero-art" viewBox="0 0 340 222" aria-hidden="true"><defs><pattern id="halftone" width="8" height="8" patternUnits="userSpaceOnUse"><circle r="1" cx="2" cy="2" fill="#86ab93"/></pattern></defs><g stroke="#bdd6bd" stroke-width=".8" fill="none">${grid}</g><path d="m49 152 92-48 132 68-92 48z" fill="#adc7aa" opacity=".38"/>${cube(116,100,45,greenCube)}${cube(162,125,45,greenCube)}${cube(116,150,45,greenCube)}${cube(71,125,45,greenCube)}${cube(116,55,45,sunCube)}<path d="M117 54l22-12m-15 16 22-12m-15 16 22-12m-15 16 22-12" stroke="#d4b869" stroke-width="1.3"/><g stroke="#785e46" stroke-width="1.2" stroke-linejoin="round"><path d="m206 117 32-69 30 69-31 17z" fill="#eab39b"/><path d="m238 48 30 69-31 17z" fill="#cd8e78"/><path d="m206 117 31 17-1-19z" fill="#efc5a9"/></g><g fill="none" stroke="#729a7b" stroke-dasharray="4 4"><path d="m37 88 46-25 16 9M275 142l28-14v-26M161 23l30-16 35 17"/></g><g fill="#466e59" font-family="Georgia,serif" font-size="14" font-style="italic"><text x="33" y="80">x</text><text x="301" y="95">y</text></g><circle cx="62" cy="43" r="10" fill="url(#halftone)"/><circle cx="287" cy="57" r="3" fill="#d89771"/></svg>`;
}
const marks=[
 '<rect x="6" y="14" width="15" height="15" rx="2" fill="#90b7a1"/><circle cx="30" cy="14" r="9" fill="#eabd72"/><path d="m20 34 9-15 9 15z" fill="#51826d"/>',
 '<rect x="5" y="8" width="30" height="7" rx="2" fill="#cf9b61"/><rect x="5" y="18" width="19" height="7" rx="2" fill="#e5bc85"/><rect x="5" y="28" width="11" height="7" rx="2" fill="#af875b"/>',
 '<circle cx="21" cy="21" r="15" fill="#98b7cb"/><path d="M21 21V6a15 15 0 0 1 15 15z" fill="#557f9b"/><path d="m21 21 11 10a15 15 0 0 0 4-10z" fill="#d5e2e8"/>',
 '<g fill="#b3a3c5" stroke="#fbf8fc"><path d="M4 16h9v9H4zm9 0h9v9h-9zm9 0h9v9h-9zm9 0h9v9h-9zM13 7h9v9h-9zm0 18h9v9h-9z"/></g>',
 '<path d="m4 32 15-26 15 26z" fill="#c98e77"/><path d="m18 32 10-17 10 17z" fill="#edc1a4"/>',
 '<path d="m5 15 15-8 15 8-15 8z" fill="#cedb9e"/><path d="m5 15 15 8v15L5 30z" fill="#9bad76"/><path d="m35 15-15 8v15l15-8z" fill="#788e5b"/>'
];
function gradeArt(index){return `<svg viewBox="0 0 44 44" aria-hidden="true" class="grade-art">${marks[index-1]}</svg>`;}
function framed(content,label,view='0 0 320 126'){return `<svg class="diagram" viewBox="${view}" role="img" aria-label="${label}"><title>${label}</title>${content}</svg>`;}
function clock(hour,min){
  const needle=(angle,len,width,color)=>`<path d="M70 64v-${len}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" transform="rotate(${angle} 70 64)"/>`;
  let face='<circle cx="70" cy="64" r="58" fill="#fff" stroke="#83a595" stroke-width="2"/>';
  for(let i=0;i<60;i++) face+=`<path d="M70 9v${i%5?3:6}" stroke="#59816d" transform="rotate(${i*6} 70 64)"/>`;
  for(let i=1;i<=12;i++) face+=`<text text-anchor="middle" dominant-baseline="middle" x="${70+43*Math.sin(Math.PI*i/6)}" y="${64-43*Math.cos(Math.PI*i/6)}" font-size="11">${i}</text>`;
  return framed(face+needle(30*hour+min/2,27,4,'#244b3c')+needle(min*6,37,2,'#ac6232')+'<circle cx="70" cy="64" r="3" fill="#244b3c"/>',`时钟：短针刚过 ${hour}，长针从 12 起走了 ${min} 小格`,'0 0 145 130');
}
function pict(label1,label2,num1,num2,legend){
 const row=(label,num,y)=>`<text x="8" y="${y+5}">${label}</text>`+Array.from({length:num},(_,i)=>`<circle cx="${84+24*i}" cy="${y}" r="8" fill="#659477"/>`).join('');
 return framed(row(label1,num1,30)+row(label2,num2,60)+`<text x="8" y="99" font-size="14">● = ${legend}</text>`,`${label1} ${num1} 个图标，${label2} ${num2} 个图标；每个代表 ${legend}`);
}
const lineArt=framed('<path d="M46 10v82h208" fill="none" stroke="#547765"/><g font-size="12"><text x="20" y="95">0</text><text x="15" y="62">10</text><text x="15" y="27">20</text><text x="62" y="112">一</text><text x="133" y="112">二</text><text x="205" y="112">三</text></g><g stroke="#bbcebf" stroke-dasharray="3 4"><path d="M46 57h205M46 22h205"/></g><path d="m68 64 72-14 72-21" fill="none" stroke="#2f6d54" stroke-width="3"/><g fill="#2f6d54"><circle cx="68" cy="64" r="4"/><circle cx="140" cy="50" r="4"/><circle cx="212" cy="29" r="4"/></g><text x="64" y="54">8</text><text x="133" y="40">12</text><text x="205" y="20">18</text>','折线图：周一 8 人、周二 12 人、周三 18 人')+'<table class="mini"><tr><th>星期</th><th>一</th><th>二</th><th>三</th></tr><tr><th>人数</th><td>8</td><td>12</td><td>？</td></tr></table>';
const pieArt=framed('<circle cx="68" cy="63" r="48" fill="#c7d3ad"/><path d="M68 15a48 48 0 0 1 0 96z" fill="#689578"/><path d="M68 63H20a48 48 0 0 1 48-48z" fill="#e0b678"/><g font-size="12" text-anchor="middle"><text x="89" y="68" fill="white">步行</text><text x="49" y="46">骑车</text><text x="48" y="84">其他</text></g>','半圆表示步行，左上四分之一圆骑车，其余为其他','0 0 138 126');
const diagramMap={
 flat:framed('<g fill="#c5dcbc" stroke="#416b54" stroke-width="1.4"><rect x="3" y="20" width="51" height="29"/><rect x="67" y="13" width="36" height="36"/><path d="m115 49 19-35 23 35z"/><circle cx="184" cy="31" r="18"/><path d="M212 48a20 20 0 0 1 40 0z"/><path d="M266 48V17a31 31 0 0 1 31 31z"/></g>','六个图形：非正方形的四直角形、四边等长的四直角形、三直边形、整圆、圆的一半、圆的四分之一','0 0 304 62'),
 clock325:clock(3,25),clock712:clock(7,12),books:pict('周一','周二',5,3,'1 本'),cans:pict('甲班','乙班',3,5,'3 罐'),
 frac56:framed(Array.from({length:6},(_,i)=>`<rect x="${12+i*43}" y="10" width="43" height="44" fill="${i===5?'white':'#8bb098'}" stroke="#355d48"/>`).join(''),'六等份中涂色五份','0 0 290 64'),
 flag:framed('<defs><pattern id="flaggrid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 18V0h18" fill="none" stroke="#c0cdbf"/></pattern></defs><rect width="145" height="91" fill="url(#flaggrid)"/><path d="M36 72V18h36L36 36" stroke="#395f48" stroke-width="3" fill="#e2c27e"/>','方格小旗：杆高三格，旗面宽两格、高一格','0 0 145 91'),
 iso:framed(Array.from({length:8},(_,row)=>Array.from({length:16},(_,col)=>`<circle cx="${8+col*19+(row%2)*9.5}" cy="${8+row*16.45}" r="1.4" fill="#7a917f"/>`).join('')).join(''),'等距点阵，每行错开半格','0 0 315 134'),
 bars:framed('<g stroke="#cad9cc"><path d="M38 16h200M38 36h200M38 56h200M38 76h200M38 96h200"/></g><path d="M38 9v87h204" fill="none" stroke="#31563d"/><g font-size="12" text-anchor="end"><text x="31" y="100">0</text><text x="31" y="80">5</text><text x="31" y="60">10</text><text x="31" y="40">15</text><text x="31" y="20">20</text></g><path d="M64 96V56h38v40" fill="#8bb39a"/><path d="M147 96V16h38v80" fill="#d7b270"/><text x="78" y="115">A</text><text x="161" y="115">B</text><text x="248" y="25">人数</text>','条形图：A 高两大格，B 高四大格，刻度每格五人'),
 net:framed([[0,1],[1,1],[2,1],[3,1],[1,0],[1,2]].map(([col,row])=>`<rect x="${12+col*30}" y="${7+row*30}" width="30" height="30" fill="#d5e6d9" stroke="#467055"/>`).join(''),'四个正方形一排，第二个的上方、下方各接一个正方形','0 0 148 108'),
 solids:framed(cube(4,41,17,greenCube)+'<g transform="translate(47 12) scale(1.35 .8)">'+cube(0,37,19,sunCube)+'</g><g fill="#d5e5d6" stroke="#4d715e" stroke-width="1.4"><path d="m109 59 15-37 15 37q-15 10-30 0z"/><path d="M154 29v31q15 10 30 0V29"/><ellipse cx="169" cy="29" rx="15" ry="5"/><path d="M196 61l13-28 14 28z"/><path d="m209 33 13-10 14 28-13 10z" fill="#9fbca5"/><path d="m257 55 17-35 21 36-19 10z"/><path d="m274 20 2 46" fill="none"/></g>','依次为骰子形、砖形、单尖圆底体、双圆底体、三角底柱体、方底尖顶体','0 0 310 85'),
 line:lineArt,pie:pieArt,charts:lineArt+pieArt,
 ratio:framed(Array.from({length:8},(_,i)=>`<rect x="${8+i*32}" y="12" width="32" height="32" stroke="#fff" fill="${i<3?'#c58b74':'#779db0'}"/>`).join(''),'八份中红三份蓝五份','0 0 275 55'),
 track:framed('<path d="M30 30h105a31.5 31.5 0 0 1 0 63H30z" fill="#d8e8d9" stroke="#447158"/><path d="M135 30v63" stroke="#638875" stroke-dasharray="4 3"/><text x="62" y="20">10 cm</text><text x="61" y="69">6 cm ↕</text>','长方形右边接一个向外的半圆','0 0 192 110'),
 squareTri:framed('<rect x="28" y="17" width="84" height="84" fill="#ecf2e5" stroke="#416b54"/><path d="m28 101 42-72.75L112 101z" fill="#bfd8c0" stroke="#416b54"/><g font-size="13"><text x="13" y="112">A</text><text x="117" y="112">B</text><text x="117" y="20">C</text><text x="13" y="20">D</text><text x="65" y="24">E</text></g>','A 左下，B 右下，C 右上，D 左上；等边三角形顶点 E 在正方形内','0 0 145 119'),
 tank:framed('<path d="M26 16v82h175V16" fill="none" stroke="#466a56" stroke-width="3"/><path d="M28 41h171v55H28z" fill="#a8cfce"/><path d="M28 41h171" stroke="#507f83" stroke-dasharray="4 3"/><text x="48" y="75">起初水深 14 cm</text><text x="210" y="55">箱高 20 cm</text><text x="27" y="119">内底：25 cm × 16 cm</text>','水箱侧视示意图，标出水深和总高')
};
