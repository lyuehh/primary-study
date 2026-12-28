function elMc(prompt,options,why){return choice(prompt,options,0,why);}
function elRows(raw){return raw.trim().split('\n').map(line=>line.split('|'));}
function elChoices(raw){return elRows(raw).map(row=>elMc(...row));}
function elWritten(raw){return elRows(raw).map(row=>written(...row));}
function elGaps(raw){return elRows(raw).map(([answer,why],pos)=>shortAnswer(`Supply one word for [${pos+1}].`,answer,why));}
function addEnglishForm(form,data){
 const letter=form.toUpperCase();
 for(const foundation of [false,true]){
  const level=foundation?'foundation-exam':'exam',prefix=`${foundation?'fel':'el'}-${form}-`,writing=data.writing[foundation?1:0];
  const put=(id,title,paper,guide,material,tasks,config={})=>{
   const arranged=tasks.map((task,index)=>{
    if(task.kind!=='choice')return task;
    const shift=(index+id.length+(form==='b'?1:3))%task.options.length;
    return {...task,options:task.options.slice(shift).concat(task.options.slice(0,shift)),index:(task.index+task.options.length-shift)%task.options.length};
   });
   elPaper(level,prefix+id,`Form ${letter} · ${title}`,guide,material,arranged,paper,{form,...config});
  };
  put('write','Writing',1,'Complete both tasks in 70 minutes if practising under timed conditions. Plan for the stated audience and check tense, punctuation and paragraphing.',writing.brief,[written(...writing.short),written(...writing.long)],{figures:['',writing.picture],itemMarks:foundation?[9,16]:[14,36]});
  put('usage','Language in context',2,'Choose the option that fits the whole sentence. Each question is independent.','Read each sentence carefully. Pay attention to the time, the doer and the relationship between ideas.',foundation?[...data.grammar.slice(0,5),...data.punctuation,...data.vocab.slice(0,3)]:[...data.grammar,...data.vocab],{marks:1});
  if(!foundation)put('vcloze','Vocabulary cloze',2,'Read the whole passage before choosing each word.',data.vclozeText,data.vcloze,{marks:1});
  put('poster','Visual text',2,'Use the headings, dates and conditions on the notice. Distinguish a deadline from an event date.',data.poster,data.posterQs,{display:true,marks:1});
  if(foundation){
   put('form','Form filling',2,'Complete each field with the requested information.',data.formText,data.formRows.map(([prompt,answer,why])=>shortAnswer(prompt,answer,why)),{marks:1});
  }else put('grammar','Grammar cloze',2,'Use the word bank and the meaning of the whole passage.',data.grammarText,data.grammarGaps,{marks:1});
  const editRows=foundation?data.edit.slice(0,6):data.edit;
  put('edit','Edit the marked words',2,'Correct the word in square brackets. Do not change any other words.',editRows.map(([line],index)=>`${index+1}. ${line}`).join('\n'),editRows.map(([,answer,why],index)=>shortAnswer(`Write the corrected word for sentence ${index+1}.`,answer,why)),{marks:1});
  let passage=data.compText,gaps=data.compGaps;
  if(foundation){
   const retained=data.keep;
   passage=passage.replace(/\[(\d+)\]/g,(_,number)=>retained.includes(+number)?`[${retained.indexOf(+number)+1}]`:gaps[+number-1].answers[0]);
   gaps=retained.map((number,pos)=>({...gaps[number-1],prompt:`Complete gap [${pos+1}] with one suitable word.`}));
  }
  put('compcloze','Comprehension cloze',2,'Use one suitable word for each gap. Other sensible wording can be discussed with a teacher.',passage,gaps,{marks:1});
  put('synthesis','Synthesis and transformation',2,'Preserve the original facts, time and relationship between ideas.', 'These sentences are independent. Write a complete sentence for each task.',foundation?data.synthesis.slice(0,3):data.synthesis,{marks:foundation?1:2});
  put('reading',foundation?'Two passages':'Reading comprehension',2,'Use the text rather than general knowledge. Where asked, explain how a detail supports your inference.',foundation?data.fText:data.readText,foundation?data.fRead:data.readQs,foundation?{itemMarks:[1,2,1,2,1,2,1]}:{marks:2});
  const audioBlocks=foundation?[data.listening[0],data.listening[2],data.listening[3],data.listening[4]]:data.listening;
  audioBlocks.forEach((block,index)=>{
   const tasks=foundation&&[1,2].includes(index)?block.items.slice(0,4):block.items;
   put('listen-'+(index+1),`Listening ${index+1}: ${block.title}`,3,'Preview the questions, then have the script read twice. Keep the transcript closed until you have answered.',block.script,tasks,{listen:true,order:index+1,marks:1,board:block.board});
  });
  put('oral','Oral communication',4,'Read the passage aloud, then discuss the separate picture stimulus. The drawing is an original substitute for an exam photograph.',foundation?data.oral.easy:data.oral.text,[
   written('Read aloud. Record one change you made after hearing a partner’s feedback.',data.oral.model,'Check pronunciation, phrasing and expression. Read at a pace a listener can follow.'),
   written(...data.oral.conversation)
  ],{figures:['',data.oral.picture],itemMarks:foundation?[8,12]:[15,25]});
 }
}
addEnglishForm('b',{
 writing:[
  {brief:'School garden open day • Tuesday, 2–4 pm • Families enter by the side gate • Three pupils guided each group • Two visitors missed the last stop because the arrows ended early • Next time add a sign at the fork.',picture:'repair-cues',
   short:['Write a report for the teacher in charge. Include the date or day and time, entry point, how groups were guided, the difficulty and one improvement. Explain how the improvement would help.','On Tuesday the school garden welcomed families from 2 to 4 pm at the side gate. Three pupils guided each group. Two visitors missed the last stop because the arrows ended before the fork. I recommend placing a sign at the fork so that anyone who falls behind can still find the final stop.','Write as someone reporting what happened. Keep the observed problem separate from your proposed solution.'],
   long:['Write at least 150 words about “A small change”. Use at least one picture: a peg, a clock or a folding screen.','On Saturday I was put in charge of the display of drawings. I had one instruction: keep the drawings in order until the visitors arrived. I laid them carefully on a table in the courtyard and stepped back to check the row.\nA breeze lifted the first corner. By the time I caught it, two more drawings had landed on the grass. My first idea was to ask for another table inside. Then I saw the washing line beside the caretaker’s room and remembered the packet of wooden pegs in our craft box. I asked permission to tie a cord between the two display stands. Instead of lying flat, each drawing could hang from the cord.\nThe first visitor was a little girl. She walked along the line slowly, stopping under a picture of a kite. On the table it would have been above her head. She pointed at a tiny person holding the string, a detail that even I had missed. I had changed the display to keep the paper still. I had not expected the change to give somebody a better view.','The peg helps solve a concrete problem and has an unexpected benefit. Check that the title fits the whole story, not just the first paragraph.']},
  {brief:'NOTICE • Family garden walk • Tuesday at 2 pm • Meet at the side gate • Bring water • Book at the office on Monday • You may invite one friend.',picture:'lost-story',
   short:['Invite a friend by email. Include the activity, day, time, place, what to bring and how to book. Add a reason to come.','Hi Pam, would you like to join me on the family garden walk on Tuesday at 2 pm? Meet me at the side gate and bring some water. We can book at the office on Monday. I hope we can spot the fruit trees together. Let me know! Lee','Use the final arrangements from the notice and speak directly to the friend.'],
   long:['Use the picture sequence: a cap on a hook, an empty hook, a child holding up a cap. Write a story of at least 120 words and provide an ending.','I hung my new cap on the hook outside the music room. It had a silver star on the front and my initials on the inside. When I came out of class the hook was empty. I looked under the bench and inside my bag, but the cap was not there.\nJust then a younger boy ran towards me holding a cap above his head. He had taken it by mistake because his own cap also had a star. When he tried it on, it slipped down over his eyes. He checked the label and realised what he had done.\nWe walked back together and found his smaller cap on the next hook. I thanked him for coming back so quickly. Now I look at the label before I take anything home, even when I am sure it is mine.','The pictures form a sequence. Explain the misunderstanding and how it was resolved without inventing a thief.']}
 ],
 grammar:elChoices(`
The row of hooks ___ beside the door.|is~are~have~were being|The singular head noun is row.
We ___ the rope when the bell rang.|were measuring~measure~will measure~have measured|The action was in progress when another past event interrupted it.
Please return this card to ___.|us~we~our~ours|The preposition “to” takes an object pronoun.
Mei has lived here ___ January.|since~for~during six~while|January is a starting point, not a duration.
The boy ___ cap was missing waited by the gate.|whose~who~whom~which|Whose links a person with the thing belonging to him.
No sooner had the visitor arrived ___ the talk began.|than~then~when~as|The paired construction is “no sooner ... than”.
There is very ___ ink left in the bottle.|little~few~many~several|Ink is an uncountable noun here.
Had I seen the label, I ___ the box there yesterday.|would have left~will leave~am leaving~have left|The inverted if-clause describes an unreal past condition.
Neither the sign nor the maps ___ legible in yesterday’s rain.|were~was~is~has been|The nearer subject maps is plural and the time is past.
This is the very path along ___ the runners returned.|which~whose~whom~what|The relative pronoun refers to a path and follows a preposition.
`),punctuation:elChoices(`
Which punctuation mark completes the direct question “Where did you find it”?|?~!~;~:|A direct question normally ends with a question mark.
Which phrase means the room belonging to the teachers together?|the teachers’ room~the teacher’s room~the teachers room~the teachers’s room|Add an apostrophe after the plural noun ending in s.
`),vocab:elChoices(`
She managed to ___ a glimpse of the departing bus.|catch~hold~pull~lay|The usual expression is “catch a glimpse”.
A path described as steep has a sharp ___.|slope~colour~sound~smell|Steep describes the angle of an incline.
The tiny print was barely ___.|legible~audible~edible~portable|Legible means clear enough to read.
He did not throw the fragile cup down; he ___ it into the box.|lowered~flung~hurled~kicked|Lowered describes controlled downward movement.
The caretaker was reluctant to discard the board. She was ___.|unwilling~delighted~ordered~unable to see|Reluctance is unwillingness, not physical inability.
`),vclozeText:'A knot had worked [1] during the walk. The water bottle began to [2] against the frame. Alia stopped to [3] the strap. She gave it a [4] pull to check the knot. Only when the bottle stayed still did she [5] the journey.',
 vcloze:elChoices(`
[1] The knot had worked ___.|loose~deep~sharp~rough|The bottle was no longer secure.
[2] The bottle began to ___ against the frame.|knock~whisper~melt~gaze|A loose bottle can swing and strike the frame.
[3] Alia stopped to ___ the strap.|tighten~count~pour~sprinkle|The strap needed to hold the bottle securely again.
[4] She gave it a ___ pull.|firm~distant~faded~hollow|A firm pull tests the knot.
[5] She could now ___ the journey.|resume~refuse~repair~return to its owner|Resume means continue after stopping.
`),poster:'POSTCARD MORNING\nSaturday 16 May • 9:30–11:00 • Room 3\nChoose one print from the display. Make a postcard for a neighbour. Paper and stamps supplied; bring a pen. Reserve a seat at the desk by 13 May. The lift beside Room 1 serves Room 3.',
 posterQs:elChoices(`
What will a visitor make?|A postcard~A lift sign~A display desk~A postage stamp|The activity, not the items supplied, is the postcard.
Which date is the last day to reserve?|13 May~16 May~11 May~9 May|Booking closes before the event.
What must the visitor bring?|A pen~A stamp~Paper~A desk|Paper and stamps are supplied.
Where does the activity take place?|Room 3~Room 1~Inside the lift~At the booking desk|The lift is beside Room 1; the session is in Room 3.
Which reader particularly needs the lift information?|Someone avoiding stairs~Someone selecting ink~Someone posting the card~Someone choosing a stamp|It describes a route to the room, not a writing requirement.
`),formText:'Applicant: Lina Goh • Class 6K • Requested activity: Postcard Morning. She will bring a pen.',
 formRows:[['Applicant’s full name','Lina Goh','Include both parts.'],['Class','6K~6 K','Give the class, not the room.'],['Activity name','Postcard Morning','Copy the event name.']],
 grammarText:'Bank: who, had, into, on, which, were, their, after, because, beside, since, whom, unless, during, at.\nThe helpers [1] organised the walk [2] marked the route before dawn. They put pencils [3] a tin and left it [4] the counter. The map, [5] included a new path, was easy to read. Two families [6] waiting. They checked [7] tickets. They set off [8] the guide had finished speaking. One child stayed close [9] she was nervous. Her father walked [10] her.',
 grammarGaps:elGaps(`who|The pronoun is the subject of organised.\nhad|Past perfect places marking before the later event.\ninto|The pencils move inside the tin.\non|The tin rests on the counter surface.\nwhich|The extra clause describes the map.\nwere|Two families is plural and the story is in the past.\ntheir|A possessive determiner is needed before tickets.\nafter|The talk finishes first.\nbecause~since|Her nervousness explains the action.\nbeside|This means at her side.`),
 edit:elRows(`
Yesterday I [bring] the list.|brought|Use the irregular past tense.
Each desk [have] a number on it today.|has|Each desk is singular.
The pupils [was] already inside.|were|Pupils is plural.
He used a [ruller] to draw a line.|ruler|Ruler has one l.
The lift was [oposite] the stairs.|opposite|Double p in opposite.
I sent a [mesage] to Mum.|message|Double s in message.
We moved the crate [careful].|carefully|Use an adverb to describe moving.
The paint [dry] completely last night.|dried|Change y to i before adding -ed.
The room was [brighterr] than before.|brighter|The comparative ends in -er.
They [planed] the activity well in advance.|planned|Double n in the past tense of plan.
`),compText:'A folded card fell [1] of my pocket. The wind blew it [2] a bench. I knelt [3] and reached for it, but my fingers were [4] short to touch it. A passer-by offered [5] help. She took a long ruler [6] her bag and pushed the card towards [7]. I thanked her [8] stopping. The card was damp, [9] the address was still clear. I put it [10] two dry sheets of paper to keep it flat. When I got [11], I placed a book on [12] of the sheets. An hour [13], the card was dry enough to read. I copied the address [14] my notebook so that I would not [15] it again.',
 compGaps:elGaps(`out|Fall out of a pocket.\nunder~beneath|The card is out of reach below the bench.\ndown|Kneel down to reach the ground.\ntoo|Too short to touch expresses insufficiency.\nto|Offer to help.\nfrom|The bag is the source.\nme|The narrator receives the card.\nfor|Thank someone for doing something.\nbut~yet|The address remains clear despite the dampness.\nbetween|Two sheets surround it.\nhome|The narrator reaches home.\ntop|On top of the sheets.\nlater|This marks elapsed time.\ninto~in|The notebook is the destination.\nlose~misplace|A written copy makes losing the information less likely.`),keep:[5,8,12],
 synthesis:elWritten(`
Join with “because”: The queue moved quickly. Both counters were open.|The queue moved quickly because both counters were open.|Preserve cause and result.
Use “while”: I read the map. My brother held the torch at the same time.|I read the map while my brother held the torch.|Keep both doers and the overlap.
Use “but”: The path was long. The path was level.|The path was long but level.|Keep both features.
Begin “Only after”: I noticed my mistake only after I checked the number.|Only after I checked the number did I notice my mistake.|Invert did and I, and use the base verb notice.
Begin with “The letter”: Somebody had already sealed the letter.|The letter had already been sealed.|Keep the past perfect and use the passive.
`),readText:'At the end of the path stood two posts. One had a bright arrow on it. The other carried only the pale outline of an arrow that had fallen off. I was about to paint over the outline when a runner called out, “Leave that until I come back!”\nI waited. Ten minutes later she returned with an old photograph of a turning race. The arrow in the photograph pointed to the bridge; the bright arrow on the other post pointed to the hall. “They were never meant to say the same thing,” she said. I had assumed that both signs belonged to the walking trail.\nI fetched a new board. Instead of covering either post, I wrote two labels: “Race route — bridge” and “Visitors — hall”. We tested them on a family who had just arrived. The parents went to the hall; their daughter stopped to ask about the race. By the time I put my brush away, the runner was telling her why the old course crossed the bridge twice.',
 readQs:elWritten(`
What two things did the writer see on the posts?|A bright arrow and the pale outline left by a missing arrow.|Identify the remaining mark, not a second intact arrow.
What was the writer about to do?|Paint over the pale outline.|This was the plan before the runner called out.
Why did the runner leave and then return?|She went to fetch an old photograph that could explain the mark.|Connect the object with its purpose.
Where had the missing arrow pointed?|Towards the bridge.|Read the direction in the photograph, not the bright sign.
What mistaken assumption did the writer make?|That both signs were for the walking trail and served the same purpose.|The evidence showed two different routes.
Why was the photograph better than a guess?|It showed the old arrow in its earlier context, with a direction connected to the race.|Explain what evidence it provided.
Give two details included in the new labels.|They named the type of route or user, and the destination for each.|The labels do more than show arrows.
Why test the signs on a newly arrived family?|New visitors could show whether the labels made sense without prior knowledge.|Relate the test group to the signs’ intended readers.
How did the daughter react differently from her parents?|They followed the visitor route to the hall; she stopped to ask about the race.|Compare both outcomes.
What does the ending suggest about keeping part of the old route visible?|It helped someone discover a local story as well as finding a direction. The runner could now explain the course to the girl.|Support the inference with the final conversation.
`),fText:'Passage A: Dan saw a pale mark on a signpost. He was ready to paint it over. A runner showed him a photograph. The mark had once been an arrow pointing to an old race route.\nPassage B: Notice to visitors — Follow the blue arrow to the hall. If you want to see the old bridge, ask at the map desk before four. The desk is closed on Monday.',
 fRead:[shortAnswer('A: What did Dan see on a signpost?','a pale mark~pale mark~a mark','The mark was left by an arrow.'),written('A: What did Dan plan to do, and what changed his mind?','He planned to paint over the mark. The runner’s photograph showed that it was part of an old route.','Include his first plan and the new information.'),shortAnswer('A: Who showed him the photograph?','a runner~runner~the runner','The runner brings the evidence.'),written('A: Why might it be worth keeping the mark?','It shows where the race route used to go and could help explain the route’s history.','Link the mark to the former arrow.'),shortAnswer('B: What colour is the arrow to the hall?','blue','The notice specifies blue.'),written('B: Tell a friend how to find out about the bridge.','Ask at the map desk before four on a day when it is open, not Monday.','Include the place and relevant time or day restriction.'),shortAnswer('B: On which day is the desk closed?','Monday','The last sentence gives the day.')],
 listening:[
 {title:'The three counters',board:[['Counter','Left · P','Middle · Q','Right · R'],['Item','Maps','Tickets','Bottles']],script:'Start at the tickets counter in the middle. Show your ticket at the maps counter next. Only after collecting your map should you collect your bottle. If you have your own bottle, leave from the maps counter instead.',items:elChoices(`Where do you start?|Q~P~R|Tickets are at Q.\nWhere do you show your ticket next?|P~Q~R|The maps counter is P.\nWhere are bottles collected?|R~P~Q|Bottles are at the right-hand counter.\nWhich route fits a visitor with a bottle already?|Q to P, then leave~P to R to Q~R straight to P|The visitor still needs a ticket and map but skips R.`)},
 {title:'Workshop board',board:[['Slot','Time','Task'],['1','9:00','Drawing'],['2','10:00','Cutting'],['3','11:00','Printing']],script:'Jas can only come after half past nine and must leave before eleven. Dev wants to use ink to print a pattern. Noor wants to draw before the other groups start.',items:elChoices(`Which slot can Jas start?|2~1~3|Only ten lies in the available window.\nWhich slot fits Dev?|3~2~1|Printing is at eleven.\nWho should choose slot 1?|Noor~Jas~Dev|The earliest session is drawing.`)},
 {title:'The key in the cup',script:'I left the cupboard key in a cup, not because the cup was empty but because the hook had broken. At lunch I saw the cup beside the sink. Before anyone washed it, I lifted it and heard a faint rattle. The key slid out. I pinned a note beside the broken hook and gave the key to the caretaker until the hook could be replaced.',items:elChoices(`Why use a cup?|The hook was broken.~The key was dirty.~There was no cupboard.|The broken hook made a temporary place necessary.\nWhere was the cup at lunch?|By the sink~In a drawer~On the hook|The location had changed.\nWhat sound helped the speaker?|A rattle~A bell~A shout|The key moved inside the cup.\nWho received the key?|The caretaker~A visitor~The cleaner’s son|The caretaker kept it temporarily.\nWhy put a note by the hook?|To explain where the key had gone~To advertise cups~To cancel lunch|People looking in the usual place needed an explanation.`)},
 {title:'An umbrella review',script:'The loan umbrellas at the gate were a welcome sight on Friday. Mine opened easily, but its number was hard to read. I wrote it on my slip before walking home. On Monday the gate was crowded, so I returned it at the side office instead. I would borrow one again, though I hope the numbers will be printed larger.',items:elChoices(`How did the speaker feel on seeing the umbrellas?|Relieved~Angry~Bored|They were a welcome sight.\nWhat was difficult?|Reading the number~Opening the umbrella~Finding the gate on Friday|The number was hard to read.\nWhen was it returned?|Monday~Friday morning~Sunday|The speaker describes the Monday return.\nWhere was it returned?|Side office~Main gate~At home|The crowd led to an alternative return point.\nWhich improvement is requested?|Larger numbers~A smaller gate~Heavier umbrellas|The closing suggestion concerns print size.`)},
 {title:'A short announcement',script:'Tomorrow’s story walk still begins at eight. Because the lower path is damp, gather at the upper gate instead. Bring your name card; the helpers already have copies of the story.',items:elChoices(`What stays the same?|The start time~The gate~The condition of the path|“Still” signals no time change.\nWhere should pupils gather?|Upper gate~Lower path~Story room|The wet path prompted a change.\nWhat should pupils bring?|Name cards~Story copies~Floor cloths|The helpers supply the story.`)}
 ],oral:{text:'You are thanking guests at the end of a drawing exhibition. Thank you for looking so closely at our work. Before you leave, choose one drawing and tell its artist what you noticed. A small detail in your comment might give someone a big idea for the next picture.',easy:'A boat appeared beyond the bend. Tess leaned forward to see its name. The letters were tiny, but a red flag at the front was easy to spot.',model:'I paused at the full stops and gave the key words enough time to be heard without shouting.',picture:'lost-story',conversation:['Look at the lost-item pictures. If you found an object that looked like yours, what would you check? Describe a similar situation or a possible next step.','I would check a label and describe the item to the office rather than assuming it was mine. Two children can own caps of the same colour.','Use a visible clue, distinguish inference from fact and respond to a follow-up question.']}
});
