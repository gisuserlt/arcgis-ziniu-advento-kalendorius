export const behavior = {
  "mounts": [
    "quiz-calendar"
  ],
  "interactions": [],
  "ownedLayerIds": [],
  "config": {
    "questions": [
      {
        "topic": "ArcGIS Online",
        "question": "Kam skirta ArcGIS Online?",
        "answers": [
          "Tik nuotraukoms redaguoti",
          "Kurti, bendrinti ir analizuoti žemėlapius bei geografinius duomenis internete",
          "Tik tekstiniams dokumentams rašyti",
          "Tik kompiuterio failams archyvuoti"
        ],
        "correct": 1,
        "explanation": "ArcGIS Online yra debesijos GIS platforma, skirta žemėlapiams kurti, erdviniams duomenims analizuoti ir turiniui bendrinti."
      },
      {
        "topic": "Erdviniai duomenys",
        "question": "Kokios trys geometrijos dažniausiai naudojamos vektoriniams objektams vaizduoti?",
        "answers": [
          "Taškai, linijos ir poligonai",
          "Pikseliai, kanalai ir kadrai",
          "Lentelės, skaidrės ir dokumentai",
          "Spalvos, šriftai ir piktogramos"
        ],
        "correct": 0,
        "explanation": "Taškais vaizduojamos vietos, linijomis – keliai ar upės, o poligonais – teritorijos, pavyzdžiui, sklypai."
      },
      {
        "topic": "ArcGIS Pro",
        "question": "Kas yra ArcGIS Pro?",
        "answers": [
          "Vien tik interneto naršyklė",
          "Tik mobilioji navigacijos programėlė",
          "Darbalaukio GIS programa 2D ir 3D duomenims kurti, valdyti ir analizuoti",
          "Vien tik duomenų saugykla"
        ],
        "correct": 2,
        "explanation": "ArcGIS Pro yra darbalaukio GIS programa, palaikanti kartografiją, erdvinę analizę ir darbą su 2D bei 3D duomenimis."
      },
      {
        "topic": "Žemėlapio sluoksniai",
        "question": "Kokia pagrindo žemėlapio paskirtis?",
        "answers": [
          "Automatiškai ištrinti netikslius duomenis",
          "Apriboti žemėlapio bendrinimą",
          "Pakeisti visus darbinius sluoksnius",
          "Suteikti geografinį kontekstą kitiems žemėlapio sluoksniams"
        ],
        "correct": 3,
        "explanation": "Pagrindinis žemėlapis suteikia orientyrus – gatves, vietovardžius, reljefą ar vaizdus – virš jo rodomiems duomenims."
      },
      {
        "topic": "Erdvinė analizė",
        "question": "Ką sukuria buferio (angl. buffer) analizė aplink pasirinktą objektą?",
        "answers": [
          "Nurodyto atstumo zoną aplink objektą",
          "Atsarginę viso projekto kopiją",
          "Naują naudotojo paskyrą",
          "Tik objekto tekstinį aprašą"
        ],
        "correct": 0,
        "explanation": "Buferis sukuria zoną nurodytu atstumu nuo taško, linijos ar poligono. Pavyzdžiui, galima išskirti teritoriją 500 metrų atstumu nuo mokyklos."
      },
      {
        "topic": "Atributų lentelė",
        "question": "Ką paprastai reiškia viena eilutė objektų sluoksnio atributų lentelėje?",
        "answers": [
          "Viso žemėlapio spalvų rinkinį",
          "Vieną objektą ir jo aprašomuosius duomenis",
          "Visus projekto žemėlapius",
          "Tik pagrindinio žemėlapio pavadinimą"
        ],
        "correct": 1,
        "explanation": "Viena eilutė paprastai atitinka vieną geografinį objektą. Stulpeliuose saugomos jo savybės, pavyzdžiui, pavadinimas, tipas ar gyventojų skaičius."
      },
      {
        "topic": "Simbolizavimas",
        "question": "Kaip ArcGIS žemėlapyje aiškiai atskirti mokyklas nuo ligoninių tame pačiame taškų sluoksnyje?",
        "answers": [
          "Visiems taškams suteikti tą patį pavadinimą",
          "Pašalinti objektų koordinates",
          "Taikyti skirtingus simbolius pagal objekto tipo lauką",
          "Išjungti visą sluoksnį"
        ],
        "correct": 2,
        "explanation": "Unikalių reikšmių simbolizavimas leidžia skirtingoms kategorijoms priskirti skirtingas spalvas ar simbolius."
      },
      {
        "topic": "Geokodavimas",
        "question": "Ką reiškia adreso geokodavimas?",
        "answers": [
          "Adreso pavertimą geografine vieta žemėlapyje",
          "Žemėlapio spalvų pakeitimą",
          "Visų sluoksnių sujungimą į paveikslėlį",
          "Objektų išrikiavimą pagal pavadinimą"
        ],
        "correct": 0,
        "explanation": "Geokodavimas pagal adresą nustato atitinkamą geografinę vietą, kurią galima pažymėti žemėlapyje."
      },
      {
        "topic": "Rastriniai duomenys",
        "question": "Iš ko sudarytas rastrinis duomenų rinkinys?",
        "answers": [
          "Vien tik gatvių pavadinimų",
          "Tik linijų ir jų viršūnių",
          "Vien tik daugiakampių",
          "Gardelės langelių, turinčių reikšmes"
        ],
        "correct": 3,
        "explanation": "Rastrą sudaro gardelės langeliai, arba pikseliai. Jų reikšmės gali reikšti aukštį, temperatūrą ar vaizdo spalvą."
      },
      {
        "topic": "ArcGIS programėlės",
        "question": "Kokia pagrindinė ArcGIS StoryMaps paskirtis?",
        "answers": [
          "Tik valdyti duomenų bazės slaptažodžius",
          "Kurti pasakojimus, jungiančius žemėlapius, tekstą ir mediją",
          "Tik taisyti GPS įrenginius",
          "Automatiškai pakeisti visų sluoksnių koordinates"
        ],
        "correct": 1,
        "explanation": "ArcGIS StoryMaps leidžia kurti interaktyvius pasakojimus, kuriuose derinami žemėlapiai, tekstas, nuotraukos ir kita medija."
      }
    ],
    "clues": [
      {
        "title": "1 miesto mįslė · Dviejų upių susitikimas",
        "text": "Šiame mieste susitinka Nemunas ir Neris. Tarpukariu jis buvo Lietuvos laikinoji sostinė, o viena žinomiausių jo gatvių – Laisvės alėja. Koks tai miestas?",
        "city": "Kaunas"
      },
      {
        "title": "2 miesto mįslė · Baltoji rožė",
        "text": "Šiame mieste galima pasivaikščioti Baltosios rožės pėsčiųjų ir dviračių tiltu. Miestą puošia paminklas „Laisvės angelas“, o poilsiui kviečia Mažasis ir Didysis Dailidės ežerai. Koks tai miestas?",
        "city": "Alytus"
      },
      {
        "title": "3 miesto mįslė · Dvaras ir sūris",
        "text": "Šis šiaurės rytų Lietuvos miestas garsėja pieno produktų gamyba. Dvaro rūmuose veikia krašto muziejus, o mieste stovi Šv. apaštalo evangelisto Mato bažnyčia. Miesto vardas prasideda „Rok“. Koks tai miestas?",
        "city": "Rokiškis"
      },
      {
        "title": "4 miesto mįslė · Jūra be jūros",
        "text": "Šio vakarų Lietuvos miesto pakraščiu teka Jūra – tačiau tai upė, ne jūra. Miesto pilies kompleksas XIX amžiuje buvo statytas muitinei ir pasienio areštuotiesiems; vėliau jį papildė keturi kampiniai bokštai. Koks tai miestas?",
        "city": "Tauragė"
      },
      {
        "title": "5 miesto mįslė · Vaismedžio vardas",
        "text": "Ieškok nedidelio miesto Rokiškio rajone, prie Kriaunos upės ir to paties vardo ežero. Jo pavadinimo pradžia primena vaismedį – obelį, o visą vardą sudaro septynios raidės. Koks tai miestas?",
        "city": "Obeliai"
      },
      {
        "title": "6 miesto mįslė · Minijos pakrantė",
        "text": "Šis miestas yra Klaipėdos rajono administracinis centras prie Minijos upės. Kairiajame upės krante stūkso Kalniškės piliakalnis, o mieste veikia upės vardu pavadintas kino teatras. Koks tai miestas?",
        "city": "Gargždai"
      },
      {
        "title": "7 miesto mįslė · Žemaičio paminklas",
        "text": "Šiame mieste stovi skulptoriaus Vinco Grybo paminklas „Žemaitis“. Buvusiame kalėjimo pastatų komplekse veikia krašto istorijos muziejus. Miesto pavadinimas prasideda „Ras“. Koks tai miestas?",
        "city": "Raseiniai"
      },
      {
        "title": "8 miesto mįslė · Akmuo ir medžių lajos",
        "text": "Maždaug už penkių kilometrų į pietus nuo šio miesto guli Puntukas su Dariaus ir Girėno bareljefu. Netoli akmens įrengtas Medžių lajų takas. Pats miestas įsikūręs prie Šventosios ir Anykštos santakos. Koks tai miestas?",
        "city": "Anykščiai"
      },
      {
        "title": "9 miesto mįslė · Šešupės miestas",
        "text": "Šis pietvakarių Lietuvos miestas įsikūręs abipus Šešupės. Jame yra Jono Basanavičiaus aikštė ir marijonų vienuolynas. Miesto pavadinimas prasideda „Marij“. Koks tai miestas?",
        "city": "Marijampolė"
      },
      {
        "title": "10 miesto mįslė · Be žodžio „Naujoji“",
        "text": "Šis miestas įsikūręs Dabikinės dešiniajame krante. Jo vardas primena akmenį. Nepainiok su kitu miestu, kurio pavadinimas prasideda žodžiu „Naujoji“ – ten 1962 metais buvo perkeltas rajono centras. Koks tai miestas?",
        "city": "Akmenė"
      }
    ]
  }
};

export default async function install(app){
const mount=app.getMount('quiz-calendar'),questions=app.config.questions,order=[8,1,5,4,9,2,7,0,6,3];const clues=order.map((k,i)=>({...app.config.clues[k],title:app.config.clues[k].title.replace(/^\d+/,String(i+1))}));app.assert(questions.length===10&&clues.length===10,'Netinkamas mįslių rinkinys');let active=0;const chosen=Array(10).fill(null),citySolved=Array(10).fill(false),draft=Array(10).fill(''),clean=[];
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};const on=(n,e,f)=>{n.addEventListener(e,f);clean.push(()=>n.removeEventListener(e,f));};const solved=i=>chosen[i]===questions[i].correct;const norm=s=>String(s||'').trim().toLocaleLowerCase('lt').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');
const lithuanianDate=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Vilnius',year:'numeric',month:'2-digit',day:'2-digit'});
const available=(i)=>{const parts=Object.fromEntries(lithuanianDate.formatToParts(new Date()).map(p=>[p.type,p.value]));const today=Number(parts.year)*10000+Number(parts.month)*100+Number(parts.day);return today>=20261214+i;};
const style=el('style');style.textContent=`
#advent-quiz{color:var(--app-text);padding:4px 0 24px;}
#advent-quiz .intro{margin:0 0 20px;font-size:17px;color:var(--app-text-muted);text-align:center;}
#advent-quiz .board{display:grid;box-sizing:border-box;width:100%;max-width:800px;aspect-ratio:1;margin:auto;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr));grid-template-areas:'one one two three' 'one one four three' 'five six seven seven' 'eight nine ten ten';gap:12px;padding:12px;border:1px solid var(--app-series-1);border-radius:3px;background:color-mix(in srgb,var(--app-series-1) 45%,var(--app-series-3));}
#advent-quiz .door{position:relative;min-height:0;min-width:0;width:100%;height:100%;--calcite-color-brand:var(--door-color);--calcite-color-brand-hover:var(--door-color);--calcite-color-brand-press:var(--door-color);--calcite-button-background-color:var(--door-color);--calcite-button-border-color:transparent;--calcite-button-text-color:var(--app-series-5);--calcite-color-text-inverse:var(--app-series-5);--calcite-button-corner-radius:0px;--calcite-button-padding-inline:0px;--calcite-button-padding-block:0px;box-shadow:0 2px 3px color-mix(in srgb,var(--app-series-5) 15%,transparent);transition:transform .18s ease;}
#advent-quiz .door::after{content:'';position:absolute;inset:7px;border:1px dashed var(--app-series-8);pointer-events:none;opacity:.9;}
#advent-quiz .door:hover{transform:translateY(-3px);}
#advent-quiz .door-content{position:absolute;inset:0;display:block;width:100%;height:100%;color:var(--app-series-5);}
#advent-quiz .door-content>span{position:absolute;inset:0;z-index:1;pointer-events:none;}
#advent-quiz .number{position:absolute;left:16px;top:10px;font-family:'Segoe Print','Bradley Hand',Georgia,serif;font-style:italic;font-weight:400;font-size:38px;line-height:1;transform:rotate(-8deg);}
#advent-quiz .door:nth-child(even) .number{left:auto;right:18px;transform:rotate(6deg);}
#advent-quiz .door-status{position:absolute;bottom:8px;left:10px;width:calc(100% - 20px);height:26px;display:flex;align-items:center;justify-content:center;margin:0;line-height:1.15;white-space:normal;overflow-wrap:anywhere;font-size:13px;font-weight:600;letter-spacing:.05em;}
#advent-quiz svg{display:block;width:100%;height:calc(100% - 36px);}
#advent-quiz .bottom{display:flex;justify-content:center;max-width:800px;margin:20px auto 0;}
#advent-quiz dialog{box-sizing:border-box;width:min(600px,calc(100% - 32px));max-height:calc(100dvh - 40px);padding:28px;border:1px solid var(--app-border);border-radius:18px;background:var(--app-surface-raised);color:var(--app-text);overflow:auto;}
#advent-quiz dialog::backdrop{background:color-mix(in srgb,var(--app-text) 65%,transparent);backdrop-filter:blur(4px);}
#advent-quiz h2{font-size:24px;line-height:1.35;margin:20px 0;}
#advent-quiz .answers{display:grid;gap:10px;}
#advent-quiz .answer{width:100%;}
#advent-quiz .answer-text{display:block;width:100%;white-space:normal;text-align:left;line-height:1.5;padding:6px 0;}
#advent-quiz .feedback{margin:18px 0 0;line-height:1.6;padding:14px;border-radius:8px;background:var(--app-surface);}
#advent-quiz .feedback:empty{display:none;}
#advent-quiz .dialog-footer{display:flex;justify-content:flex-end;margin-top:20px;gap:10px;flex-wrap:wrap;}
#advent-quiz .clue{margin-top:18px;padding:18px;border:1px dashed var(--app-accent);border-radius:10px;background:var(--app-surface);line-height:1.6;}
#advent-quiz .clue h3{margin:0 0 8px;font-size:18px;color:var(--app-accent);}
#advent-quiz .clue p{margin:8px 0;}
#advent-quiz [hidden]{display:none!important;}
@media(max-width:620px){#advent-quiz .board{gap:6px;padding:6px;}#advent-quiz .door::after{inset:4px;}#advent-quiz .number{font-size:22px;top:6px;left:8px;}#advent-quiz .door:nth-child(even) .number{left:auto;right:8px;}#advent-quiz .door-status{font-size:11px;letter-spacing:0;line-height:1.1;bottom:5px;left:5px;width:calc(100% - 10px);height:28px;}#advent-quiz svg{height:calc(100% - 34px);}#advent-quiz dialog{padding:20px;}}
@media(prefers-reduced-motion:reduce){#advent-quiz .door{transition:none;}}
`;
style.textContent += `
#advent-quiz{container-type:inline-size;container-name:quiz-layout;}
#advent-quiz .board{aspect-ratio:1;grid-template-rows:repeat(4,minmax(0,1fr));}
#advent-quiz .board .door{display:block;height:100%;min-height:0;}
#advent-quiz .board .door-content{position:relative;inset:auto;box-sizing:border-box;display:grid;grid-template-rows:auto minmax(72px,1fr) auto;gap:8px;padding:14px;min-width:0;width:100%;height:100%;white-space:normal;}
#advent-quiz .board .door-content>span{position:static;inset:auto;min-width:0;min-height:0;z-index:auto;}
#advent-quiz .board .door .number{position:static;inset:auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0 .3em;font-size:18px;line-height:1.35;transform:none;text-align:center;white-space:normal;}
#advent-quiz .board .number>span{white-space:nowrap;}
#advent-quiz .board .door .door-status{position:static;inset:auto;display:block;width:auto;height:auto;margin:0;font-size:13px;line-height:1.4;letter-spacing:.02em;text-align:center;overflow-wrap:normal;white-space:normal;}
#advent-quiz .board .door-image{display:block;position:relative!important;min-height:72px;}
#advent-quiz .board .door-image svg{position:absolute;inset:0;display:block;width:100%;height:100%;}
@container quiz-layout (min-width:701px){
#advent-quiz .board .door-content{position:absolute;inset:0;display:block;width:100%;height:100%;padding:0;}
#advent-quiz .board .door .number{position:absolute;top:10px;left:8px;right:8px;height:22px;}
#advent-quiz .board .door-content>.door-image{position:absolute!important;top:34px;bottom:34px;left:4px;right:4px;min-height:0;}
#advent-quiz .board .door .door-status{position:absolute;top:auto;bottom:8px;left:8px;right:8px;height:20px;}
#advent-quiz .board .door-image svg{width:100%;height:100%;}
#advent-quiz .board .door .number{flex-wrap:nowrap;white-space:nowrap;font-size:16px;line-height:1.2;gap:0 .2em;}
#advent-quiz .board .door-image{min-height:0;}
#advent-quiz .board .door .door-status{font-size:13px;line-height:20px;white-space:nowrap;letter-spacing:0;}
}
@container quiz-layout (max-width:700px){
#advent-quiz .board{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:none;grid-template-areas:none;grid-auto-rows:auto;aspect-ratio:auto;gap:12px;padding:12px;}
#advent-quiz .board .door{grid-area:auto!important;height:auto;min-height:240px;}
#advent-quiz .board .door-content{grid-template-rows:auto minmax(140px,1fr) auto;height:auto;min-height:240px;padding:14px;}
#advent-quiz .board .door .number{font-size:18px;}
#advent-quiz .board .door .door-status{font-size:14px;}
}
@container quiz-layout (max-width:360px){#advent-quiz .board{grid-template-columns:minmax(0,1fr);}#advent-quiz .board .door-content{grid-template-rows:auto minmax(160px,1fr) auto;min-height:260px;}}
`;
const root=el('div');root.id='advent-quiz';root.lang='lt';const intro=el('p','Įmink 10 Lietuvos miestų mįslių! Teisingai atsakyk į ArcGIS klausimus, perskaityk užuominas ir įrašyk miestą. Surink miestų pirmąsias raides ir jas sudėliok taip, kad gautum lietuvišką žodį, susijusį su žemėlapiais. Kortelių tvarka žodžio neatskleidžia.','intro');const board=el('div',null,'board');board.setAttribute('aria-label','ArcGIS klausimų kalendorius');const bottom=el('div',null,'bottom');const submit=el('calcite-button');submit.id='quiz-reset';submit.appearance='solid';submit.scale='l';submit.style.cssText='width:min(100%,320px);--calcite-button-background-color:var(--app-series-5);--calcite-button-border-color:var(--app-series-5);--calcite-button-text-color:var(--app-series-8);--calcite-button-corner-radius:6px;';const submitText=el('span','Pateikti atsakymą');submitText.style.cssText='font-weight:700;font-size:18px;';submit.append(submitText);bottom.append(submit);
const dialog=el('dialog');dialog.id='quiz-dialog';dialog.setAttribute('aria-labelledby','quiz-question');const heading=el('h2');heading.id='quiz-question';const answers=el('div',null,'answers'),feedback=el('p',null,'feedback');feedback.id='quiz-feedback';feedback.setAttribute('role','status');const clue=el('section',null,'clue');clue.id='quiz-clue';clue.hidden=true;clue.setAttribute('aria-live','polite');const clueTitle=el('h3'),clueText=el('p'),bridge=el('p');const cityLabel=el('calcite-label','Koks tai Lietuvos miestas?'),input=el('calcite-input-text');input.id='quiz-city-input';input.setAttribute('placeholder','Įrašyk miesto pavadinimą');input.setAttribute('aria-label','Miesto pavadinimas');cityLabel.append(input);const check=el('calcite-button','Tikrinti miestą');check.id='quiz-city-check';const cityFeedback=el('p');cityFeedback.id='quiz-city-feedback';cityFeedback.setAttribute('role','status');clue.append(clueTitle,clueText,bridge,cityLabel,check,cityFeedback);const footer=el('div',null,'dialog-footer'),back=el('calcite-button','Grįžti į kalendorių');back.id='quiz-back';back.appearance='solid';back.style.cssText='--calcite-button-background-color:var(--app-accent);--calcite-button-border-color:var(--app-accent);--calcite-button-text-color:var(--calcite-color-text-inverse);';footer.append(back);dialog.append(heading,answers,feedback,clue,footer);
const buttons=[];for(let j=0;j<4;j++){const b=el('calcite-button',null,'answer');b.dataset.answer=String(j);b.width='full';b.appearance='outline';b.append(el('span',null,'answer-text'));answers.append(b);buttons.push(b);on(b,'click',()=>{if(!available(active)){render();return;}if(solved(active))return;chosen[active]=j;render();});}
function renderCity(){const ok=citySolved[active];input.value=ok?clues[active].city:draft[active];input.disabled=ok;check.hidden=ok;cityFeedback.textContent=ok?`Teisingai! ${clues[active].city} → ${clues[active].city[0]}. Ši raidė yra viena iš 10, kurių prireiks sudarant galutinį žodį.`:'';}
function render(){const allowed=available(active);answers.hidden=!allowed;feedback.hidden=!allowed;if(!allowed){heading.textContent='Dar ne šiandien :)';clue.hidden=true;clueTitle.textContent='';clueText.textContent='';bridge.textContent='';feedback.textContent='';input.value='';cityFeedback.textContent='';return;}const q=questions[active],a=chosen[active],done=solved(active);heading.textContent=q.question;buttons.forEach((b,j)=>{b.firstChild.textContent=`${'ABCD'[j]}) ${q.answers[j]}`;b.kind=done&&j===q.correct?'success':a===j&&!done?'danger':'brand';b.appearance=a===j?'solid':'outline';b.setAttribute('aria-disabled',String(done));const good=done&&j===q.correct;for(const token of ['--calcite-button-background-color','--calcite-button-border-color','--calcite-color-brand','--calcite-color-brand-hover','--calcite-color-brand-press']){if(good)b.style.setProperty(token,'#119E68');else b.style.removeProperty(token);}if(good)b.style.setProperty('--calcite-button-text-color','var(--calcite-color-text-inverse)');else b.style.removeProperty('--calcite-button-text-color');});feedback.textContent=a===null||done?'':'Bandyk dar kartą! Užuomina atsivers tik pasirinkus teisingą atsakymą.';clue.hidden=!done;clueTitle.textContent=done?clues[active].title:'';clueText.textContent=done?(clues[active].city==='Marijampolė'?clues[active].text.replace(' Miesto pavadinimas prasideda „Marij“.',''):clues[active].city==='Rokiškis'?clues[active].text.replace(' Miesto vardas prasideda „Rok“.',''):clues[active].city==='Raseiniai'?clues[active].text.replace(' Miesto pavadinimas prasideda „Ras“.',''):clues[active].text).replace(/\s*Koks tai miestas\?\s*$/,''):'';bridge.textContent=done?'Išsisaugok atspėto miesto pirmąją raidę. Surink visas 10 raidžių ir sudėliok iš jų su žemėlapiais susijusį žodį.':'';renderCity();}
function checkCity(){if(!available(active)){render();return;}if(!solved(active)||citySolved[active])return;draft[active]=input.value||'';if(!norm(draft[active])){cityFeedback.textContent='Pirmiausia įrašyk miesto pavadinimą.';return;}if(norm(draft[active])===norm(clues[active].city)){citySolved[active]=true;renderCity();}else cityFeedback.textContent='Suklydai. Paskaityk užuominas ir bandyk dar kartą.';}
on(check,'click',checkCity);on(input,'calciteInputTextInput',()=>{draft[active]=input.value||'';if(!citySolved[active])cityFeedback.textContent='';});on(input,'keydown',e=>{if(e.key==='Enter'){e.preventDefault();checkCity();}});
function illustration(i){const ns='http://www.w3.org/2000/svg';const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 220 220');svg.setAttribute('aria-hidden','true');svg.dataset.motif=['Kalnai ir maršrutas','Kompasas ir eglės šakelė','Dovana ir žemėlapis','Žiemos namelis ir vietos žyma','Gaublys ir reljefo linijos','Žiemos švyturys ir bangos','Oro balionas virš laukų','Sniego kristalas ir koordinatės','Kelionės kuprinė ir žemėlapis','Palydovas virš Žemės'][i];const c=n=>`var(--app-series-${n})`;const draw=(tag,attrs)=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));svg.append(n);return n;};const path=(d,fill='none',stroke=c(5),width=1.5,extra={})=>draw('path',{d,fill,stroke,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round',...extra});const circle=(x,y,r,fill,stroke='none')=>draw('circle',{cx:x,cy:y,r,fill,stroke,'stroke-width':1.5});const snow=(x,y,r)=>path(`M${x-r} ${y}h${r*2} M${x} ${y-r}v${r*2} M${x-r*.7} ${y-r*.7}l${r*1.4} ${r*1.4} M${x-r*.7} ${y+r*.7}l${r*1.4} -${r*1.4}`,'none',c(8),1.3);const tree=(x,y,s)=>{path(`M${x} ${y}l${-s*.5} ${s*.8}h${s*.2}l${-s*.4} ${s*.6}h${s*.4}v${s*.25}h${s*.2}v${-s*.25}h${s*.4}l${-s*.4} ${-s*.6}h${s*.2}Z`,c(5),c(5),1);path(`M${x-s*.18} ${y+s*.5}l${s*.1} ${-s*.15} M${x+s*.14} ${y+s*.78}l${s*.1} ${-s*.15}`,'none',c(8),1.5);};const pin=(x,y,s)=>{path(`M${x} ${y+s} C${x-s*1.5} ${y-s*.3} ${x-s*.9} ${y-s} ${x} ${y-s} C${x+s*.9} ${y-s} ${x+s*1.5} ${y-s*.3} ${x} ${y+s}Z`,c(6),c(8),1.5);circle(x,y-s*.25,s*.28,c(8));};for(let k=0;k<17;k++)circle(20+(k*47%183),23+(k*31%165),k%3===0?1.7:.85,c(8));
if(i===0){path('M22 166 Q57 62 80 57 Q92 42 105 67 L141 156Z',c(4),'none');path('M79 164 Q121 52 143 61 Q160 69 195 169Z',c(5),'none');path('M60 93 L80 57 Q92 42 105 67 L120 94 L101 83 L94 92 L81 75 L69 96Z',c(8),'none');path('M119 96 L139 63 Q144 58 149 66 L167 104 L151 91 L142 99 L132 88Z',c(8),'none');path('M17 177 Q67 159 107 175 T204 176 L204 184 H17Z',c(8),'none');path('M48 181 C24 149 94 151 100 132 S142 142 149 119','none',c(6),2,{'stroke-dasharray':'4 5'});pin(152,109,10);tree(34,127,19);snow(165,44,7);
}else if(i===1){circle(106,118,57,c(8),c(7));circle(106,118,49,'none',c(5));path('M106 62 V174 M50 118 H163','none',c(1),1);path('M106 71 L117 118 L106 110 L94 118Z',c(6),c(6),1);path('M106 164 L94 118 L106 127 L117 118Z',c(4),c(5),1);path('M61 118 L106 110 L106 127Z',c(2),c(5),1);path('M151 118 L106 110 L106 127Z',c(7),c(5),1);circle(106,118,4,c(5));draw('text',{x:102,y:57,fill:c(5),'font-size':12,'font-family':'Georgia'}).textContent='N';path('M139 186 Q167 161 187 109','none',c(5),2);for(let k=0;k<8;k++){let x=147+k*4.5,y=178-k*8;path(`M${x} ${y}l-15 -17 M${x} ${y}l19 -2`,'none',c(4),1.4);}circle(167,169,4,c(6));circle(174,164,3,c(6));
}else if(i===2){path('M34 85 L82 74 L131 86 L181 72 V161 L131 175 L82 161 L34 173Z',c(1),c(5));path('M82 74 V161 M131 86 V175','none',c(8),2);path('M43 138 Q66 104 90 134 T141 133 T174 103','none',c(8),8);path('M46 150 C57 116 75 166 96 149 S138 102 165 116','none',c(6),2,{'stroke-dasharray':'3 5'});path('M96 80 H137 V129 H96Z',c(4),c(8),2);path('M91 74 H142 V86 H91Z',c(4),c(8),2);path('M116 74 V129 M95 102 H137','none',c(6),5);path('M116 74 C75 61 96 43 109 61 L116 74 C126 40 153 54 116 74','none',c(6),2);pin(60,106,9);tree(158,135,17);
}else if(i===3){for(let k=0;k<3;k++){let y=140+k*15;path(`M18 ${y} Q46 ${y-30} 80 ${y-10} T148 ${y} T204 ${y-20}`,'none',c(1),1);}path('M39 179 Q96 154 189 174 L195 185 H28Z',c(8),'none');path('M70 120 H136 V174 H70Z',c(2),c(8),2);path('M58 122 L104 76 L149 122Z',c(7),c(8),3);path('M59 118 L104 72 L150 118','none',c(8),7);path('M98 140 H114 V173 H98Z',c(6),c(8),2);path('M79 129 H90 V142 H79Z M117 129 H129 V142 H117Z',c(8),c(5),1);path('M114 74 C94 58 129 53 113 39','none',c(8),2);tree(47,122,22);tree(165,112,28);pin(164,68,13);snow(64,59,8);
}else if(i===4){for(let k=0;k<4;k++){const d=k*9;path(`M21 ${111+d} C36 ${65+d} 59 ${160+d} 88 ${132+d} S165 ${83+d} 199 ${136+d}`,'none',c(1),1.2);}circle(111,108,57,c(3),c(5));draw('ellipse',{cx:111,cy:108,rx:26,ry:57,fill:'none',stroke:c(4),'stroke-width':1});draw('ellipse',{cx:111,cy:108,rx:57,ry:22,fill:'none',stroke:c(4),'stroke-width':1});path('M54 108 H168 M111 51 V165','none',c(4),1);path('M72 76 L87 67 L99 78 L94 92 L104 99 L91 111 L75 104 L70 89Z M116 111 L135 105 L150 121 L136 130 L133 148 L122 146Z',c(4),'none');path('M64 123 Q111 167 153 102','none',c(6),2,{'stroke-dasharray':'4 4'});pin(152,91,10);path('M62 68 Q87 25 125 50 L140 70 Q100 55 62 68Z',c(6),c(8),2);path('M62 68 Q97 54 140 70','none',c(8),9);circle(125,46,8,c(8));path('M83 179 H139 M111 166 V179','none',c(5),3);snow(182,51,7);
}else if(i===5){path('M110 70 L30 97 V66Z',c(7),'none',0,{opacity:.5});path('M124 70 L194 48 V81Z',c(7),'none',0,{opacity:.5});path('M89 164 L100 76 H130 L143 164Z',c(8),c(5),2);path('M96 110 H135 L138 131 H93Z',c(6),'none');path('M101 76 V54 H130 V76Z',c(7),c(5),2);path('M95 54 L115 34 L136 54Z',c(6),c(8),2);path('M96 80 H136','none',c(5),3);path('M109 54 V76 M123 54 V76','none',c(5),1.5);path('M109 164 V143 Q116 132 123 143 V164Z',c(5));path('M65 166 Q115 151 163 166 L168 176 H58Z',c(1),'none');for(let k=0;k<3;k++){let y=172+k*9;path(`M22 ${y} Q39 ${y-8} 55 ${y} T88 ${y} T121 ${y} T154 ${y} T187 ${y}`,'none',c(4),2);}snow(170,114,8);snow(51,129,5);
}else if(i===6){path('M24 173 Q60 138 107 162 T197 152 V187 H24Z',c(4),'none');path('M24 187 Q73 154 124 179 T197 168','none',c(8),2);path('M35 172 L71 181 M65 158 L97 169 M130 171 L142 185','none',c(1),1.5);path('M82 119 C35 80 63 40 107 39 C155 36 184 79 138 119 L126 139 H94Z',c(7),c(5),2);path('M107 39 C74 67 85 102 99 138 H111 C120 96 133 64 107 39Z',c(6),c(8),1.5);path('M82 119 H138 M94 139 H126','none',c(8),3);path('M96 139 L101 152 M125 139 L119 152','none',c(5),2);path('M98 151 H123 L120 166 H101Z',c(2),c(5),2);path('M101 157 H120','none',c(7),2);snow(174,117,7);tree(44,146,18);
}else if(i===7){for(let x=45;x<=175;x+=26)path(`M${x} 48 V174`,'none',c(1),1);for(let y=48;y<=174;y+=25)path(`M32 ${y} H187`,'none',c(1),1);circle(110,112,55,'none',c(4));circle(110,112,38,'none',c(4));for(let k=0;k<6;k++){const g=draw('g',{transform:`rotate(${k*60} 110 112)`});const p=document.createElementNS(ns,'path');p.setAttribute('d','M110 112 V57 M110 78 L95 65 M110 78 L125 65 M110 96 L96 84 M110 96 L124 84');p.setAttribute('fill','none');p.setAttribute('stroke',c(8));p.setAttribute('stroke-width','4');p.setAttribute('stroke-linecap','round');g.append(p);}circle(110,112,6,c(6));path('M32 154 V177 H57 M163 48 H188 V73','none',c(5),2);draw('text',{x:150,y:193,fill:c(5),'font-family':'Georgia','font-size':12}).textContent='N ↑';
}else if(i===8){path('M65 82 Q64 62 86 62 H126 Q150 62 151 87 V169 Q152 179 140 181 H69 Q58 179 59 165Z',c(4),c(5),2);path('M86 64 V54 Q106 39 126 54 V65','none',c(5),4);path('M62 90 Q104 112 150 90 V77 Q151 65 133 63 H81 Q62 63 62 80Z',c(6),c(8),2);path('M85 95 V127 M126 95 V127','none',c(7),6);path('M77 130 H132 V165 H77Z',c(1),c(8),2);path('M85 143 H124','none',c(5),2);circle(105,151,5,c(7));path('M132 124 L153 113 L177 123 L191 115 V170 L177 180 L153 170 L132 179Z',c(2),c(5),1.5);path('M153 114 V170 M177 123 V180','none',c(8),2);path('M139 164 Q150 137 161 151 T181 141','none',c(6),2,{'stroke-dasharray':'3 4'});pin(164,143,7);tree(38,134,19);snow(171,64,7);
}else if(i===9){path('M20 181 Q111 121 201 181 V192 H20Z',c(4),c(5),1.5);path('M37 184 Q110 147 184 184 M80 156 L69 190 M138 157 L151 190','none',c(8),1);path('M82 95 L126 69 L149 107 L105 133Z',c(7),c(5),2);path('M82 95 L105 133 L109 109 L126 69Z',c(2),c(8),1);path('M79 84 L43 63 L23 97 L62 120Z',c(4),c(5),2);path('M147 104 L181 121 L199 89 L164 68Z',c(4),c(5),2);path('M32 81 L70 103 M39 68 L58 112 M52 72 L69 98 M155 90 L188 109 M171 74 L153 108 M185 81 L167 115','none',c(8),1);path('M103 135 L109 145 M96 145 Q110 157 126 143','none',c(6),3);path('M100 153 Q111 163 123 153','none',c(6),1.5);snow(67,40,6);snow(174,47,5);circle(144,42,3,c(8));}return svg;}
const tiles=[];const areas=['one','two','three','four','five','six','seven','eight','nine','ten'];questions.forEach((q,i)=>{const tile=el('calcite-button',null,'door');tile.dataset.question=String(i);tile.style.gridArea=areas[i];tile.style.setProperty('--door-color',['#9296E0','#B9BDFA','var(--app-series-3)','#4B50AD','#B9BDFA','var(--app-series-3)','#4B50AD','#B9BDFA','#9296E0','var(--app-series-3)'][i]);tile.setAttribute('aria-label',`${i+1} langelis. Atverti klausimą`);const content=el('span',null,'door-content');const dateLabel=el('span',null,'number');dateLabel.append(el('span','Gruodžio'),document.createTextNode(' '),el('span',`${i+14} d.`));const statusLabel=el('span','Atverti klausimą','door-status');if(i===3||i===6){dateLabel.style.color='var(--app-series-8)';statusLabel.style.color='var(--app-series-8)';}tile.setAttribute('aria-label',`Gruodžio ${i+14} d. Atverti klausimą`);const imageSlot=el('span',null,'door-image');imageSlot.append(illustration(i));content.append(dateLabel,imageSlot,statusLabel);tile.append(content);board.append(tile);tiles.push(tile);on(tile,'click',()=>{active=i;render();dialog.showModal();});});
const dismiss=()=>{dialog.close();tiles[active].focus();};on(back,'click',dismiss);on(dialog,'click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();}});

root.append(intro,board,dialog);mount.replaceChildren(style,root);app.onCleanup(()=>{clean.forEach(f=>f());if(dialog.open)dialog.close();mount.replaceChildren();});
}