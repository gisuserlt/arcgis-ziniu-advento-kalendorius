export default async function install(app) {
 const mount = app.getMount('quiz-calendar');
 const questions = app.config.questions.map(q => q.question === 'Kokia pagrindinio žemėlapio (basemap) paskirtis?' ? {...q, question: 'Kokia pagrindo žemėlapio paskirtis?'} : q);
 const chosen = Array(questions.length).fill(null);
 let active = 0;
 // Užuominos saugomos vietiniu tekstu be interneto šaltinių nuorodų. Raidžių tvarka nepakeista.
 const clueOrder = [8,1,5,4,9,2,7,0,6,3];
 const clues = clueOrder.map((index,position)=>({...app.config.clues[index],title:app.config.clues[index].title.replace(/^\d+/,String(position+1))}));
 const total = questions.length;
 app.assert(clues.length===total && clues.map(c=>c.city.charAt(0)).sort().join('')===[...app.config.finalWord].sort().join(''),'Miestų raidės turi sudaryti slapto žodžio anagramą.');
 const citySolved=Array(total).fill(false);
 const cityDraft=Array(total).fill('');
 const normalizeCity=value=>String(value||'').trim().toLocaleLowerCase('lt').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');
 const solved = i => chosen[i] === questions[i].correct;
 const unlocked = i => true;
 const listeners = [];
 const el = (tag, text, cls) => { const n = document.createElement(tag); if(text) n.textContent = text; if(cls) n.className = cls; return n; };
 const on = (n, event, fn) => { n.addEventListener(event, fn); listeners.push(() => n.removeEventListener(event, fn)); };
 const style = el('style');
 style.textContent = `
 #advent-quiz { color:var(--app-text); padding:4px 0 24px; }
 #advent-quiz .intro { margin:0 0 20px; font-size:17px; color:var(--app-text-muted); }
 #advent-quiz .board { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:12px; padding:12px; border:1px solid var(--app-border); border-radius:18px; background:var(--app-surface-raised); }
 #advent-quiz .door { grid-column:span 2; min-width:0; width:100%; height:205px; --calcite-color-brand:var(--door-color); --calcite-color-brand-hover:var(--door-color); --calcite-color-brand-press:var(--door-color); --calcite-color-text-inverse:var(--calcite-color-foreground-1); --calcite-button-corner-radius:4px; }
 #advent-quiz .door:nth-child(n+4) { grid-column:span 3; }
 #advent-quiz .door:hover { filter:brightness(1.09); }
 #advent-quiz .door-content { display:flex; align-items:center; justify-content:space-between; gap:16px; width:100%; min-width:0; }
 #advent-quiz .number { display:block; font-size:64px; font-weight:800; line-height:1; text-align:left; }
 #advent-quiz .door-status { display:block; font-size:13px; margin-top:14px; }
 #advent-quiz svg { width:80px; height:100px; flex-shrink:0; opacity:.85; }
 #advent-quiz .bottom { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:16px; margin:20px 4px 0; }
 #advent-quiz .progress { margin:0; font-size:16px; font-weight:600; }
 #advent-quiz dialog { box-sizing:border-box; width:min(600px,calc(100% - 32px)); max-height:calc(100dvh - 40px); padding:28px; border:1px solid var(--app-border); border-radius:18px; background:var(--app-surface-raised); color:var(--app-text); overflow:auto; }
 #advent-quiz dialog::backdrop { background:color-mix(in srgb,var(--app-text) 65%,transparent); backdrop-filter:blur(4px); }
 #advent-quiz .dialog-top { display:flex; align-items:center; justify-content:space-between; gap:12px; }
 #advent-quiz .eyebrow { color:var(--app-accent); font-weight:700; font-size:13px; letter-spacing:.06em; text-transform:uppercase; }
 #advent-quiz h2 { font-size:24px; line-height:1.35; margin:20px 0; }
 #advent-quiz .answers { display:grid; gap:10px; }
 #advent-quiz .answer { width:100%; }
 #advent-quiz .answer-text { display:block; width:100%; white-space:normal; text-align:left; line-height:1.5; padding:6px 0; }
 #advent-quiz .feedback { margin:18px 0 0; line-height:1.6; padding:14px; border-radius:8px; background:var(--app-surface); }
 #advent-quiz .feedback:empty { display:none; }
 #advent-quiz .dialog-footer { display:flex; justify-content:flex-end; margin-top:20px; }
 @media(max-width:620px) { #advent-quiz .board {grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px;} #advent-quiz .door,#advent-quiz .door:nth-child(n+4) {grid-column:span 1;height:165px;} #advent-quiz .door:last-child {grid-column:span 2;} #advent-quiz .number {font-size:46px;} #advent-quiz svg {width:52px;height:72px;} #advent-quiz dialog {padding:20px;} }
 `;
 style.textContent += `
 #advent-quiz .board { max-width:790px; margin:auto; padding:18px; gap:18px; border-radius:3px; background:color-mix(in srgb,var(--app-series-1) 45%,var(--app-series-3)); border-color:var(--app-series-1); }
 #advent-quiz .door,#advent-quiz .door:nth-child(n+4) { position:relative; grid-column:span 2; height:auto; aspect-ratio:1; --calcite-button-background-color:var(--door-color); --calcite-button-border-color:transparent; --calcite-button-text-color:var(--app-series-5); --calcite-color-text-inverse:var(--app-series-5); --calcite-button-corner-radius:0px; --calcite-button-padding-inline:0px; --calcite-button-padding-block:0px; box-shadow:0 2px 3px color-mix(in srgb,var(--app-series-5) 15%,transparent); transition:transform .18s ease; }
 #advent-quiz .door:nth-child(4) {grid-column:2 / span 2;} #advent-quiz .door:nth-child(5) {grid-column:4 / span 2;}
 #advent-quiz .door::after {content:'';position:absolute;inset:7px;border:1px dashed var(--app-series-8);pointer-events:none;opacity:.9;}
 #advent-quiz .door:hover {filter:none;transform:translateY(-3px);}
 #advent-quiz .door-content {position:absolute;inset:0;display:block;width:100%;height:100%;color:var(--app-series-5);}
 #advent-quiz .door-content>span {position:absolute;inset:0;z-index:1;pointer-events:none;}
 #advent-quiz .number {position:absolute;left:16px;top:10px;font-family:'Segoe Print','Bradley Hand',Georgia,serif;font-style:italic;font-weight:400;font-size:38px;transform:rotate(-8deg);}
 #advent-quiz .door:nth-child(even) .number {left:auto;right:18px;transform:rotate(6deg);}
 #advent-quiz .door-status {position:absolute;bottom:13px;left:0;width:100%;margin:0;font-size:11px;font-weight:600;letter-spacing:.05em;}
 #advent-quiz svg {display:block;width:100%;height:100%;opacity:1;}
 #advent-quiz .bottom {max-width:824px;margin:20px auto 0;}
 @media(max-width:620px) {#advent-quiz .board {grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:12px;} #advent-quiz .door,#advent-quiz .door:nth-child(n+4) {grid-column:auto;height:auto;} #advent-quiz .door:last-child {grid-column:1 / span 2;width:calc(50% - 6px);justify-self:center;} #advent-quiz .number{font-size:30px;} #advent-quiz .door-status{font-size:10px;} }
 @media(prefers-reduced-motion:reduce){#advent-quiz .door{transition:none;}}
 `;
 style.textContent += `
 #advent-quiz .board {max-width:100%;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;padding:14px;container-type:inline-size;}
 #advent-quiz .board .door {grid-column:auto;width:100%;height:auto;aspect-ratio:1;justify-self:stretch;}
 #advent-quiz .bottom {max-width:none;}
 #advent-quiz #quiz-word-letters {display:flex;flex-wrap:wrap;gap:8px;letter-spacing:normal!important;}
 #advent-quiz .letter-slot {display:inline-flex;align-items:center;justify-content:center;min-width:32px;min-height:40px;padding:3px;border-bottom:2px solid var(--app-accent);font-size:24px;}
 @container(max-width:740px) {#advent-quiz .door .number {font-size:28px;top:10px;} #advent-quiz .door .door-status {font-size:10px;letter-spacing:0;bottom:11px;}}
 @media(max-width:850px) {#advent-quiz .board {grid-template-columns:repeat(3,minmax(0,1fr));}}
 @media(max-width:620px) {#advent-quiz .board {grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:12px;} #advent-quiz .board .door {grid-column:auto;width:100%;height:auto;justify-self:stretch;}}
 `;
 style.textContent += `
 #advent-quiz .board .door .door-content svg {height:calc(100% - 36px);width:100%;}
 #advent-quiz .board .door .door-status {bottom:8px;left:10px;width:calc(100% - 20px);height:26px;display:flex;align-items:center;justify-content:center;margin:0;line-height:1.15;white-space:normal;overflow-wrap:anywhere;}
 `;
 style.textContent += `
 #advent-quiz .board {box-sizing:border-box;width:100%;max-width:800px;aspect-ratio:1;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr));grid-template-areas:'one one two three' 'one one four three' 'five six seven seven' 'eight nine ten ten';gap:12px;padding:12px;}
 #advent-quiz .board .door {min-height:0;min-width:0;width:100%;height:100%;aspect-ratio:auto;}
 #advent-quiz .board [data-question='0'] {grid-area:one;}
 #advent-quiz .board [data-question='1'] {grid-area:two;}
 #advent-quiz .board [data-question='2'] {grid-area:three;}
 #advent-quiz .board [data-question='3'] {grid-area:four;}
 #advent-quiz .board [data-question='4'] {grid-area:five;}
 #advent-quiz .board [data-question='5'] {grid-area:six;}
 #advent-quiz .board [data-question='6'] {grid-area:seven;}
 #advent-quiz .board [data-question='7'] {grid-area:eight;}
 #advent-quiz .board [data-question='8'] {grid-area:nine;}
 #advent-quiz .board [data-question='9'] {grid-area:ten;}
 #advent-quiz .bottom {max-width:800px;}
 @media(max-width:620px){#advent-quiz .board {gap:6px;padding:6px;} #advent-quiz .board .door::after {inset:4px;} #advent-quiz .board .door .number {font-size:22px;top:6px;left:8px;} #advent-quiz .board .door:nth-child(even) .number {left:auto;right:8px;} #advent-quiz .board .door .door-status {font-size:9px;line-height:1.1;bottom:5px;left:5px;width:calc(100% - 10px);height:28px;} #advent-quiz .board .door .door-content svg {height:calc(100% - 34px);} }
 `;
 style.textContent += `#advent-quiz .board .door .door-status {font-size:13px;} @media(max-width:620px){#advent-quiz .board .door .door-status {font-size:11px;}}`;
 const root=el('div',null); root.id='advent-quiz'; root.lang='lt';
 const intro=el('p','Įmink 10 Lietuvos miestų mįslių! Teisingai atsakyk į ArcGIS klausimus, perskaityk užuominas ir įrašyk miestą. Surink miestų pirmąsias raides ir jas sudėliok taip, kad gautum lietuvišką žodį, susijusį su žemėlapiais. Kortelių tvarka žodžio neatskleidžia.','intro');
 style.textContent += `#advent-quiz .door[data-locked="true"] {filter:saturate(.4);opacity:.7;} #advent-quiz .clue {margin-top:18px;padding:18px;border:1px dashed var(--app-accent);border-radius:10px;background:var(--app-surface);line-height:1.6;} #advent-quiz .clue h3 {margin:0 0 8px;font-size:18px;color:var(--app-accent);} #advent-quiz .clue p {margin:8px 0;} #advent-quiz .dialog-footer {gap:10px;flex-wrap:wrap;} #advent-quiz [hidden] {display:none!important;}`;
 const board=el('div',null,'board'); board.setAttribute('aria-label','ArcGIS klausimų kalendorius');
 const bottom=el('div',null,'bottom'); const progress=el('p',null,'progress'); progress.setAttribute('aria-live','polite');
 const reset=el('calcite-button'); reset.id='quiz-reset'; reset.appearance='solid'; reset.scale='l'; reset.style.width='min(100%, 320px)'; const submitLabel=el('span','Pateikti atsakymą'); submitLabel.style.fontWeight='700'; submitLabel.style.fontSize='18px'; reset.append(submitLabel);
 bottom.append(reset); bottom.style.justifyContent='center';  reset.style.setProperty('--calcite-button-background-color','var(--app-series-5)'); reset.style.setProperty('--calcite-button-border-color','var(--app-series-5)'); reset.style.setProperty('--calcite-button-text-color','var(--app-series-8)'); reset.style.setProperty('--calcite-button-corner-radius','6px');
 const wordPanel=el('section',null,'clue');wordPanel.id='quiz-word-panel';wordPanel.setAttribute('aria-label','Miestų raidžių grandinėlė');
 const wordTitle=el('h3','Slaptas žodis');const wordLetters=el('p');wordLetters.id='quiz-word-letters';wordLetters.setAttribute('aria-live','polite');wordLetters.style.letterSpacing='.35em';wordLetters.style.fontSize='28px';wordLetters.style.fontWeight='700';
 const wordResult=el('p');wordResult.id='quiz-word-result';wordResult.setAttribute('aria-live','polite');wordPanel.append(wordTitle,wordLetters,wordResult);
 const dialog=el('dialog'); dialog.id='quiz-dialog'; dialog.setAttribute('aria-labelledby','quiz-question');
 const top=el('div',null,'dialog-top'); const eyebrow=el('span',null,'eyebrow');
 const close=el('calcite-button','Uždaryti'); close.id='quiz-close'; close.appearance='transparent'; close.scale='s';
 top.append(close); top.style.justifyContent='flex-end';
 const heading=el('h2'); heading.id='quiz-question';
 const answers=el('div',null,'answers');
 const feedback=el('p',null,'feedback'); feedback.id='quiz-feedback'; feedback.setAttribute('role','status');
 const clue=el('section',null,'clue');clue.id='quiz-clue';clue.setAttribute('aria-live','polite');clue.hidden=true;
 const clueTitle=el('h3');const clueText=el('p');const clueBridge=el('p');
 const cityLabel=el('calcite-label','Koks tai Lietuvos miestas?');
 const cityInput=el('calcite-input-text');cityInput.id='quiz-city-input';cityInput.setAttribute('placeholder','Įrašyk miesto pavadinimą');cityInput.setAttribute('aria-label','Miesto pavadinimas');cityLabel.append(cityInput);
 const cityCheck=el('calcite-button','Tikrinti miestą');cityCheck.id='quiz-city-check';
 const cityFeedback=el('p');cityFeedback.id='quiz-city-feedback';cityFeedback.setAttribute('role','status');
 clue.append(clueTitle,clueText,clueBridge,cityLabel,cityCheck,cityFeedback);
 function checkCity(){if(!solved(active)||citySolved[active])return;cityDraft[active]=cityInput.value||'';if(!normalizeCity(cityDraft[active])){cityFeedback.textContent='Pirmiausia įrašyk miesto pavadinimą.';return;}if(normalizeCity(cityDraft[active])===normalizeCity(clues[active].city)){citySolved[active]=true;renderCity();update();}else{cityFeedback.textContent='Dar ne tas miestas. Perskaityk užuominas ir bandyk dar kartą.';}}
 on(cityCheck,'click',checkCity);on(cityInput,'calciteInputTextInput',()=>{cityDraft[active]=cityInput.value||'';if(!citySolved[active])cityFeedback.textContent='';});on(cityInput,'keydown',e=>{if(e.key==='Enter'){e.preventDefault();checkCity();}});
 function renderCity(){const guessed=citySolved[active];cityInput.value=guessed?clues[active].city:cityDraft[active];cityInput.disabled=guessed;cityCheck.hidden=guessed;cityFeedback.textContent=guessed?`Teisingai! ${clues[active].city} → ${clues[active].city.charAt(0)}. Išsisaugok šią raidę – jos vietą slaptame žodyje turėsi rasti pats.`:'';}
 const footer=el('div',null,'dialog-footer'); const back=el('calcite-button','Grįžti į kalendorių');back.appearance='solid'; back.id='quiz-back'; back.style.setProperty('--calcite-button-background-color','var(--app-accent)'); back.style.setProperty('--calcite-button-border-color','var(--app-accent)'); back.style.setProperty('--calcite-button-text-color','var(--calcite-color-text-inverse)');
 const next=el('calcite-button');next.id='quiz-next';next.hidden=true;footer.append(back);
 on(next,'click',()=>{if(!solved(active)||active>=questions.length-1)return;active++;renderQuestion();heading.focus();dialog.scrollTop=0;});heading.tabIndex=-1;
 dialog.append(heading,answers,feedback,clue,footer);
 const answerButtons=[];
 for(let j=0;j<4;j++){const b=el('calcite-button',null,'answer'); b.dataset.answer=String(j);b.width='full';b.appearance='outline'; const t=el('span',null,'answer-text');b.append(t); answers.append(b);answerButtons.push(b);on(b,'click',()=>{if(!unlocked(active)||solved(active))return;chosen[active]=j;renderQuestion();update();});}
 const paths=[['M50 5 L61 37 L95 27 L72 53 L91 80 L59 70 L50 100 L40 70 L8 80 L29 53 L5 27 L39 37 Z'],['M50 4 L72 36 H63 L82 63 H70 L93 92 H58 V108 H42 V92 H7 L30 63 H18 L37 36 H28 Z'],['M46 18 H54 V103 H46 Z M8 42 H92 V50 H8 Z M14 52 H86 V102 H14 Z M5 28 H95 V43 H5 Z','M48 27 C7 27 19 -5 37 12 L50 27 C65 -5 93 13 72 25 L52 30'],['M50 5 V105 M7 30 L93 80 M7 80 L93 30 M35 15 L50 30 L65 15 M35 95 L50 80 L65 95 M12 47 L30 43 L27 25 M73 85 L70 67 L88 63 M12 63 L30 67 L27 85 M73 25 L70 43 L88 47'],['M50 4 L72 36 H63 L82 63 H70 L93 92 H58 V108 H42 V92 H7 L30 63 H18 L37 36 H28 Z']];
 function illustration(i){

 const ns='http://www.w3.org/2000/svg'; const svg=document.createElementNS(ns,'svg'); svg.setAttribute('viewBox','0 0 220 220');svg.setAttribute('aria-hidden','true');svg.dataset.motif=['Kalnai ir maršrutas','Kompasas ir eglės šakelė','Dovana ir žemėlapis','Žiemos namelis ir vietos žyma','Gaublys ir reljefo linijos','Žiemos švyturys ir bangos','Oro balionas virš laukų','Sniego kristalas ir koordinatės','Kelionės kuprinė ir žemėlapis','Palydovas virš Žemės'][i];
 const c=n=>`var(--app-series-${n})`;
 const draw=(tag,attrs)=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));svg.append(n);return n;};
 const path=(d,fill='none',stroke=c(5),width=1.5,extra={})=>draw('path',{d,fill,stroke,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round',...extra});
 const circle=(x,y,r,fill,stroke='none')=>draw('circle',{cx:x,cy:y,r,fill,stroke,'stroke-width':1.5});
 const snow=(x,y,r)=>{path(`M${x-r} ${y}h${r*2} M${x} ${y-r}v${r*2} M${x-r*.7} ${y-r*.7}l${r*1.4} ${r*1.4} M${x-r*.7} ${y+r*.7}l${r*1.4} -${r*1.4}`,'none',c(8),1.3);};
 const tree=(x,y,s)=>{path(`M${x} ${y}l${-s*.5} ${s*.8}h${s*.2}l${-s*.4} ${s*.6}h${s*.4}v${s*.25}h${s*.2}v${-s*.25}h${s*.4}l${-s*.4} ${-s*.6}h${s*.2}Z`,c(5),c(5),1);path(`M${x-s*.18} ${y+s*.5}l${s*.1} ${-s*.15} M${x+s*.14} ${y+s*.78}l${s*.1} ${-s*.15}`,'none',c(8),1.5);};
 const pin=(x,y,s)=>{path(`M${x} ${y+s} C${x-s*1.5} ${y-s*.3} ${x-s*.9} ${y-s} ${x} ${y-s} C${x+s*.9} ${y-s} ${x+s*1.5} ${y-s*.3} ${x} ${y+s}Z`,c(6),c(8),1.5);circle(x,y-s*.25,s*.28,c(8));};
 for(let k=0;k<17;k++){const x=20+(k*47%183),y=23+(k*31%165);circle(x,y,k%3===0?1.7:.85,c(8));}
 if(i===0){
 path('M22 166 Q57 62 80 57 Q92 42 105 67 L141 156Z',c(4),'none');path('M79 164 Q121 52 143 61 Q160 69 195 169Z',c(5),'none');
 path('M60 93 L80 57 Q92 42 105 67 L120 94 L101 83 L94 92 L81 75 L69 96Z',c(8),'none');path('M119 96 L139 63 Q144 58 149 66 L167 104 L151 91 L142 99 L132 88Z',c(8),'none');
 path('M17 177 Q67 159 107 175 T204 176 L204 184 H17Z',c(8),'none');path('M48 181 C24 149 94 151 100 132 S142 142 149 119','none',c(6),2,{'stroke-dasharray':'4 5'});pin(152,109,10);tree(34,127,19);snow(165,44,7);
 }else if(i===1){
 circle(106,118,57,c(8),c(7));circle(106,118,49,'none',c(5));path('M106 62 V174 M50 118 H163','none',c(1),1);
 path('M106 71 L117 118 L106 110 L94 118Z',c(6),c(6),1);path('M106 164 L94 118 L106 127 L117 118Z',c(4),c(5),1);path('M61 118 L106 110 L106 127Z',c(2),c(5),1);path('M151 118 L106 110 L106 127Z',c(7),c(5),1);circle(106,118,4,c(5));
 const n=draw('text',{x:102,y:57,fill:c(5),'font-size':12,'font-family':'Georgia'});n.textContent='N';path('M139 186 Q167 161 187 109','none',c(5),2);for(let k=0;k<8;k++){let x=147+k*4.5,y=178-k*8;path(`M${x} ${y}l-15 -17 M${x} ${y}l19 -2`,'none',c(4),1.4);}circle(167,169,4,c(6));circle(174,164,3,c(6));
 }else if(i===2){
 path('M34 85 L82 74 L131 86 L181 72 V161 L131 175 L82 161 L34 173Z',c(1),c(5));path('M82 74 V161 M131 86 V175','none',c(8),2);
 path('M43 138 Q66 104 90 134 T141 133 T174 103','none',c(8),8);path('M46 150 C57 116 75 166 96 149 S138 102 165 116','none',c(6),2,{'stroke-dasharray':'3 5'});
 path('M96 80 H137 V129 H96Z',c(4),c(8),2);path('M91 74 H142 V86 H91Z',c(4),c(8),2);path('M116 74 V129 M95 102 H137','none',c(6),5);path('M116 74 C75 61 96 43 109 61 L116 74 C126 40 153 54 116 74','none',c(6),2);pin(60,106,9);tree(158,135,17);
 }else if(i===3){
 for(let k=0;k<3;k++){let y=140+k*15;path(`M18 ${y} Q46 ${y-30} 80 ${y-10} T148 ${y} T204 ${y-20}`,'none',c(1),1);}
 path('M39 179 Q96 154 189 174 L195 185 H28Z',c(8),'none');path('M70 120 H136 V174 H70Z',c(2),c(8),2);path('M58 122 L104 76 L149 122Z',c(7),c(8),3);path('M59 118 L104 72 L150 118','none',c(8),7);path('M98 140 H114 V173 H98Z',c(6),c(8),2);path('M79 129 H90 V142 H79Z M117 129 H129 V142 H117Z',c(8),c(5),1);path('M114 74 C94 58 129 53 113 39','none',c(8),2);tree(47,122,22);tree(165,112,28);pin(164,68,13);snow(64,59,8);
 }else if(i===4){
 for(let k=0;k<4;k++){const d=k*9;path(`M21 ${111+d} C36 ${65+d} 59 ${160+d} 88 ${132+d} S165 ${83+d} 199 ${136+d}`,'none',c(1),1.2);}
 circle(111,108,57,c(3),c(5));draw('ellipse',{cx:111,cy:108,rx:26,ry:57,fill:'none',stroke:c(4),'stroke-width':1});draw('ellipse',{cx:111,cy:108,rx:57,ry:22,fill:'none',stroke:c(4),'stroke-width':1});path('M54 108 H168 M111 51 V165','none',c(4),1);
 path('M72 76 L87 67 L99 78 L94 92 L104 99 L91 111 L75 104 L70 89Z M116 111 L135 105 L150 121 L136 130 L133 148 L122 146Z',c(4),'none');path('M64 123 Q111 167 153 102','none',c(6),2,{'stroke-dasharray':'4 4'});pin(152,91,10);
 path('M62 68 Q87 25 125 50 L140 70 Q100 55 62 68Z',c(6),c(8),2);path('M62 68 Q97 54 140 70','none',c(8),9);circle(125,46,8,c(8));path('M83 179 H139 M111 166 V179','none',c(5),3);snow(182,51,7);
 }
 if(i===5){
 path('M110 70 L30 97 V66Z',c(7),'none',0,{opacity:.5});path('M124 70 L194 48 V81Z',c(7),'none',0,{opacity:.5});
 path('M89 164 L100 76 H130 L143 164Z',c(8),c(5),2);path('M96 110 H135 L138 131 H93Z',c(6),'none');path('M101 76 V54 H130 V76Z',c(7),c(5),2);path('M95 54 L115 34 L136 54Z',c(6),c(8),2);path('M96 80 H136','none',c(5),3);path('M109 54 V76 M123 54 V76','none',c(5),1.5);path('M109 164 V143 Q116 132 123 143 V164Z',c(5));
 path('M65 166 Q115 151 163 166 L168 176 H58Z',c(1),'none');for(let k=0;k<3;k++){let y=172+k*9;path(`M22 ${y} Q39 ${y-8} 55 ${y} T88 ${y} T121 ${y} T154 ${y} T187 ${y}`,'none',c(4),2);}snow(170,114,8);snow(51,129,5);
 }else if(i===6){
 path('M24 173 Q60 138 107 162 T197 152 V187 H24Z',c(4),'none');path('M24 187 Q73 154 124 179 T197 168','none',c(8),2);path('M35 172 L71 181 M65 158 L97 169 M130 171 L142 185','none',c(1),1.5);
 path('M82 119 C35 80 63 40 107 39 C155 36 184 79 138 119 L126 139 H94Z',c(7),c(5),2);path('M107 39 C74 67 85 102 99 138 H111 C120 96 133 64 107 39Z',c(6),c(8),1.5);path('M82 119 H138 M94 139 H126','none',c(8),3);path('M96 139 L101 152 M125 139 L119 152','none',c(5),2);path('M98 151 H123 L120 166 H101Z',c(2),c(5),2);path('M101 157 H120','none',c(7),2);snow(174,117,7);tree(44,146,18);
 }else if(i===7){
 for(let x=45;x<=175;x+=26)path(`M${x} 48 V174`,'none',c(1),1);for(let y=48;y<=174;y+=25)path(`M32 ${y} H187`,'none',c(1),1);
 circle(110,112,55,'none',c(4));circle(110,112,38,'none',c(4));
 for(let k=0;k<6;k++){const g=draw('g',{transform:`rotate(${k*60} 110 112)`});const p=document.createElementNS(ns,'path');p.setAttribute('d','M110 112 V57 M110 78 L95 65 M110 78 L125 65 M110 96 L96 84 M110 96 L124 84');p.setAttribute('fill','none');p.setAttribute('stroke',c(8));p.setAttribute('stroke-width','4');p.setAttribute('stroke-linecap','round');g.append(p);}
 circle(110,112,6,c(6));path('M32 154 V177 H57 M163 48 H188 V73','none',c(5),2);const t=draw('text',{x:150,y:193,fill:c(5),'font-family':'Georgia','font-size':12});t.textContent='N ↑';
 }else if(i===8){
 path('M65 82 Q64 62 86 62 H126 Q150 62 151 87 V169 Q152 179 140 181 H69 Q58 179 59 165Z',c(4),c(5),2);path('M86 64 V54 Q106 39 126 54 V65','none',c(5),4);path('M62 90 Q104 112 150 90 V77 Q151 65 133 63 H81 Q62 63 62 80Z',c(6),c(8),2);path('M85 95 V127 M126 95 V127','none',c(7),6);path('M77 130 H132 V165 H77Z',c(1),c(8),2);path('M85 143 H124','none',c(5),2);circle(105,151,5,c(7));
 path('M132 124 L153 113 L177 123 L191 115 V170 L177 180 L153 170 L132 179Z',c(2),c(5),1.5);path('M153 114 V170 M177 123 V180','none',c(8),2);path('M139 164 Q150 137 161 151 T181 141','none',c(6),2,{'stroke-dasharray':'3 4'});pin(164,143,7);tree(38,134,19);snow(171,64,7);
 }else if(i===9){
 path('M20 181 Q111 121 201 181 V192 H20Z',c(4),c(5),1.5);path('M37 184 Q110 147 184 184 M80 156 L69 190 M138 157 L151 190','none',c(8),1);path('M82 95 L126 69 L149 107 L105 133Z',c(7),c(5),2);path('M82 95 L105 133 L109 109 L126 69Z',c(2),c(8),1);
 path('M79 84 L43 63 L23 97 L62 120Z',c(4),c(5),2);path('M147 104 L181 121 L199 89 L164 68Z',c(4),c(5),2);
 path('M32 81 L70 103 M39 68 L58 112 M52 72 L69 98 M155 90 L188 109 M171 74 L153 108 M185 81 L167 115','none',c(8),1);
 path('M103 135 L109 145 M96 145 Q110 157 126 143','none',c(6),3);path('M100 153 Q111 163 123 153','none',c(6),1.5);snow(67,40,6);snow(174,47,5);circle(144,42,3,c(8));
 }
 return svg;
 }
 const tiles=[];
 questions.forEach((q,i)=>{ const tile=el('calcite-button',null,'door');tile.dataset.question=String(i);tile.style.setProperty('--door-color',`var(--app-series-${[1,2,3,4,2,3,4,2,1,3][i]})`);tile.setAttribute('aria-label',`${i+1} langelis. Atverti klausimą`);const c=el('span',null,'door-content');const label=el('span');const number=el('span',String(i+1),'number');const status=el('span','Atverti langelį','door-status');label.append(number,status);const svg=illustration(i);c.append(label,svg);tile.append(c);board.append(tile);tiles.push({tile,status});on(tile,'click',()=>{if(!unlocked(i))return;active=i;renderQuestion();dialog.showModal();});});
 function update(){const count=questions.filter((q,i)=>solved(i)).length;const cities=citySolved.filter(Boolean).length;progress.textContent=`Atverta užuominų: ${count} / ${total} · Įminta miestų: ${cities} / ${total}`;wordLetters.replaceChildren(...clues.map((c,i)=>{const slot=el('span',citySolved[i]?c.city.charAt(0):'＿','letter-slot');slot.setAttribute('aria-label',`${i+1} raidė: ${citySolved[i]?c.city.charAt(0):'neatspėta'}`);return slot;}));wordResult.textContent=cities===total?app.config.finalExplanation+' '+clues.map(c=>c.city).join(' → ')+'. Sveikiname!':`Įmink visus ${total} miestų ir perstatyk jų pirmąsias raides, kad gautum slaptą žodį.`;tiles.forEach(({tile,status},i)=>{tile.dataset.locked='false';tile.setAttribute('aria-disabled','false');status.textContent='Atverti klausimą';tile.setAttribute('aria-label',`${i+1} langelis. ${status.textContent}`);});}
 function renderQuestion(){const q=questions[active];const a=chosen[active];const done=solved(active);eyebrow.textContent=`${active+1} / ${total} · ${q.topic}`;heading.textContent=q.question;answerButtons.forEach((b,j)=>{b.firstChild.textContent=`${'ABCD'[j]}) ${q.answers[j]}${done&&j===q.correct?' — teisingas atsakymas':''}${a===j&&!done?' — bandyk kitą variantą':''}`;b.kind=done&&j===q.correct?'success':a===j&&!done?'danger':'brand'; const correctSelected=done&&j===q.correct; for(const token of ['--calcite-button-background-color','--calcite-button-border-color','--calcite-color-brand','--calcite-color-brand-hover','--calcite-color-brand-press']){if(correctSelected)b.style.setProperty(token,'var(--calcite-color-status-success)');else b.style.removeProperty(token);} if(correctSelected)b.style.setProperty('--calcite-button-text-color','var(--calcite-color-text-inverse)');else b.style.removeProperty('--calcite-button-text-color');b.appearance=a===j?'solid':'outline';b.setAttribute('aria-disabled',String(done));});feedback.textContent=a===null?'':done?`Teisingai! ${q.explanation}`:'Šįkart neteisingai. Bandyk dar kartą – užuomina atsivers tik pasirinkus teisingą atsakymą.';clue.hidden=!done;clueTitle.textContent=done?clues[active].title:'';clueText.textContent=done?clues[active].text:'';clueBridge.textContent=done?`Pasižymėk atspėto miesto pirmąją raidę. Surink visas 10 raidžių ir sudėliok iš jų su žemėlapiais susijusį žodį.`:'';renderCity();next.hidden=!done||active===questions.length-1;next.textContent=active<questions.length-1?`Tęsti į ${active+2} langelį`:'';}
 const dismiss=()=>{dialog.close();tiles[active].tile.focus();};on(close,'click',dismiss);on(back,'click',dismiss);
 on(dialog,'click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();}});
 
 const finalDialog=el('dialog');finalDialog.id='quiz-final-dialog';finalDialog.setAttribute('aria-labelledby','quiz-final-heading');
 const finalHeading=el('h2','Pateikti atsakymą');finalHeading.id='quiz-final-heading';
 const finalHelp=el('p','Sudėliok miestų pirmąsias raides ir įrašyk su žemėlapiais susijusį žodį. Atsakymas tikrinamas tik šiame įrenginyje ir niekur nesiunčiamas.');
 const finalLabel=el('calcite-label','Galutinis žodis');const finalInput=el('calcite-input-text');finalInput.id='quiz-final-input';finalInput.setAttribute('aria-label','Galutinis žodis');finalInput.setAttribute('placeholder','Įrašyk žodį');finalLabel.append(finalInput);
 const finalFeedback=el('p');finalFeedback.id='quiz-final-feedback';finalFeedback.setAttribute('role','status');
 const finalFooter=el('div',null,'dialog-footer');const finalBack=el('calcite-button','Grįžti į kalendorių');finalBack.appearance='outline';finalBack.id='quiz-final-back';const finalCheck=el('calcite-button','Tikrinti atsakymą');finalCheck.id='quiz-final-check';finalFooter.append(finalBack,finalCheck);
 finalDialog.append(finalHeading,finalHelp,finalLabel,finalFeedback,finalFooter);
 const checkFinal=()=>{const value=normalizeCity(finalInput.value);finalFeedback.textContent=!value?'Įrašyk galutinį žodį.':value===normalizeCity(app.config.finalWord)?'Teisingai! '+app.config.finalExplanation:'Dar ne tas žodis. Pabandyk kitaip sudėlioti surinktas raides.';};
 reset.setAttribute('href','https://arcg.is/1jfbu01'); reset.setAttribute('target','_blank'); reset.setAttribute('rel','noopener noreferrer');on(finalCheck,'click',checkFinal);on(finalInput,'keydown',e=>{if(e.key==='Enter'){e.preventDefault();checkFinal();}});on(finalBack,'click',()=>{finalDialog.close();reset.focus();});
 app.onCleanup(()=>{if(finalDialog.open)finalDialog.close();});
 root.append(intro,board,bottom,dialog,finalDialog);mount.replaceChildren(style,root);update();
 app.onCleanup(()=>{listeners.forEach(fn=>fn());if(dialog.open)dialog.close();mount.replaceChildren();});
}