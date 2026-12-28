const waterReference='https://www.moe.gov.sg/media/newsroom/news/speech/2026/851677b7-137d-44d9-a5b8-70dd7129490c.png';
const challenges=[
 {
  slug:'water-2022',past:true,topic:['水量与溢出','Volume and overflow'],title:['倒回去的水去了哪里？','Where did the water go?'],
  stem:['两个长方体水箱中，X 的内底是 20 cm × 15 cm，Y 的内底是 15 cm × 12 cm。起初 Y 的水深 14 cm，距箱口还有 8 cm。把 X 中原有水量的 1/5 倒进 Y，Y 刚好装满。随后把 Y 中的水全部倒回 X，有 120 cm³ 从 X 溢出。','Tank X has an internal base of 20 cm by 15 cm. Tank Y has an internal base of 15 cm by 12 cm. Initially the water in Y is 14 cm deep, with 8 cm of space above it. Moving one fifth of the water in X into Y just fills Y. All the water in Y is then poured into X, and 120 cm³ overflows.'],
  parts:[['X 起初有多少水？','What was the initial volume of water in X?','cm³','7200'],['X 的内部高度是多少？','What is the internal height of X?','cm','32']],
  hint:['第一次倒水时，Y 增加的不是它原有的水量，而是它原先空着的那一层。','On the first pour, the water added to Y fills the space that was empty, not the part that was already full.'],
  steps:[
   ['先算 Y 的空位：15 × 12 × 8 = 1440 cm³。这正好是 X 原有水量的 1/5，所以 (a) 是 1440 × 5 = 7200 cm³。','The empty layer in Y held 15 × 12 × 8 = 1440 cm³. This was one fifth of the initial water in X. For (a), multiply by 5 to get 7200 cm³.'],
   ['换看两个箱子的总水量。Y 原有 15 × 12 × 14 = 2520 cm³。第一次倒水没有损失，所以在溢出前总量仍是 7200 + 2520 = 9720 cm³。','Now consider both tanks together. Y began with 15 × 12 × 14 = 2520 cm³. Nothing was lost on the first pour, so the total before any overflow was 7200 + 2520 = 9720 cm³.'],
   ['最后 Y 已空，X 已满。减去真正流走的 120 cm³，X 的容量是 9600 cm³。用容量除以内底面积：(b) 9600 ÷ (20 × 15) = 32 cm。','At the end Y is empty and X is full. Subtract the 120 cm³ actually lost: X holds 9600 cm³. For (b), divide by its base area: 9600 ÷ (20 × 15) = 32 cm.']
  ],check:['逐箱验算：第一次倒水后 X 剩 5760 cm³，Y 装有 3960 cm³；两者相加再减 120，仍得 9600。不要把第一次倒出的水重复扣除。','Check tank by tank: after the first pour X holds 5760 cm³ and Y holds 3960 cm³. Add and subtract 120 to get 9600 again. Do not subtract the first transfer twice.']
 },
 {
  slug:'card-exchange',topic:['比与转移','Ratios and transfers'],title:['两次交换后的卡片','Two transfers, three collections'],
  stem:['起初，安和宝的卡片数之比是 5 : 3。安把自己卡片的 1/5 给辰，接着辰把 18 张给宝。最后安、宝、辰的卡片数之比是 8 : 9 : 7。没有人丢失或买入卡片。','At first, Ann and Ben have cards in the ratio 5 : 3. Ann gives one fifth of her cards to Chen. Chen then gives 18 cards to Ben. Their final numbers, in the order Ann, Ben, Chen, are in the ratio 8 : 9 : 7. No cards are lost or bought.'],
  parts:[['宝最后有多少张？','How many cards does Ben have at the end?','cards','54'],['辰起初有多少张？','How many cards did Chen have at first?','cards','48']],
  hint:['两次的“1 份”不一定一样大。先用安给完后留下的卡片，把两套份数对齐。','One share need not have the same size in the two ratios. Use what Ann keeps to match the scales.'],
  steps:[
   ['安原有 5 旧份，给出其中 1 份，留下 4 旧份。这等于最后的 8 新份，所以 1 旧份 = 2 新份。','Ann starts with 5 old shares and keeps 4. Those same cards are 8 final shares, so 1 old share equals 2 final shares.'],
   ['宝原有 3 旧份，即 6 新份。收到 18 张后变为 9 新份，因此 3 新份是 18 张，1 新份是 6 张。(a) 宝最后有 9 × 6 = 54 张。','Ben starts with 3 old shares, or 6 final shares. Receiving 18 cards takes him to 9 final shares. Three final shares are 18 cards, so each is 6. For (a), Ben finishes with 9 × 6 = 54 cards.'],
   ['辰最后有 7 × 6 = 42 张。倒推第二次交换，先加回给宝的 18 张；再减去安给他的 1 旧份，即 12 张。(b) 42 + 18 − 12 = 48 张。','Chen finishes with 7 × 6 = 42 cards. Reverse the second transfer by adding back 18, then undo the first by removing Ann’s one old share, worth 12. For (b), 42 + 18 − 12 = 48 cards.']
  ],check:['起初三人各有 60、36、48 张；交换后为 48、54、42 张。前后总数都是 144 张。','The starting counts are 60, 36 and 48. After both transfers they are 48, 54 and 42. Both totals are 144.']
 },
 {
  slug:'reading-groups',topic:['平均数与不变量','Averages and invariants'],title:['换组的三位读者','The three readers who switched groups'],
  stem:['每位读者都记录了昨天读的页数。甲组平均 18 页，乙组平均 26 页，全体平均 23 页。把乙组的三位读者连同各自的记录转入甲组后，甲组平均变成 20 页，乙组平均变成 25 页。没有人的页数被改动。','Every reader recorded yesterday’s page count. Group A averaged 18 pages, Group B averaged 26, and all readers together averaged 23. Three readers and their records moved from B to A. The new averages were 20 for A and 25 for B. Nobody’s page count changed.'],
  parts:[['两个组一共有多少人？','How many readers are there altogether?','readers','120'],['转组的三人平均各读了多少页？','How many pages did the three readers who moved read on average?','pages','50']],
  hint:['以 23 页为平衡点。甲组每人少读的页数，合计等于乙组每人多读的页数。转组前后都可以这样比较。','Use 23 pages as the balance point. A’s total shortfall equals B’s total excess, both before and after the move.'],
  steps:[
   ['转组前，甲每人比 23 少 5 页，乙每人比 23 多 3 页。要抵平，甲、乙人数比是 3 : 5，所以甲占全体的 3/8。','Before the move, A is 5 pages below 23 per reader and B is 3 above. To balance, the headcounts must be in the ratio 3 : 5, so A has 3/8 of all readers.'],
   ['总体平均没变。转组后甲每人少 3 页，乙每人多 2 页，人数比变成 2 : 3。甲增加的部分是 2/5 − 3/8 = 1/40，正好是 3 人。(a) 全体有 3 × 40 = 120 人。','The overall mean stays fixed. Now A is 3 below it and B is 2 above it, so the headcounts are in the ratio 2 : 3. A gains 2/5 − 3/8 = 1/40 of all readers. Those are the three movers, so (a) is 3 × 40 = 120 readers.'],
   ['甲原有 45 人，后来有 48 人。其总页数增加了 48 × 20 − 45 × 18 = 150 页，全是那三人的记录。(b) 平均 150 ÷ 3 = 50 页。','A goes from 45 readers to 48. Its page total rises by 48 × 20 − 45 × 18 = 150, all from the three readers who moved. Their mean for (b) is 150 ÷ 3 = 50 pages.']
  ],check:['从乙组核对：75 × 26 − 72 × 25 = 150 页。两个组的平均数都不能直接相加后除以二，因为人数不同。','Check using B: 75 × 26 − 72 × 25 = 150 pages. Do not average the group means directly: the groups have different sizes.']
 },
 {
  slug:'same-number',topic:['份数与质量差','Equal counts, unequal masses'],title:['天平上的两盒棋子','Two boxes on the balance'],
  stem:['两盒棋子的总颗数相同。白棋每颗 5 g，黑棋每颗 9 g。起初甲盒比乙盒重 64 g。甲把自己白棋的 1/4 给乙，同时乙把自己黑棋的 1/3 给甲。交换后两盒的总颗数仍相同，但甲比乙重了 144 g。','Boxes A and B contain the same number of counters. A white counter weighs 5 g and a black one 9 g. A is initially 64 g heavier than B. A sends one quarter of its white counters to B, while B sends one third of its black counters to A. The two boxes still have equal numbers of counters, but A is now 144 g heavier than B.'],
  parts:[['甲给乙多少颗白棋？','How many white counters does A send to B?','counters','10'],['两盒合计有多少颗棋子？','How many counters are in both boxes altogether?','counters','172']],
  hint:['交换前后两盒都一样多，说明两边送出的颗数相等。试想每边只送一颗，质量差会改变几克？','Equal counts before and after mean that the same number crossed each way. If just one counter went each way, how much would the mass difference change?'],
  steps:[
   ['每对交换使甲增重 9 − 5 = 4 g，同时乙减重 4 g，因此两盒的质量差增加 8 g，而不是 4 g。','One exchange makes A heavier by 9 − 5 = 4 g and B lighter by 4 g. The gap therefore grows by 8 g, not 4 g.'],
   ['质量差共增加 144 − 64 = 80 g，故 (a) 每边送出 80 ÷ 8 = 10 颗。起初甲有 10 × 4 = 40 颗白棋，乙有 10 × 3 = 30 颗黑棋。','The gap grows by 144 − 64 = 80 g. For (a), 80 ÷ 8 = 10 counters cross each way. A initially has 10 × 4 = 40 white counters; B has 10 × 3 = 30 black counters.'],
   ['起初颗数相同，若全是白棋，两盒会同重。每多一颗黑棋代替白棋就多 4 g，所以甲比乙多 64 ÷ 4 = 16 颗黑棋。甲有 46 黑、40 白，共 86 颗。(b) 两盒合计 172 颗。','With equal counts, two all-white boxes would weigh the same. Each extra black in place of a white adds 4 g. A initially has 64 ÷ 4 = 16 more blacks than B, hence 46 blacks and 40 whites, or 86 counters. For (b), double 86 to get 172.']
  ],check:['交换后甲有 56 黑、30 白，乙有 20 黑、66 白。相差 36 颗黑棋，质量正差 36 × 4 = 144 g。','Afterwards A has 56 black and 30 white; B has 20 black and 66 white. The difference of 36 black counters accounts for 36 × 4 = 144 g.']
 },
 {
  slug:'book-promotion',topic:['分组、折扣与最值','Grouping, discounts and a maximum'],title:['同一张书单，两种优惠','One booklist, two offers'],
  stem:['同款书每本 $12。甲店每满 4 本只收 3 本的钱，不足 4 本的部分按原价。乙店每本减价 20%，没有其他优惠。一张书单按 4 本分组后余 2 本，在甲店买比在乙店买便宜 $9.60。','Identical books cost $12 each. Shop A charges for only 3 books in every complete group of 4; leftover books cost full price. Shop B takes 20% off every book, with no other offer. A booklist leaves 2 books over when grouped in fours. Buying it at A costs $9.60 less than at B.'],
  parts:[['书单上原有多少本？','How many books are on the list?','books','26'],['下单前，预算从甲店原报价增加 $84。仍在甲店一次结账，最多能比原书单多买几本？','Before ordering, the budget increases by $84 above A’s original quote. In a single purchase at A, how many extra books beyond the original list can be bought at most?','books','10']],
  hint:['把完整的每组 4 本与最后 2 本分开比较。哪一家在余下的 2 本上反而更贵？','Compare each complete group of four separately from the two leftovers. Which shop is actually dearer for those two books?'],
  steps:[
   ['乙店单价 $12 × 80% = $9.60。每组 4 本在甲花 $36，在乙花 $38.40，甲每组省 $2.40；余下 2 本则是甲 $24、乙 $19.20，甲多花 $4.80。','B charges $12 × 80% = $9.60 a book. Four cost $36 at A and $38.40 at B, saving $2.40 at A. But the last two cost $24 at A and $19.20 at B: A loses $4.80 there.'],
   ['整组必须先省出 $9.60 + $4.80 = $14.40，才能得到题中的净优惠。共有 $14.40 ÷ $2.40 = 6 组。(a) 原有 6 × 4 + 2 = 26 本。','The complete groups must save $9.60 + $4.80 = $14.40 before accounting for the leftovers. That is 14.40 ÷ 2.40 = 6 groups. For (a), 6 × 4 + 2 = 26 books.'],
   ['甲店原报价是 6 × $36 + $24 = $240，新预算是 $324，正好可以买 9 组，即 36 本。第 37 本要另付 $12，已超预算。(b) 最多多买 36 − 26 = 10 本。','A’s original quote is 6 × $36 + $24 = $240. The new $324 budget buys exactly 9 complete groups, or 36 books. Book 37 costs another $12, over budget. For (b), the maximum extra is 36 − 26 = 10 books.']
  ],check:['乙店原报价 26 × $9.60 = $249.60，与甲店相差 $9.60。加购时按整张新书单分组，不把原来余下的两本锁定为原价。','B’s original price is 26 × $9.60 = $249.60, exactly $9.60 more. Regroup the whole new purchase; the two old leftovers are not permanently full-price books.']
 },
 {
  slug:'triangle-crossing',topic:['同高三角形','Triangles with a common height'],title:['交点把长方形分成了几份？','A crossing inside a rectangle'],figure:'triangle',
  stem:['长方形 ABCD 中，A、B、C、D 分别在左上、右上、右下、左下。E 在底边 DC 上，DE : EC = 1 : 2。连结 AC 和 BE，交于 X。三角形 BCX 的面积是 36 cm²。','ABCD is a rectangle with A at the top left, then B, C and D clockwise. E lies on DC with DE : EC = 1 : 2. The segments AC and BE meet at X. Triangle BCX has area 36 cm².'],
  parts:[['长方形 ABCD 的面积是多少？','What is the area of rectangle ABCD?','cm²','180'],['三角形 DEX 的面积是多少？','What is the area of triangle DEX?','cm²','12']],
  hint:['先比较整个 △ABE 和 △CBE。它们都以 BE 为底时，换成同一小段 BX 做底，会各自缩小相同的比例。','First compare the full triangles ABE and CBE. If each uses BE as its base, replacing BE by BX scales both areas by the same fraction.'],
  steps:[
   ['把 DC 看成 3 份，则 AB = 3 份，EC = 2 份。以 AB 和 EC 分别作底，△ABE 和 △CBE 的高都是长方形的高，所以面积比为 3 : 2。','Think of DC as 3 units: AB is 3 and EC is 2. Using AB and EC respectively as bases, triangles ABE and CBE both have the rectangle’s height. Their area ratio is 3 : 2.'],
   ['沿 BE 取同一段 BX。△ABX 占 △ABE 的 BX/BE，△CBX 也占 △CBE 的 BX/BE，因为对同一条底边直线，各自的高不变。因此 △ABX : △CBX 的面积比仍是 3 : 2，△ABX 的面积为 36 × 3/2 = 54 cm²。','Use the same segment BX of BE. ABX takes the fraction BX/BE of ABE, and CBX takes the same fraction of CBE: each keeps its own height to line BE. Thus their areas are still in the ratio 3 : 2, and ABX has area 36 × 3/2 = 54 cm².'],
   ['△ABC 被 BX 分为 54 和 36 两块，面积是 90 cm²。对角线 AC 平分长方形的面积，故 (a) 为 2 × 90 = 180 cm²。','BX splits triangle ABC into areas 54 and 36, giving 90 cm². Diagonal AC halves the rectangle, so (a) is 2 × 90 = 180 cm².'],
   ['△BCE 的底是 DC 的 2/3，高为长方形的高，所以面积是 180 × 2/3 ÷ 2 = 60 cm²。扣掉 △BCX，得 △ECX = 24 cm²。△DEX 与 △ECX 共用从 X 到 DC 的高，底边比 1 : 2，故 (b) 是 12 cm²。','BCE has two thirds of DC as base and the full rectangle height, so its area is 180 × 2/3 ÷ 2 = 60 cm². Remove BCX to get ECX = 24 cm². DEX and ECX share the height from X to DC and have bases in the ratio 1 : 2. Thus (b) is 12 cm².']
  ],check:['面积比 3 : 2 来自同高或同比缩小，不是因为图上某一段“看起来长一点”。横置、旋转或重新缩放图形都不影响答案。','The 3 : 2 ratio follows from equal heights and the same base fraction, not from measuring the drawing. Rotating or resizing the diagram does not change the answers.']
 },
 {
  slug:'bakery',topic:['分数与变化的整体','Fractions of changing wholes'],title:['面包架上的最后四分之一','The last quarter on the shelf'],
  stem:['一家面包店上午售出起初面包总数的 1/3，再多售 16 个。下午售出当时架上面包的 3/8。关店前，店主把 12 个面包赠给义工，这时架上刚好剩起初总数的 1/4。当天没有补货。','In the morning a bakery sells one third of its opening stock of buns, plus 16 more. In the afternoon it sells three eighths of what is then on the shelf. Before closing it gives 12 buns to volunteers. Exactly one quarter of the opening stock now remains. No buns are added.'],
  parts:[['起初有多少个面包？','How many buns were there at opening?','buns','132'],['实际售出的面包占起初总数的几分之几？用最简分数。','What fraction of the opening stock was sold, excluding donations? Give the fraction in simplest form.','','29/44']],
  hint:['先假想上午没有多售那 16 个。经过下午后，它们也不会全留下：只有 5/8 原本会留到架上。','Imagine the extra 16 had not been sold in the morning. They would not all survive the afternoon sale: only five eighths would still be on the shelf.'],
  steps:[
   ['若上午只卖原数的 1/3，下午卖完后将剩原数的 2/3 × 5/8 = 5/12。实际上午又卖了 16 个，所以到下午结束，实际余数比这个假想余数少 16 × 5/8 = 10 个。','Without the extra 16 sold in the morning, the shelf after the afternoon sale would hold 2/3 × 5/8 = 5/12 of the opening stock. Selling those 16 early reduces that hypothetical remainder by 16 × 5/8 = 10 buns.'],
   ['再扣掉赠出的 12 个，就剩原数的 1/4。因此原数的 5/12 − 1/4 = 1/6 对应 10 + 12 = 22 个。(a) 原有 22 × 6 = 132 个。','After also removing the 12 donated buns, one quarter remains. Hence 5/12 − 1/4 = 1/6 of the opening stock equals 10 + 12 = 22 buns. For (a), 22 × 6 = 132.'],
   ['未售出的包括架上 132 ÷ 4 = 33 个和赠出的 12 个。售出 132 − 33 − 12 = 87 个。(b) 87/132 的分子分母同除以 3，得 29/44。','The unsold buns are the 132 ÷ 4 = 33 still on the shelf and the 12 donated. So 132 − 33 − 12 = 87 were sold. For (b), divide both terms of 87/132 by 3 to obtain 29/44.']
  ],check:['正推：上午售 44 + 16 = 60 个，余 72；下午售 72 × 3/8 = 27 个，余 45；赠 12 个后余 33，与题意相符。','Run it forward: sell 44 + 16 = 60 in the morning, leaving 72. Sell 27 in the afternoon, leaving 45. Donate 12 and 33 remain, as required.'],exact:[1]
 },
 {
  slug:'equal-depths',topic:['等高水层与倒推','Equal water depths and reversal'],title:['水面齐平的那一刻','When the water levels match'],
  stem:['长方体水箱 A 的内底面积是 300 cm²，内部高 18 cm；水箱 B 的内底面积是 200 cm²，起初水深 10 cm。先从 A 倒水进 B，直到两箱水深相同，没有溢出。然后把 B 此时水量的 3/4 倒回 A，A 溢出 450 cm³。','Rectangular tank A has an internal base area of 300 cm² and an internal height of 18 cm. Tank B has an internal base area of 200 cm² and initially holds water 10 cm deep. Water is poured from A into B until both depths match, without overflow. Three quarters of the water then in B is poured back into A, causing 450 cm³ to overflow.'],
  parts:[['第一次从 A 倒进 B 的水量是多少？','How much water was poured from A into B the first time?','cm³','600'],['A 起初的水深是多少？','What was the initial depth of water in A?','cm','15']],
  hint:['设想齐平时的每 1 cm 水层。A 的一层与 B 的 3/4 层合计多少水？这些水相当于倒满 A 后再加上溢出量。','Picture each 1 cm layer at the matching depth. How much does one layer in A plus three quarters of one layer in B hold? Together they account for a full A and the overflow.'],
  steps:[
   ['A 最后装满，容量 300 × 18 = 5400 cm³。把溢出的水也算回去，齐平时 A 中的水加上当时 B 中水量的 3/4，共有 5400 + 450 = 5850 cm³。','A finishes full, holding 300 × 18 = 5400 cm³. Include the overflow: what A held at equal depth plus three quarters of what B held then totals 5400 + 450 = 5850 cm³.'],
   ['齐平时每 1 cm 共同水深对这 5850 cm³ 的贡献是 300 + 200 × 3/4 = 450 cm³。共同水深为 5850 ÷ 450 = 13 cm。','For every centimetre of equal depth, the contribution is 300 + 200 × 3/4 = 450 cm³. Thus the shared depth was 5850 ÷ 450 = 13 cm.'],
   ['B 从 10 cm 上升到 13 cm，所以 (a) 第一次得到 (13 − 10) × 200 = 600 cm³。齐平时 A 有 13 × 300 = 3900 cm³，加回倒出的 600 得 4500 cm³。(b) 起初深 4500 ÷ 300 = 15 cm。','B rose from 10 to 13 cm, so (a) it received (13 − 10) × 200 = 600 cm³. A held 13 × 300 = 3900 cm³ at equal depth. Add back the 600 it poured out to get 4500 cm³ initially. For (b), divide by 300 to get 15 cm.']
  ],check:['齐平时 B 有 2600 cm³，倒回 1950 cm³。A 当时只能再装 5400 − 3900 = 1500 cm³，恰好溢出 450 cm³。','At equal depth B held 2600 cm³ and returned 1950 cm³. A had room for 5400 − 3900 = 1500 cm³ more, so exactly 450 cm³ overflowed.']
 },
 {
  slug:'two-arcs',topic:['复合面积与弧长','Composite area and arcs'],title:['从两块空白反推正方形','Recover the square from two gaps'],figure:'arcs',
  stem:['在正方形 ABCD 内，分别以相对的顶点 A、C 为圆心，以正方形的边长为半径画四分之一圆。两个四分之一圆重叠的部分涂色。正方形内未涂色的两块合计 84 cm²。取 π = 22/7。','Inside square ABCD, draw two quarter circles centred at opposite corners A and C, each with radius equal to the side of the square. Shade the overlap. The two unshaded regions inside the square have a combined area of 84 cm². Use π = 22/7.'],
  parts:[['正方形的边长是多少？','What is the side length of the square?','cm','14'],['两块未涂色区域的周长相加是多少？','What is the sum of the perimeters of the two unshaded regions?','cm','100']],
  hint:['观察其中一块空白：它正好是“正方形减去一个四分之一圆”。先求这块占正方形面积的几分之几。','Look at just one gap: it is the square minus one quarter circle. What fraction of the square does that gap occupy?'],
  steps:[
   ['把正方形面积看作 1 份。半径就是边长，所以每个四分之一圆的面积是正方形的 π/4 = 11/14。一个圆覆盖不到的角落占 3/14。','Take the square’s area as one whole. Since the radius equals the side, each quarter circle occupies π/4 = 11/14 of that whole. The corner it misses occupies 3/14.'],
   ['两块空白不重叠，合占 6/14 = 3/7，对应 84 cm²。因此正方形面积为 84 ÷ 3/7 = 196 cm²。(a) 因为 14 × 14 = 196，边长是 14 cm。','The two gaps do not overlap. Together they occupy 6/14 = 3/7, worth 84 cm². The square’s area is 84 ÷ (3/7) = 196 cm². Since 14 × 14 = 196, (a) the side is 14 cm.'],
   ['沿两块空白各绕一圈：合起来经过正方形四条边和两段四分之一圆弧。直边共 56 cm，弧长共 2 × (2 × 22/7 × 14 ÷ 4) = 44 cm。(b) 总周长 56 + 44 = 100 cm。','Trace each gap once. In total you trace the four square sides and two quarter-circle arcs. The straight length is 56 cm. The arcs total 2 × (2 × 22/7 × 14 ÷ 4) = 44 cm. For (b), 56 + 44 = 100 cm.']
  ],check:['每块空白面积 196 − 154 = 42 cm²，每块周长 14 + 14 + 22 = 50 cm。只算两段弧得到的是涂色部分的周长，不是本题所求。','Each gap has area 196 − 154 = 42 cm² and perimeter 14 + 14 + 22 = 50 cm. Counting just the two arcs gives the shaded region’s perimeter, not the requested one.']
 },
 {
  slug:'draining-tank',topic:['单位率与容量','Rates and capacity'],title:['进水时也在排水','Filling a tank while it drains'],
  stem:['关上排水口时，仅用甲管注满空池要 24 分钟，仅用乙管要 36 分钟。排水口打开时每分钟排出 5 ℓ。某次从半满开始，两管和排水口同时打开，恰好 9 分钟注满。各管的流量恒定。','With the drain closed, pipe A alone fills an empty tank in 24 minutes and pipe B alone in 36 minutes. The open drain removes 5 ℓ per minute. Starting half full, the tank fills in exactly 9 minutes with both pipes and the drain open. All flow rates are constant.'],
  parts:[['水池的容量是多少升？','What is the tank’s capacity in litres?','ℓ','360'],['另一次从 1/3 满开始，只开乙管并打开排水口。到 3/4 满要几分钟？','On another occasion the tank starts one third full. Only pipe B and the drain are open. How many minutes does it take to reach three quarters full?','min','30']],
  hint:['先统一用“每分钟几分之一个池”表示速度。双管的注入率与实测净增加率之差，正是排水率。','Measure every rate in tanks per minute first. The difference between the combined inflow and the observed net gain is the drain rate.'],
  steps:[
   ['两管每分钟分别注入全池的 1/24 和 1/36，合计 5/72。实测 9 分钟只增加半池，所以净增加率是 1/2 ÷ 9 = 1/18 = 4/72 池/分钟。','The two pipes supply 1/24 and 1/36 of a tank per minute, or 5/72 together. The observed gain is only half a tank in 9 minutes: 1/18 = 4/72 tank per minute.'],
   ['排水口每分钟排掉 5/72 − 4/72 = 1/72 池，这就是 5 ℓ。故 (a) 全池为 5 × 72 = 360 ℓ。','The drain removes 5/72 − 4/72 = 1/72 of a tank per minute, which is 5 ℓ. For (a), the tank holds 5 × 72 = 360 ℓ.'],
   ['乙管每分钟注入 360 ÷ 36 = 10 ℓ，扣除排水后只净增 5 ℓ。水量需增加 360 × (3/4 − 1/3) = 150 ℓ。(b) 用时 150 ÷ 5 = 30 分钟。','B supplies 360 ÷ 36 = 10 ℓ/min, giving a net gain of only 5 ℓ/min after drainage. The required gain is 360 × (3/4 − 1/3) = 150 ℓ. For (b), the time is 150 ÷ 5 = 30 minutes.']
  ],check:['用升数检查第一次：甲每分钟 15 ℓ，乙 10 ℓ，排出 5 ℓ，9 分钟净增 (15 + 10 − 5) × 9 = 180 ℓ，正好半池。','Check the first fill in litres: A supplies 15 ℓ/min, B supplies 10 and the drain takes 5. The net gain in 9 minutes is (15 + 10 − 5) × 9 = 180 ℓ, exactly half a tank.']
 }
];
for(const problem of challenges){
 problem.id='challenge.'+problem.slug;
 englishText.set(...problem.title);
 englishText.set(...problem.topic);
}
const challengesBySlug=new Map(challenges.map(problem=>[problem.slug,problem]));
