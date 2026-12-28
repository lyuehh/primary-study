function mathPhrase(zh,en){englishText.set(zh,en);return zh;}
function fractionOf(numerator,denominator){
 let first=numerator,second=denominator;
 while(second){const last=second;second=first%second;first=last;}
 return denominator===first?String(numerator/first):`${numerator/first}/${denominator/first}`;
}
const mathsRound=value=>Number(value.toFixed(5));
function mq(zh,en,key,why,reason,offsets){
 return {text:mathPhrase(zh,en),key:String(key),why:mathPhrase(why,reason),offsets};
}
function mathPaperBank(seed,foundation,form){
 const base=seed+3,side=base+4,small=base+2,price=20+base*5,total=base*24;
 const item=(zh,en,key,why,reason,offsets)=>mq(zh,en,typeof key==='number'?mathsRound(key):key,why,reason,offsets);
 const calc=(zh,en,key,expression,offsets)=>item(zh,en,key,`${expression} = ${mathsRound(key)}。`,`${expression} = ${mathsRound(key)}.`,offsets);
 const time=(minutes)=>`${Math.floor(minutes/60)}:${String(minutes%60).padStart(2,'0')}`;
 const multi=[
  calc(`数 ${base*10000+4207} 中，百位上的 2 表示多少？`,`In ${base*10000+4207}, what is the value of the digit 2 in the hundreds place?`,200,'2 × 100',[2,20,2000]),
  calc(`把 ${base*1000+649} 取至最接近的百。`,`Round ${base*1000+649} to the nearest hundred.`,base*1000+600,`${base*1000+649} − 49`,[base*1000+650,base*1000+700,base*1000+640]),
  calc(`每包 ${base} 张卡片，买 8 包再送出 6 张。剩几张？`,`Buy 8 packs of ${base} cards and give away 6 cards. How many remain?`,base*8-6,`8 × ${base} − 6`),
  calc(`${base} ℓ 35 ml 等于多少毫升？`,`How many millilitres are in ${base} ℓ 35 ml?`,base*1000+35,`${base} × 1000 + 35`,[base*100+35,base*1000+350,base*1000+3.5]),
  calc(`一条 ${base*12} cm 长的带子，四分之三有花纹。有花纹的部分有多长（cm）？`,`Three quarters of a ${base*12} cm ribbon is patterned. Find the patterned length in cm.`,base*9,`${base*12} ÷ 4 × 3`),
  calc(`三角形的底是 ${side} cm，对应高是 6 cm。面积是多少 cm²？`,`A triangle has base ${side} cm and perpendicular height 6 cm. Find its area in cm².`,side*3,`${side} × 6 ÷ 2`,[side*6,side+6,side*6+2]),
  calc(`活动由 14:${String(base+10)} 至 15:${String(base+5).padStart(2,'0')}，持续几分钟？`,`An event lasts from ${time(850+base)} to ${time(905+base)}. How many minutes is that?`,55,`60 − ${base+10} + ${base+5}`,[45,50,65]),
  calc(`把 ${base}.075 kg 换成克。`,`Convert ${base}.075 kg to grams.`,base*1000+75,`${base}.075 × 1000`),
  calc(`桌上有 ${total} 粒珠。25% 是绿色。绿珠有几粒？`,`Of ${total} beads, 25% are green. How many are green?`,base*6,`${total} ÷ 4`),
  calc(`平角由两个角组成，其中一个是 ${60+base}°。另一个多少度？`,`Two adjacent angles make a straight angle. One is ${60+base}°. Find the other in degrees.`,120-base,`180 − ${60+base}`),
  calc(`长方形长 ${side} m，宽 ${base} m。围两圈需要多少米绳？`,`A rectangle is ${side} m by ${base} m. How many metres of rope go around it twice?`,4*(side+base),`4 × (${side} + ${base})`),
  calc(`买 ${base} 本同价笔记本花 $${base*4}。$${base*8+2} 最多买几本？`,`At ${base} notebooks for $${base*4}, how many whole notebooks can $${base*8+2} buy at the same unit price?`,base*2,`(${base*8+2} − 2) ÷ 4`),
  calc(`盒内共有 ${total} 个球，先拿走 1/3，再拿走余下的一半。还剩几个？`,`From ${total} balls, remove one third and then half of the remainder. How many remain?`,base*8,`${total} × 2/3 ÷ 2`),
  calc(`饼图的半圆代表乘车者，另 1/4 圆代表步行者，其余骑车。共 ${base*8} 人，几人骑车？`,`In a pie chart, half ride the bus, a quarter walk and the rest cycle. If there are ${base*8} pupils, how many cycle?`,base*2,`${base*8} × (1 − 1/2 − 1/4)`),
  calc(`一盒原价 $${price} 的颜料减价 20%。实付几元？`,`Paint marked $${price} is discounted by 20%. What is the price paid in dollars?`,price*.8,`${price} × 80%`,[price*.2,price*1.2,price-2]),
  calc(`一个数加上 ${base} 后再乘 3，结果是 ${12*base}。原数是多少？`,`A number is increased by ${base} and then multiplied by 3 to give ${12*base}. Find the starting number.`,base*3,`${12*base} ÷ 3 − ${base}`),
  calc(`三天平均卖 ${side} 本书。第一、二天合计 ${side+4} 本。第三天卖几本？`,`Book sales average ${side} over three days. The first two days total ${side+4}. How many sold on day three?`,2*side-4,`3 × ${side} − ${side+4}`),
  calc(`两个边长 ${small} cm 的正方形沿整边相接，外周长多少 cm？`,`Two squares of side ${small} cm share one full edge. Find the outer perimeter in cm.`,small*6,`8 × ${small} − 2 × ${small}`),
  calc(`一个长方体内部长 ${base} cm、宽 5 cm、水深 4 cm。里面有几 ml 水？`,`A tank has an internal base ${base} cm by 5 cm and water depth 4 cm. How many ml of water are in it?`,20*base,`${base} × 5 × 4`),
  calc(`等腰三角形的顶角是 ${40+2*base}°。一个底角多少度？`,`An isosceles triangle has vertex angle ${40+2*base}°. Find a base angle in degrees.`,70-base,`(180 − ${40+2*base}) ÷ 2`),
 ];
 const rate=base+5;
 const short=[
  calc(`六箱各有 ${base*10+3} 瓶，另有 ${side} 瓶。共几瓶？`,`Six cartons hold ${base*10+3} bottles each, with ${side} loose bottles. How many in total?`,6*(base*10+3)+side,`6 × ${base*10+3} + ${side}`),
  item(`第一个钟每 4 分钟响，第二个每 6 分钟响。两钟在 ${time(480+base)} 同时响。下一次同时响是几点？`,`Bells ring every 4 and 6 minutes. Both ring at ${time(480+base)}. Give the next common time as h:mm.`,time(492+base),`4 和 6 的最小正公倍数为 12，加 12 分钟。`,`The first positive common multiple of 4 and 6 is 12. Add 12 minutes.`),
  calc(`有 ${small*7+2} 人，每辆车载客 7 人。至少要几辆？`,`There are ${small*7+2} passengers and 7 seats per van. What is the minimum number of vans?`,small+1,`(${small*7+2} − 2) ÷ 7 + 1`),
  calc(`糖果先称得 ${base} kg 40 g，倒出 250 g。剩多少克？`,`A bag contains ${base} kg 40 g of sweets. Remove 250 g. How many grams remain?`,base*1000-210,`${base*1000+40} − 250`),
  calc(`长方形周长 ${4*side+6} cm，长 ${side+3} cm。宽多少 cm？`,`A rectangle has perimeter ${4*side+6} cm and length ${side+3} cm. Find its width in cm.`,side,`${4*side+6} ÷ 2 − ${side+3}`),
  calc(`果汁每 100 ml 卖 $0.50。${base*200} ml 售几元？`,`Juice costs $0.50 per 100 ml. What is the cost of ${base*200} ml in dollars?`,base,`${base*200} ÷ 100 × 0.50`),
  calc(`每分钟可装 ${rate} 盒。机器开了 15 分钟，中途停了 3 分钟（包括在15分钟内）。装了几盒？`,`A machine packs ${rate} boxes a minute. In a 15-minute period it stops for 3 minutes. How many boxes does it pack?`,12*rate,`(15 − 3) × ${rate}`),
  calc(`一块 ${side} m × 8 m 的地，剪去底 6 m、高 ${base} m 的三角形。剩几 m²？`,`A triangular piece of base 6 m and height ${base} m is removed from a ${side} m by 8 m plot. Find the remaining area in m².`,side*8-3*base,`${side} × 8 − 6 × ${base} ÷ 2`),
  calc(`一个数乘 100 再除以 4 得 ${base*25}。这个数是多少？`,`A number times 100 divided by 4 gives ${base*25}. Find the number.`,base,`${base*25} × 4 ÷ 100`),
  calc(`买一件 $${base*10} 的物品，题设消费税为税前价的 9%。含税几元？`,`An item costs $${base*10} before GST. At 9% of the pre-tax price, what is the total price in dollars?`,base*10.9,`${base*10} × 1.09`),
  calc(`在数轴上，${base}.2 与 ${base+1}.4 的中点是多少？`,`Find the midpoint between ${base}.2 and ${base+1}.4 on a number line.`,base+.8,`(${base}.2 + ${base+1}.4) ÷ 2`),
  calc(`(${base*6} + 24) ÷ 6 − 2 的值是多少？`,`Evaluate (${base*6} + 24) ÷ 6 − 2.`,base+2,`(${base*6} + 24) ÷ 6 − 2`),
  calc(`打印 ${rate*6} 页要 6 分钟。按相同速度，9 分钟能打印几页？`,`A printer produces ${rate*6} pages in 6 minutes. At the same rate, how many pages in 9 minutes?`,rate*9,`${rate*6} ÷ 6 × 9`),
  calc(`一张纸先涂了 1/6，又涂了另 1/3。全张面积 ${base*20} cm²。未涂部分有几 cm²？`,`One sixth of a sheet is painted, then a further third. Its area is ${base*20} cm². Find the unpainted area.`,base*10,`${base*20} × (1 − 1/6 − 1/3)`),
  calc(`水箱内底为 ${side} cm × 20 cm。加入 ${side*100} ml 水，没溢出。水深上升几 cm？`,`A tank has internal base ${side} cm by 20 cm. ${side*100} ml of water is added without overflow. By how many cm does the depth rise?`,5,`${side*100} ÷ (${side} × 20)`),
  calc(`四天平均走 ${base*100} m，第一天走了 ${base*160} m。其余三天平均各走几米？`,`A walker averages ${base*100} m over 4 days. The first day was ${base*160} m. Find the mean distance in metres for the other 3 days.`,80*base,`(4 × ${base*100} − ${base*160}) ÷ 3`),
  calc(`电影 ${time(900+base)} 开始，时长 ${90+base} 分钟。离 18:00 还有几分钟时散场？`,`A film starts at ${time(900+base)} and lasts ${90+base} minutes. How many minutes before 18:00 does it end?`,90-2*base,`180 − ${base} − ${90+base}`),
  calc(`买 ${small} 本笔记本和一支 $2.80 的笔，共花 $${mathsRound(small*1.6+2.8)}。每本几元？`,`A pen at $2.80 and ${small} identical notebooks cost $${mathsRound(small*1.6+2.8)}. Find the price per notebook in dollars.`,1.6,`(${mathsRound(small*1.6+2.8)} − 2.80) ÷ ${small}`)
 ];
 const sets=base+3;
 const long=[
  item(`义卖前订了 ${sets*9} 个面包。先卖出 1/3，余下的每 4 个装一袋。能装满几袋？还剩几个？`,`A stall starts with ${sets*9} buns. One third sell individually. Pack the rest in bags of 4. Give the number of full bags and the leftover buns.`,`${Math.floor(sets*6/4)};${sets*6%4}`,`先扣去 ${sets*3} 个，余 ${sets*6} 个。商是满袋数，余数是剩下的个数。`,`Subtract ${sets*3} buns first. Divide the remaining ${sets*6} by 4; use the quotient for bags and the remainder for loose buns.`),
  item(`长 ${side+6} m、宽 ${side} m 的长方形场地，一端划出宽 2 m、横跨整个场宽的通道。剩下几 m²？若每 m² 铺地费 $3，需几元？`,`A rectangular plot is ${side+6} m long and ${side} m wide. A strip 2 m long crosses its full width at one end. Find the area left in m² and its paving cost at $3 per m².`,`${(side+4)*side};${(side+4)*side*3}`,`可用长 ${side+6}−2=${side+4}，面积乘以宽，费用再乘3。`,`Usable length is ${side+6}−2=${side+4}. Multiply by the width for area, then by 3 for cost.`),
  item(`书店上午收入 $${base*12}，下午比上午多 25%。两段收入共几元？扣去 $${base*9} 费用，余几元？`,`A shop takes $${base*12} in the morning and 25% more in the afternoon. Find the total takings, then the amount left after $${base*9} expenses.`,`${base*27};${base*18}`,`下午为 ${base*12}×1.25=${base*15}。先加上午收入，再从总数中减费用。`,`Afternoon takings are ${base*12}×1.25=${base*15}. Add the morning takings, then subtract the expenses.`),
  item(`水箱内底为 20 cm × ${side} cm，高 15 cm，水深 12 cm。还可装多少 ml？再倒 ${side*90} ml，溢出多少 ml？`,`A tank with internal base 20 cm by ${side} cm is 15 cm tall. Water depth is 12 cm. Find the free capacity in ml, then the overflow if ${side*90} ml is added.`,`${side*60};${side*30}`,`空层高3 cm；空位20×${side}×3=${side*60} ml。溢出量是倒入量减空位。`,`The free depth is 3 cm; free capacity is 20×${side}×3=${side*60} ml. Subtract free capacity from the amount poured in.`),
  item(`甲乙人数比为 5:3。甲调 ${2*base} 人到乙，人数变成 1:1。原有多少人？若随后乙有一半离开，最后甲比乙多几人？`,`Groups A and B start in the ratio 5:3. Moving ${2*base} people from A to B makes the groups equal. Find the original total. If half of B then leaves, how many more people does A have than B?`,`${16*base};${4*base}`,`原差是转移数的两倍，即 ${4*base} 人，对应2份。每份 ${2*base}，共8份。平分后各 ${8*base}，乙走一半，差 ${4*base}。`,`The initial gap was twice the transfer, ${4*base}, or two shares. All eight shares total ${16*base}. After the transfer each group has ${8*base}; half of B is ${4*base}.`),
  item(`商品先涨 20%，再按新价降 25%，现价 $${base*9}。降价前及最初的价格各是多少元？`,`A price rises by 20% and then falls by 25% of the new price to $${base*9}. Find the price just before the discount and the original price, in dollars.`,`${base*12};${base*10}`,`降价前现价÷0.75=${base*12}；原价再÷1.2=${base*10}。两次百分数的基数不同。`,`Undo the discount by dividing by 0.75, giving ${base*12}. Undo the increase by dividing by 1.2, giving ${base*10}. The percentage bases differ.`),
  item(`甲组原有 ${base*3} 人，平均得 18 分；乙组 ${base*2} 人，平均得 23 分。两组合并的平均分是多少？若增加一人后平均变为21分，这人得几分？`,`Group A has ${base*3} pupils averaging 18 points; B has ${base*2} averaging 23. Find their combined average. One more pupil joins, making the average 21. Find that pupil’s points.`,`20;${base*5+21}`,`合计 ${base*3}×18+${base*2}×23=${base*100}，除以${base*5}人得20。新总分(${base*5}+1)×21减旧总分。`,`Add group totals: ${base*3}×18+${base*2}×23=${base*100}. Divide by ${base*5} for 20. Subtract the old total from (${base*5}+1)×21.`),
  item(`一张边长 ${base*14} cm 的正方形纸，一边作为直径，向内剪掉半圆。π=22/7。余下面积（cm²）和外周长（cm）是多少？`,`Cut a semicircle inwards from a square of side ${base*14} cm, using one side as the diameter. Use π=22/7. Give remaining area in cm² and perimeter in cm.`,`${119*base*base};${64*base}`,`半径 ${7*base}。正方形减半圆：(${14*base})²−(22/7)×(${7*base})²÷2；外边是三条直边加半周长。`,`Radius = ${7*base}. Subtract half the circle area from the square. Trace three square sides and the arc, not the diameter.`),
  item(`甲先拿走一堆卡的 1/4，乙再拿余下的 2/3，剩 ${base*3} 张。原有几张？若甲还回一半所得，最后桌上几张？`,`A takes a quarter of a pile of cards. B takes two thirds of the remainder, leaving ${base*3} cards. Find the original pile and the number on the table after A returns half of A’s share.`,`${base*12};${base*4.5}`,`余下比例3/4×1/3=1/4。原有 ${base*12}；甲取 ${base*3}，还一半后桌上有 ${base*3}+${base*1.5}。`,`The remainder is 3/4 × 1/3 = 1/4 of the pile. Start with ${base*12}. A took ${base*3}; add half that share to the remainder.`),
  item(`两款袋子单价分别为 $3 和 $5，买 ${sets*5} 个共 $${sets*19}。两种袋子各几个？先填 $3 的。`,`Bags cost either $3 or $5. A purchase of ${sets*5} bags costs $${sets*19}. Find the number of each, cheaper bags first.`,`${sets*3};${sets*2}`,`假设全买 $3 的，共 $${sets*15}。多付 $${sets*4}，每换一个多 $2，所以贵袋 ${sets*2} 个，其余是便宜袋。`,`All cheap would cost $${sets*15}. The extra $${sets*4} buys upgrades at $2 each, so ${sets*2} bags are dearer. Subtract from the total for cheaper bags.`)
 ];
 if(!foundation){
  multi[1]=calc(`红:蓝=3:5，总数 ${base*16}。蓝比红多几粒？`,`Red : blue = 3:5 out of ${base*16} beads. How many more blue than red?`,base*4,`${base*16} ÷ 8 × (5 − 3)`);
  multi[7]=calc(`n=${base} 时，7n−3n+2 的值是多少？`,`When n=${base}, find 7n−3n+2.`,4*base+2,`4 × ${base} + 2`);
  short[8]=calc(`若 4x + ${base} = ${base*9}，x 是多少？`,`If 4x + ${base} = ${base*9}, find x.`,base*2,`(${base*9} − ${base}) ÷ 4`);
  short[10]=item(`用比的最简形式表示 ${base*6} 分钟 : 1 小时。`,`Give ${base*6} minutes : 1 hour in simplest ratio form.`,fractionOf(base,10).replace('/',':').replace(/^1$/,'1:1'),`先把一小时化为60分钟，再同时约分。`,`Convert one hour to 60 minutes, then divide both terms by their greatest common factor.`);
 }
 if(form===1){
  multi[0]=calc(`用 ${base+1} 个百和 4 个一组成的数，比 ${base*100} 大多少？`,`How much greater than ${base*100} is the number made from ${base+1} hundreds and four ones?`,104,`${(base+1)*100+4} − ${base*100}`,[14,140,1004]);
  multi[3]=calc(`用一个 250 ml 的杯子装满 ${base} ℓ 水，要装几杯？`,`How many full 250 ml cups make ${base} litres?`,base*4,`${base} × 1000 ÷ 250`);
  multi[6]=calc(`四个等长时段合计 ${base*12} 分钟。两个半时段共几分钟？`,`Four equal sessions take ${base*12} minutes altogether. How many minutes do two and a half sessions take?`,base*7.5,`${base*12} ÷ 4 × 2.5`);
  short[2]=calc(`每张桌子最多坐 6 人；${small} 张坐满，另有一张只坐了 2 人。若改为每桌 4 人，至少要几桌？`,`There are ${small} full tables of six and one table with two people. Regroup everyone at tables of four. What is the minimum number of tables?`,Math.ceil((small*6+2)/4),`(${small*6+2} + ${(4-(small*6+2)%4)%4}) ÷ 4`);
  short[4]=calc(`长方形宽 ${base} cm。把长加 3 cm 后，面积增加几 cm²？`,`A rectangle of width ${base} cm is lengthened by 3 cm. Find the increase in area in cm².`,3*base,`3 × ${base}`);
  long[0]=item(`礼袋每个必须装 3 支笔和 2 张卡。共有 ${sets*3+4} 支笔及 ${sets*2} 张卡。最多装成几个完整礼袋？剩几支笔？`,`Each gift bag needs 3 pens and 2 cards. There are ${sets*3+4} pens and ${sets*2} cards. Give the greatest number of complete bags and the pens left.`,`${sets};4`,`卡只够 ${sets} 袋，笔够更多。因此只装 ${sets} 袋，耗笔 ${sets*3}。`,`The cards limit the total to ${sets} bags. These use ${sets*3} pens, leaving four.`);
  long[3]=item(`内底面积 ${side*10} cm² 的水箱中有 ${side*80} ml 水。先倒走1/4，再倒走 ${side*20} ml。最后水深多少 cm？要回到原水位须添多少 ml？`,`A tank of base area ${side*10} cm² holds ${side*80} ml. Remove a quarter of its water, then another ${side*20} ml. Find the final depth in cm and the volume in ml needed to restore the original level.`,`4;${side*40}`,`两次共倒走 ${side*40} ml，余 ${side*40} cm³。体积除以底面积得4 cm。`,`The two removals total ${side*40} ml. The remaining ${side*40} cm³ divided by the base area gives 4 cm.`);
  long[9]=item(`礼堂有成人和儿童共 ${base*9} 人，成人票 $7、儿童票 $4。收入 $${base*45}。成人有几人？若每名儿童优惠 $1，新总收入几元？`,`There are ${base*9} adults and children in all. Adult tickets cost $7 and child tickets $4. Takings are $${base*45}. Find the number of adults and the new takings if every child receives $1 off.`,`${base*3};${base*39}`,`假设全是儿童，少收 $${base*9}；每名成人多$3，所以成人 ${base*3} 人，儿童 ${base*6} 人。新收入减去儿童人数对应的优惠。`,`All-child pricing would be short by $${base*9}. Each adult accounts for $3, giving ${base*3} adults and ${base*6} children. Subtract $1 per child from the original takings.`);
 }else if(form===2){
  multi[0]=calc(`数字 ${side} 后面加两个0，再减 ${side}，结果是多少？`,`Append two zeros to ${side}, then subtract ${side}. What is the result?`,99*side,`${side} × 100 − ${side}`);
  multi[5]=calc(`三角形面积 ${3*side} cm²，底为 ${side} cm。垂直高几 cm？`,`A triangle of area ${3*side} cm² has base ${side} cm. Find its perpendicular height in cm.`,6,`2 × ${3*side} ÷ ${side}`,[3,9,12]);
  multi[11]=calc(`三件同价商品共 $${15*base}。每件减 $2 后，两件共几元？`,`Three identical items cost $${15*base}. Each item is reduced by $2. Give the new price of two items in dollars.`,10*base-4,`(${15*base} ÷ 3 − 2) × 2`);
  short[0]=calc(`数列由 ${side} 开始，每次增加 ${base}。第六项是多少？`,`A sequence starts at ${side} and increases by ${base} each time. Find the sixth term.`,side+5*base,`${side} + 5 × ${base}`);
  short[3]=calc(`一个袋连同米重 ${2*base}.35 kg，空袋重 350 g。米分成 8 份，每份几 kg？`,`A bag of rice has mass ${2*base}.35 kg including the 350 g bag. Share the rice into 8 equal portions. Find the mass per portion in kg.`,base/4,`(${2*base}.35 − 0.35) ÷ 8`);
  long[1]=item(`一块长 ${side+5} m、宽 ${side} m 的长方形地，其中一边靠墙，只围其余三边，靠墙边长 ${side+5} m。要围几米？若每米 $4，预算 $${(3*side+5)*4+12} 还余几元？`,`A ${side+5} m by ${side} m plot has one ${side+5} m side along a wall. Fence the other three sides only. Find the fencing length in metres, then the money left from $${(3*side+5)*4+12} at $4 per metre.`,`${3*side+5};12`,`只算一条长边与两条宽边：${side+5}+2×${side}。预算减去围栏长度的4倍。`,`Count one long side and two widths: ${side+5}+2×${side}. Subtract four times the fencing length from the budget.`);
  long[2]=item(`书店以 $${price} 售一本画册。会员先减20%，再使用 $3 抵用券。实付几元？若先用券后打折，哪种付得较少，两种相差几元？只填原方案实付和差额。`,`An album costs $${price}. In plan A, take 20% off, then use a $3 voucher. In plan B, apply the voucher before the 20% discount. Give the price paid under A and the difference between the prices, in dollars.`,`${mathsRound(price*.8-3)};0.60`,`甲为 ${price}×0.8−3。乙为 (${price}−3)×0.8，相当于抵用券只减$2.40；甲少付$0.60。`,`A costs ${price}×0.8−3. B costs (${price}−3)×0.8; the effective voucher saving is only $2.40. A costs $0.60 less.`);
  long[4]=item(`红蓝珠之比为 4:3。加入 ${base*3} 粒蓝珠后，红蓝之比变成 2:3。起初共有几粒？最后蓝珠占总数几分之几？`,`Red : blue is 4:3. After ${base*3} blue beads are added, the ratio becomes 2:3. Find the initial total and the final fraction that is blue.`,`${7*base};3/5`,`红珠不变。将新比写作4:6，蓝珠多3份，即${base*3}粒。原总数7份；最后蓝珠占6/10。`,`Red is unchanged. Rewrite the new ratio as 4:6. The increase of three shares is ${base*3}. Originally there were seven shares; finally blue is 6/10.`);
 }
 return {multi,short,long};
}
function buildMathMock(set,foundation){
 const seed=(set+1)*2+(foundation?3:1),letter='ABC'[set],track=foundation?'foundation':'standard',bank=mathPaperBank(seed,foundation,set);
 const rotate=(list,amount)=>list.slice(amount%list.length).concat(list.slice(0,amount%list.length));
 const selectedMC=rotate(bank.multi,set*3).slice(0,foundation?20:18);
 const shortList=rotate(bank.short,set*4);
 const counts=foundation?[8,10]:[12,5];
 const groups=[selectedMC,shortList.slice(0,counts[0]),shortList.slice(counts[0],counts[0]+counts[1]),rotate(bank.long.slice(0,foundation?4:10),set+1)];
 const trackName=foundation?'基础':'标准',enTrack=foundation?'Foundation':'Standard';
 const types=['卷一 A · 选择','卷一 B · 简答','卷二 · 简答','卷二 · 结构题'],enTypes=['Paper 1A · MCQ','Paper 1B · Short answers','Paper 2 · Short answers','Paper 2 · Structured'];
 groups.forEach((rows,section)=>{
  const title=`${trackName}模拟 ${letter} · ${types[section]}`,english=`${enTrack} mock ${letter} · ${enTypes[section]}`;
  const id=`paper-${track}-${letter.toLowerCase()}-${section+1}`;
  const method=section<2?'卷一不使用计算器。先在纸上独立作答，再逐题核对。':'卷二可用考试准许的计算器。写出每个中间量的含义与单位，再核对最终答案。';
  const example='本套为固定数据的原创平行卷；不同套保留部分同型题以便比较。网页不自动给过程分。';
  mathPhrase(method,section<2?'Paper 1: no calculator. Work independently on paper before checking.':'Paper 2: an approved calculator is allowed. Show what each intermediate value means and include units.');
  mathPhrase(example,'These original parallel forms have fixed data. Some question designs recur across forms for comparison. Working is not marked automatically.');
  mathPhrase(title,english);
  const questions=rows.map((row,index)=>{
   const marks=section===0?(index<10?1:2):section!==3?2:foundation?[3,3,4,4][index]:[3,3,3,4,4,4,4,5,5,5][index];
   const code=mathPhrase(`${section===3?'结构':'练习'} · ${marks}分`,`${section===3?'Structured':'Practice'} · ${marks} ${marks===1?'mark':'marks'}`);
   const goal=mathPhrase(`第 ${index+1} 题`,`Question ${index+1}`);
   const val=Number(row.key);
   const candidates=[row.key,...(row.offsets||[]).map(String),...[1,-1,2,5,10].map(delta=>String(mathsRound(val+delta)))];
   const options=rotate([...new Set(candidates)].filter(v=>Number(v)>=0).slice(0,4),(set+index+1)%4);
   return {id:`${id}.${index+1}`,code,goal,text:row.text,key:row.key,why:row.why,extra:section===0?options.join('~'):'',marks};
  });
  translatedUnits.add(id);units.push({id,grade:'exam',strand:0,page:0,title,english,method,example,questions,form:letter.toLowerCase(),track,section});
 });
}
for(let formIndex=0;formIndex<3;formIndex++)for(const foundation of [false,true])buildMathMock(formIndex,foundation);
