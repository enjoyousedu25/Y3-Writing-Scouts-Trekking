import { useState, useEffect, useRef } from "react";

const ROOMS = [
  {
    id:1, name:"The Dark Jungle", emoji:"🌿", lockColor:"#4fc3f7", bg:"#0a1a0a", border:"#1a4a1a",
    desc:"It was a bright Saturday morning when a group of scouts set off on a jungle trek with their leader. The tall trees swayed gently above them, and colourful birds sang in the treetops. But soon, the path grew narrow and dark...",
    doorDesc:"A wooden door covered in vines. Glowing symbols spell out missing words — fill them in to pass!",
    type:"blanks",
    blanks:[
      { id:"b1", sentence:["The ","_blank_"," were trekking deeper into the forest, their boots crunching on dry leaves."], options:["scouts","tigers","birds","monkeys"], answer:"scouts",
        storyLine:"The scouts were trekking deeper into the forest, their boots crunching on dry leaves." },
      { id:"b2", sentence:["Suddenly, a ","_blank_"," tiger leapt out from behind the bushes and landed right in front of them!"], options:["ferocious","friendly","tiny","sleepy"], answer:"ferocious",
        storyLine:"Suddenly, a ferocious tiger leapt out from behind the bushes and landed right in front of them!" },
      { id:"b3", sentence:["It ","_blank_",", baring its sharp white teeth and fixing its beady green eyes on the boys."], options:["growled menacingly","purred softly","yawned lazily","sang sweetly"], answer:"growled menacingly",
        storyLine:"It growled menacingly, baring its sharp white teeth and fixing its beady green eyes on the boys." },
      { id:"b4", sentence:["The frightened boys ","_blank_",", hearts hammering, too scared to move a single muscle."], options:["stood rooted with fear","ran very fast","climbed a tree","laughed loudly"], answer:"stood rooted with fear",
        storyLine:"The frightened boys stood rooted with fear, hearts hammering, too scared to move a single muscle." },
    ],
    unlockMsg:"The vines fall away! The door creaks open...",
    hint:"Who was on the trek? What kind of tiger would make you freeze with fear?",
    storyPara:"It was a bright Saturday morning when a group of scouts set off on a jungle trek. The tall trees swayed gently above them and colourful birds sang in the treetops. But soon, the path grew narrow and the jungle grew dark and still.",
  },
  {
    id:2, name:"The Tiger's Lair", emoji:"🐯", lockColor:"#ef5350", bg:"#1a0a0a", border:"#4a1a1a",
    desc:"The tiger crouched low, its amber eyes locked onto the boys. Nobody dared breathe. Then Tim, the bravest scout of them all, slowly turned his head and looked at his friends. He had an idea.",
    doorDesc:"A heavy stone door with a tiger carving. Only the correct brave choice will open it.",
    type:"choice",
    question:"The tiger crouches low, ready to pounce. Tim looks around and notices sticks and stones on the ground. What does he whisper to the scouts?",
    choices:[
      { label:"'Gather sticks and stones around you — quietly!'", emoji:"🪨", correct:true, result:"Brilliant! The scouts gingerly bend down, picking up their weapons without taking their eyes off the tiger!", gems:2,
        storyLine:"'Keep still. Don't run,' Tim whispered. 'Gather the sticks and stones around you. I've got an idea.' The other boys followed his instructions without a sound." },
      { label:"'Run into the trees as fast as you can!'", emoji:"🏃", correct:false, result:"Running triggers the tiger's instinct to chase! The door stays locked. Try again..." },
      { label:"'Shout at it and wave your arms!'", emoji:"📢", correct:false, result:"Without anything to throw, the tiger doesn't budge. The door stays shut. Try again!" },
    ],
    unlockMsg:"The tiger carving glows green! The stone door rumbles open...",
    hint:"In the story, Tim tells the boys to pick something up from the ground before he counts to three.",
    storyPara:"The bravest of them all was Tim. He slowly scanned the ground around them and spotted sticks and stones scattered everywhere.",
  },
  {
    id:3, name:"The Ancient Temple", emoji:"🏛️", lockColor:"#ffd54f", bg:"#1a1500", border:"#4a3a00",
    desc:"The scouts crouched down gingerly, eyes still fixed on the tiger, and gathered everything they could reach. The tiger stared back at them, growling softly. Then Tim held up three fingers... two... one...",
    doorDesc:"A golden door with stone word-tiles scattered on the floor. Arrange them to form the battle cry!",
    type:"mixmatch",
    parts:[
      { id:"p1", text:"The scouts", color:"#1a3a5a" },
      { id:"p2", text:"summoned all their energy,", color:"#3a1a5a" },
      { id:"p3", text:"hurled the stones and sticks", color:"#5a3a00" },
      { id:"p4", text:"at the ferocious tiger!", color:"#1a4a1a" },
    ],
    correct:["p1","p2","p3","p4"],
    unlockMsg:"The golden tiles glow! The ancient door swings open...",
    hint:"Think: WHO did it → HOW they did it → WHAT they threw → WHERE they threw it.",
    storyPara:"'One, two, three!' Tim cried.",
    storyLine:"The scouts summoned all their energy, hurled the stones and sticks at the ferocious tiger! Some of them shouted and yelled at the same time to scare it even more.",
  },
  {
    id:4, name:"The Escape Portal", emoji:"🌟", lockColor:"#66bb6a", bg:"#001a0a", border:"#004a1a",
    desc:"Stones and sticks flew through the air! The scouts shouted and yelled as loud as they could. The tiger stumbled backwards, surprised and confused. It had never faced such brave scouts before. Now write — what happened next?",
    doorDesc:"A glowing portal surrounded by jungle animals — they want to hear how the story ends!",
    type:"creative",
    choices:[
      { label:"The tiger yelped in pain and scrambled back into the thick undergrowth, never to be seen again.", emoji:"🏃", gems:2,
        storyLine:"The tiger yelped in pain and scrambled back into the thick undergrowth, never to be seen again. The scouts cheered, jumping up and hugging each other with relief." },
      { label:"The tiger blinked slowly, sat down and began to purr. Tim smiled — it just wanted a friend!", emoji:"🐯❤️", gems:3,
        storyLine:"The tiger blinked slowly and sat down, its tail curling gently. It began to purr like a giant cat. Tim smiled and reached out his hand. Perhaps it had just been lonely all along." },
      { label:"A giant parrot swooped down, squawked furiously at the tiger and led the scouts safely out of the jungle!", emoji:"🦜", gems:3,
        storyLine:"Out of nowhere, a giant parrot swooped down from the treetops, squawking furiously. The tiger stumbled back in shock. The parrot circled the boys, guiding them safely along a hidden path out of the jungle." },
      { label:"Write your own ending! (Earn 5 💎)", emoji:"✏️", gems:5, storyLine:"" },
    ],
    unlockMsg:"The portal blazes with light — you've escaped the jungle!",
    hint:"Use exciting words like 'yelped in pain', 'scrambled', 'cheered' or make up something totally new!",
    storyPara:"",
  },
];

const SOUNDS = {
  correct:()=>{ try{ const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.setValueAtTime(520,a.currentTime);o.frequency.setValueAtTime(660,a.currentTime+0.1);g.gain.setValueAtTime(0.3,a.currentTime);g.gain.exponentialRampToValueAtTime(0.001,a.currentTime+0.4);o.start();o.stop(a.currentTime+0.4); }catch(e){} },
  wrong:()=>{ try{ const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.type="sawtooth";o.connect(g);g.connect(a.destination);o.frequency.setValueAtTime(200,a.currentTime);g.gain.setValueAtTime(0.2,a.currentTime);g.gain.exponentialRampToValueAtTime(0.001,a.currentTime+0.3);o.start();o.stop(a.currentTime+0.3); }catch(e){} },
  unlock:()=>{ try{ const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);[440,550,660,880].forEach((f,i)=>o.frequency.setValueAtTime(f,a.currentTime+i*0.1));g.gain.setValueAtTime(0.3,a.currentTime);g.gain.exponentialRampToValueAtTime(0.001,a.currentTime+0.6);o.start();o.stop(a.currentTime+0.6); }catch(e){} },
  drop:()=>{ try{ const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.setValueAtTime(400,a.currentTime);g.gain.setValueAtTime(0.15,a.currentTime);g.gain.exponentialRampToValueAtTime(0.001,a.currentTime+0.15);o.start();o.stop(a.currentTime+0.15); }catch(e){} },
};

const LS_KEY="jungle_escape_lb_v2";
const getBoard=()=>{ try{ return JSON.parse(localStorage.getItem(LS_KEY)||"[]"); }catch{ return []; } };
const saveBoard=(entry)=>{ const b=getBoard();b.push(entry);b.sort((a,b)=>a.time-b.time||b.gems-a.gems);localStorage.setItem(LS_KEY,JSON.stringify(b.slice(0,10))); };
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;

export default function App() {
  const [screen,setScreen]=useState("menu");
  const [mode,setMode]=useState(null);
  const [name,setName]=useState("");
  const [playerName,setPlayerName]=useState("");
  const [room,setRoom]=useState(0);
  const [gems,setGems]=useState(0);
  const [unlocked,setUnlocked]=useState(false);
  const [answers,setAnswers]=useState({});
  const [choicePicked,setChoicePicked]=useState(null);
  const [wrongChoices,setWrongChoices]=useState([]);
  const [mixOrder,setMixOrder]=useState(null);
  const [selectedTile,setSelectedTile]=useState(null);
  const [mixCorrect,setMixCorrect]=useState(false);
  const [endingPicked,setEndingPicked]=useState(null);
  const [customText,setCustomText]=useState("");
  const [aiFeedback,setAiFeedback]=useState("");
  const [loadingAI,setLoadingAI]=useState(false);
  const [toast,setToast]=useState(null);
  const [escaped,setEscaped]=useState(false);
  const [timer,setTimer]=useState(0);
  const [timerOn,setTimerOn]=useState(false);
  const [shaking,setShaking]=useState(false);
  const [hintsUsed,setHintsUsed]=useState(0);
  const [showHint,setShowHint]=useState(false);
  const [leaderboard,setLeaderboard]=useState([]);
  const [storyLog,setStoryLog]=useState({});
  const [finalCustomEnding,setFinalCustomEnding]=useState("");
  const timerRef=useRef(null);
  const cur=ROOMS[room];

  useEffect(()=>{ if(timerOn&&!escaped){ timerRef.current=setInterval(()=>setTimer(t=>t+1),1000); } return()=>clearInterval(timerRef.current); },[timerOn,escaped]);
  useEffect(()=>{ if(cur?.type==="mixmatch"&&!mixOrder) setMixOrder([...cur.parts].sort(()=>Math.random()-0.5).map(p=>p.id)); },[room]);

  const showToast=(msg,ok)=>{ setToast({msg,ok}); setTimeout(()=>setToast(null),2200); };
  const shake=()=>{ setShaking(true); setTimeout(()=>setShaking(false),500); };

  const startGame=m=>{ setMode(m); setScreen("name"); };

  const beginGame=()=>{
    if(!name.trim()){ showToast("Please enter your name!",false); return; }
    setPlayerName(name.trim());
    setScreen("game"); setTimerOn(true);
    setRoom(0);setGems(0);setUnlocked(false);setAnswers({});setChoicePicked(null);
    setWrongChoices([]);setMixOrder(null);setSelectedTile(null);setMixCorrect(false);
    setEndingPicked(null);setCustomText("");setAiFeedback("");setHintsUsed(0);
    setShowHint(false);setTimer(0);setEscaped(false);setStoryLog({});setFinalCustomEnding("");
  };

  const handleBlank=(id,opt,answer)=>{
    if(answers[id]===answer) return;
    if(opt===answer){
      setAnswers(p=>({...p,[id]:opt}));
      SOUNDS.correct(); setGems(g=>g+1); showToast("Correct! +1 💎",true);
    } else {
      setAnswers(p=>({...p,[id]:opt}));
      SOUNDS.wrong(); shake(); showToast("Oops! Try a different word!",false);
      setTimeout(()=>setAnswers(p=>({...p,[id]:null})),900);
    }
  };

  const allBlanksCorrect=()=>cur.blanks?.every(b=>answers[b.id]===b.answer);
  const nextBlank=cur.blanks?.find(b=>answers[b.id]!==b.answer);

  const handleChoice=c=>{
    if(choicePicked||wrongChoices.includes(c.label)) return;
    if(!c.correct){ SOUNDS.wrong(); shake(); setWrongChoices(p=>[...p,c.label]); showToast(c.result,false); return; }
    SOUNDS.correct(); setChoicePicked(c); setGems(g=>g+c.gems);
    setStoryLog(p=>({...p,[cur.id]:c.storyLine}));
    showToast(c.result,true);
  };

  const handleTileClick=id=>{
    if(mixCorrect) return;
    if(!selectedTile){ setSelectedTile(id); SOUNDS.drop(); return; }
    if(selectedTile===id){ setSelectedTile(null); return; }
    setMixOrder(prev=>{ const a=[...prev],i=a.indexOf(selectedTile),j=a.indexOf(id);[a[i],a[j]]=[a[j],a[i]];return a; });
    SOUNDS.drop(); setSelectedTile(null);
  };

  const checkMix=()=>{
    if(JSON.stringify(mixOrder)===JSON.stringify(cur.correct)){
      setMixCorrect(true); SOUNDS.correct(); setGems(g=>g+2); showToast("Perfect sentence! +2 💎",true);
      setStoryLog(p=>({...p,[cur.id]:cur.storyLine}));
    } else { shake(); SOUNDS.wrong(); showToast("Not quite — try a different order!",false); }
  };

  const handleEnding=c=>{
    setEndingPicked(c);
    if(c.emoji!=="✏️"){ setGems(g=>g+c.gems); setStoryLog(p=>({...p,[cur.id]:c.storyLine})); }
  };

  const submitCustom=async()=>{
    if(!customText.trim()) return;
    setLoadingAI(true);
    setStoryLog(p=>({...p,[cur.id]:customText}));
    setFinalCustomEnding(customText);
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:120,messages:[{role:"user",content:`You are a fun jungle parrot helping a Year 3 student (age 7-8). The student wrote this story ending: "${customText}". Give 2 short warm encouraging sentences as the parrot. Start with "Squawk!" Mention one specific thing they wrote. Use very simple words only.`}]})});
      const d=await res.json();
      setAiFeedback(d.content?.find(c=>c.type==="text")?.text||"Squawk! What a brilliant ending! The jungle animals are amazed!");
      setGems(g=>g+5); SOUNDS.correct();
    } catch{ setAiFeedback("Squawk! Brilliant ending! The whole jungle is cheering for you!"); setGems(g=>g+5); }
    setLoadingAI(false);
  };

  const canUnlock=()=>{
    if(cur.type==="blanks") return allBlanksCorrect();
    if(cur.type==="choice") return !!choicePicked;
    if(cur.type==="mixmatch") return mixCorrect;
    if(cur.type==="creative") return (endingPicked&&endingPicked.emoji!=="✏️")||(!!aiFeedback);
    return false;
  };

  const doUnlock=()=>{
    if(cur.type==="blanks"){
      const lines=cur.blanks.map(b=>b.storyLine).join(" ");
      setStoryLog(p=>({...p,[cur.id]:lines}));
    }
    SOUNDS.unlock(); setUnlocked(true);
    setTimeout(()=>{
      if(room<ROOMS.length-1){
        setRoom(r=>r+1); setUnlocked(false); setAnswers({}); setChoicePicked(null);
        setWrongChoices([]); setMixOrder(null); setSelectedTile(null); setMixCorrect(false);
        setEndingPicked(null); setCustomText(""); setAiFeedback(""); setShowHint(false);
      } else {
        setEscaped(true); setTimerOn(false);
        const bonus=Math.max(0,5-hintsUsed);
        const total=gems+bonus; setGems(total);
        saveBoard({name:playerName,mode,time:timer,gems:total});
        setLeaderboard(getBoard());
      }
    },1800);
  };

  const buildFullStory=()=>{
    const ending = storyLog[4] || finalCustomEnding;
    return [
      `It was a bright Saturday morning when a group of scouts set off on a jungle trek with their leader. The tall trees swayed gently above them, and colourful birds sang in the treetops. But soon, the path grew narrow and the jungle grew dark and still.`,
      storyLog[1]||"",
      `The bravest of them all was Tim. He slowly scanned the ground around them.`,
      storyLog[2]||"",
      `'One, two, three!' Tim cried.`,
      storyLog[3]||"",
      ending||"",
      `What a thrilling experience!`
    ].filter(Boolean).join("\n\n");
  };

  const s={
    wrap:{fontFamily:"sans-serif",minHeight:"100vh",background:"#050d05",color:"#e8f5e9",animation:shaking?"shake 0.4s":undefined},
    topBar:{background:"#0a1a0a",borderBottom:`1px solid ${cur?.border||"#1a4a1a"}`,padding:"10px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:6},
    door:{margin:"12px 16px",borderRadius:14,border:`2px solid ${unlocked?"#66bb6a":cur?.lockColor||"#4fc3f7"}`,background:cur?.bg||"#0a1a0a",padding:"18px 16px",textAlign:"center",transition:"all 0.6s"},
    panel:{margin:"0 16px 12px",background:cur?.bg||"#0a1a0a",border:`1px solid ${cur?.border||"#1a4a1a"}`,borderRadius:12,padding:"14px 16px"},
    choiceBtn:(wrong,picked)=>({display:"block",width:"100%",textAlign:"left",padding:"11px 14px",margin:"6px 0",borderRadius:9,border:`1.5px solid ${picked?"#66bb6a":wrong?"#3a1a1a":cur?.lockColor||"#4fc3f7"}`,background:picked?"#0a2a0a":wrong?"#1a0a0a":"#050d05",color:wrong?"#4a2a2a":"#e8f5e9",cursor:wrong||picked?"default":"pointer",fontSize:14,boxSizing:"border-box",opacity:wrong?0.45:1}),
    tile:(id,sel,done)=>({padding:"10px 14px",margin:"5px",borderRadius:9,border:`2px solid ${done?"#66bb6a":sel===id?"#ffd54f":cur?.lockColor||"#4fc3f7"}`,background:done?"#0a2a0a":sel===id?"#2a2a00":"#050d05",color:"#e8f5e9",cursor:done?"default":"pointer",fontSize:14,fontWeight:sel===id?500:400,transition:"all 0.2s",boxSizing:"border-box",display:"inline-flex",alignItems:"center",gap:8}),
    unlockBtn:{display:"block",margin:"14px auto 0",padding:"11px 28px",borderRadius:10,border:`2px solid ${cur?.lockColor||"#4fc3f7"}`,background:"#050d05",color:cur?.lockColor||"#4fc3f7",cursor:"pointer",fontSize:15,fontWeight:500},
    hintBtn:{padding:"7px 14px",borderRadius:8,border:"1px dashed #ffd54f",background:"#1a1500",color:"#ffd54f",cursor:"pointer",fontSize:13},
    toast:ok=>({position:"fixed",bottom:20,left:"50%",transform:"translateX(-50%)",background:ok?"#0a2a0a":"#2a0a0a",color:ok?"#a5d6a7":"#ef9a9a",padding:"10px 22px",borderRadius:20,fontSize:14,fontWeight:500,border:`1px solid ${ok?"#2d6a2d":"#6a2d2d"}`,zIndex:99,pointerEvents:"none",maxWidth:"80vw",textAlign:"center"}),
  };

  if(screen==="menu") return (
    <div style={s.wrap}>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}`}</style>
      <div style={{textAlign:"center",padding:"40px 20px"}}>
        <div style={{fontSize:56}}>🔐</div>
        <h1 style={{color:"#a5d6a7",fontWeight:500,fontSize:24,margin:"10px 0 4px"}}>Jungle Escape Room</h1>
        <p style={{color:"#66bb6a",fontSize:13,margin:"0 0 6px"}}>Cambridge Year 3 — Lesson 8 Writing Adventure</p>
        <p style={{color:"#4a7a4a",fontSize:13,margin:"0 0 24px"}}>Solve 4 rooms to escape — then read your full story!</p>
        <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:10,marginBottom:20}}>
          {[["solo","🧍 Solo Explorer","Play by yourself"],["2p","👫 Two Players","Take turns!"],["ai","🤖 Vs Jungle Spirit","Race the AI!"]].map(([m,label,sub])=>(
            <button key={m} onClick={()=>startGame(m)} style={{padding:"14px 18px",borderRadius:12,border:"1.5px solid #1a4a1a",background:"#0a1a0a",color:"#e8f5e9",cursor:"pointer",minWidth:130}}>
              <div style={{fontSize:15,fontWeight:500}}>{label}</div>
              <div style={{fontSize:12,color:"#66bb6a",marginTop:4}}>{sub}</div>
            </button>
          ))}
        </div>
        <button onClick={()=>{ setLeaderboard(getBoard()); setScreen("leaderboard"); }} style={{padding:"9px 20px",borderRadius:9,border:"1px solid #ffd54f",background:"#1a1500",color:"#ffd54f",cursor:"pointer",fontSize:14}}>🏆 Leaderboard</button>
        <div style={{marginTop:24,display:"flex",justifyContent:"center",gap:8,flexWrap:"wrap"}}>
          {ROOMS.map((r,i)=>(
            <div key={i} style={{fontSize:12,color:"#4a7a4a",display:"flex",alignItems:"center",gap:4}}>
              <span>{r.emoji}</span><span>Room {i+1}: {r.name}</span>{i<3&&<span style={{color:"#1a3a1a"}}>→</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if(screen==="name") return (
    <div style={{...s.wrap,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}`}</style>
      <div style={{background:"#0a1a0a",border:"1px solid #1a4a1a",borderRadius:14,padding:"28px 24px",maxWidth:340,width:"100%",margin:"0 16px",textAlign:"center"}}>
        <div style={{fontSize:40}}>🌿</div>
        <h2 style={{color:"#a5d6a7",fontWeight:500,margin:"10px 0"}}>What's your name, Explorer?</h2>
        <input value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&beginGame()} placeholder="Enter your name..." maxLength={20}
          style={{width:"100%",padding:"10px",borderRadius:8,border:"1px solid #1a4a1a",background:"#050d05",color:"#e8f5e9",fontSize:15,boxSizing:"border-box",marginBottom:12}}/>
        <button onClick={beginGame} style={{padding:"10px 28px",borderRadius:9,border:"2px solid #4fc3f7",background:"#050d05",color:"#4fc3f7",cursor:"pointer",fontSize:15,fontWeight:500}}>Start Adventure! 🚀</button>
        <button onClick={()=>setScreen("menu")} style={{display:"block",margin:"10px auto 0",background:"none",border:"none",color:"#4a7a4a",cursor:"pointer",fontSize:13}}>← Back</button>
      </div>
    </div>
  );

  if(screen==="leaderboard") return (
    <div style={{...s.wrap,padding:"24px 16px"}}>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}}`}</style>
      <div style={{maxWidth:480,margin:"0 auto"}}>
        <h2 style={{color:"#ffd54f",fontWeight:500,textAlign:"center",margin:"0 0 16px"}}>🏆 Jungle Leaderboard</h2>
        {leaderboard.length===0
          ? <p style={{color:"#4a7a4a",textAlign:"center"}}>No scores yet — be the first to escape!</p>
          : <div style={{background:"#0a1a0a",borderRadius:12,border:"1px solid #1a4a1a",overflow:"hidden"}}>
              <div style={{display:"grid",gridTemplateColumns:"32px 1fr auto auto",gap:"0 12px",padding:"8px 14px",background:"#1a3a1a",fontSize:12,color:"#66bb6a",fontWeight:500}}>
                <span>#</span><span>Name</span><span>Time</span><span>💎</span>
              </div>
              {leaderboard.map((e,i)=>(
                <div key={i} style={{display:"grid",gridTemplateColumns:"32px 1fr auto auto",gap:"0 12px",padding:"10px 14px",borderTop:"1px solid #0d2a0d",fontSize:14,color:i===0?"#ffd54f":"#e8f5e9",background:i===0?"#1a1500":"transparent",alignItems:"center"}}>
                  <span style={{fontWeight:500}}>{i===0?"🥇":i===1?"🥈":i===2?"🥉":i+1}</span>
                  <span>{e.name} <span style={{fontSize:11,color:"#4a7a4a"}}>({e.mode})</span></span>
                  <span style={{color:"#4fc3f7"}}>{fmt(e.time)}</span>
                  <span>{e.gems}</span>
                </div>
              ))}
            </div>}
        <div style={{textAlign:"center",marginTop:16}}>
          <button onClick={()=>setScreen("menu")} style={{padding:"9px 22px",borderRadius:9,border:"1px solid #1a4a1a",background:"#0a1a0a",color:"#a5d6a7",cursor:"pointer",fontSize:14}}>← Back to Menu</button>
        </div>
      </div>
    </div>
  );

  if(escaped) return (
    <div style={{...s.wrap,padding:"24px 16px"}}>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}}`}</style>
      <div style={{maxWidth:560,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{fontSize:56}}>🎉</div>
          <h1 style={{color:"#ffd54f",fontWeight:500,fontSize:22,margin:"8px 0 4px"}}>You Escaped, {playerName}!</h1>
          <p style={{color:"#a5d6a7",fontSize:14}}>Time: <strong>{fmt(timer)}</strong> &nbsp;|&nbsp; Gems: <strong>{gems} 💎</strong> &nbsp;|&nbsp; Hints: <strong>{hintsUsed}</strong></p>
          <p style={{color:"#66bb6a",fontSize:13,margin:0}}>
            {gems>=12?"🦜 The jungle parrot declares you a MASTER WRITER!":gems>=8?"🐒 The monkey is very impressed! Fantastic writing!":"🐘 The wise elephant is proud of you! Keep writing!"}
          </p>
        </div>

        <div style={{background:"#0a1a0a",border:"2px solid #66bb6a",borderRadius:14,padding:"20px",marginBottom:16}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14,borderBottom:"1px solid #1a4a1a",paddingBottom:10}}>
            <span style={{fontSize:20}}>📖</span>
            <h2 style={{color:"#a5d6a7",fontWeight:500,fontSize:16,margin:0}}>Your Complete Story</h2>
            <span style={{marginLeft:"auto",fontSize:12,color:"#4a7a4a",fontStyle:"italic"}}>by {playerName}</span>
          </div>
          <div style={{fontSize:14,lineHeight:1.9,color:"#e8f5e9"}}>
            {buildFullStory().split("\n\n").map((para,i)=>(
              <p key={i} style={{margin:"0 0 14px",textIndent:"1.5em"}}>{para}</p>
            ))}
          </div>
        </div>

        <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:10}}>
          <button onClick={()=>{ setLeaderboard(getBoard()); setScreen("leaderboard"); }} style={{padding:"9px 20px",borderRadius:9,border:"1px solid #ffd54f",background:"#1a1500",color:"#ffd54f",cursor:"pointer",fontSize:14}}>🏆 Leaderboard</button>
          <button onClick={()=>setScreen("menu")} style={{padding:"9px 20px",borderRadius:9,border:"1px solid #1a4a1a",background:"#0a1a0a",color:"#a5d6a7",cursor:"pointer",fontSize:14}}>Play Again 🌿</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={s.wrap}>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}`}</style>
      <div style={s.topBar}>
        <span style={{fontSize:15,fontWeight:500,color:"#a5d6a7"}}>{cur.emoji} Room {room+1}/4 — {cur.name}</span>
        <div style={{display:"flex",gap:14,fontSize:13,alignItems:"center"}}>
          <span style={{color:"#4fc3f7"}}>⏱ {fmt(timer)}</span>
          <span style={{color:"#ffd54f"}}>💎 {gems}</span>
          <span style={{color:"#ef9a9a",fontSize:12}}>💡 {hintsUsed}</span>
        </div>
      </div>

      <div style={s.door}>
        <div style={{fontSize:32}}>{unlocked?"🔓":"🔒"}</div>
        <div style={{fontSize:14,color:unlocked?"#66bb6a":cur.lockColor,fontWeight:500,marginTop:4}}>{unlocked?cur.unlockMsg:cur.doorDesc}</div>
        <div style={{display:"flex",justifyContent:"center",gap:6,marginTop:10}}>
          {ROOMS.map((_,i)=>(
            <div key={i} style={{width:8,height:8,borderRadius:"50%",background:i<room?"#66bb6a":i===room?cur.lockColor:"#1a3a1a",border:"1px solid #2d5a2d"}}/>
          ))}
        </div>
      </div>

      <div style={{padding:"6px 16px 8px",fontSize:13,color:"#81c784",lineHeight:1.7,fontStyle:"italic",borderBottom:"1px solid #0d2a0d",marginBottom:4}}>{cur.desc}</div>

      <div style={s.panel}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12,gap:8}}>
          <span style={{fontSize:14,color:"#a5d6a7",fontWeight:500,lineHeight:1.5}}>
            {cur.type==="blanks"&&"Fill in the blanks to unlock the door:"}
            {cur.type==="choice"&&cur.question}
            {cur.type==="mixmatch"&&"Tap a tile to select it (glows yellow), then tap another to swap. Build the correct sentence:"}
            {cur.type==="creative"&&"Choose or write your story ending:"}
          </span>
          {!showHint&&<button style={s.hintBtn} onClick={()=>{ setShowHint(true); setHintsUsed(h=>h+1); }}>💡 Hint</button>}
        </div>

        {showHint&&<div style={{background:"#1a1500",border:"1px dashed #ffd54f",borderRadius:8,padding:"9px 12px",marginBottom:12,fontSize:13,color:"#ffd54f",lineHeight:1.6}}>💡 {cur.hint}</div>}

        {cur.type==="blanks"&&(
          <div>
            {cur.blanks.map(b=>(
              <div key={b.id} style={{marginBottom:18,opacity:b.id!==nextBlank?.id&&answers[b.id]!==b.answer&&answers[b.id]===null?0.4:1}}>
                <p style={{fontSize:15,lineHeight:2.2,margin:"0 0 6px"}}>
                  {b.sentence.map((part,i)=>
                    part==="_blank_"
                      ? <span key={i} style={{display:"inline-block",minWidth:140,borderBottom:`2px solid ${answers[b.id]===b.answer?"#66bb6a":answers[b.id]?"#ef5350":cur.lockColor}`,color:answers[b.id]===b.answer?"#66bb6a":answers[b.id]?"#ef5350":cur.lockColor,padding:"0 8px",textAlign:"center",fontWeight:500,borderRadius:4,transition:"all 0.3s"}}>{answers[b.id]||"______"}</span>
                      : <span key={i}>{part}</span>
                  )}
                </p>
                {answers[b.id]===b.answer
                  ? <p style={{fontSize:12,color:"#66bb6a",margin:0}}>✅ Correct!</p>
                  : b.id===nextBlank?.id&&(
                    <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                      {b.options.map(o=>(
                        <button key={o} onClick={()=>handleBlank(b.id,o,b.answer)}
                          style={{padding:"7px 14px",borderRadius:8,border:`1.5px solid ${cur.lockColor}`,background:"#050d05",color:"#e8f5e9",cursor:"pointer",fontSize:13}}>
                          {o}
                        </button>
                      ))}
                    </div>
                  )
                }
              </div>
            ))}
          </div>
        )}

        {cur.type==="choice"&&(
          <div>
            {cur.choices.map((c,i)=>{
              const isWrong=wrongChoices.includes(c.label);
              const isPicked=choicePicked?.label===c.label;
              return (
                <button key={i} style={s.choiceBtn(isWrong,isPicked)} onClick={()=>handleChoice(c)}>
                  <span style={{fontSize:16,marginRight:8}}>{c.emoji}</span>{c.label}
                  {isPicked&&<span style={{float:"right",color:"#66bb6a"}}>✅</span>}
                  {isWrong&&<span style={{float:"right",color:"#ef5350"}}>❌ Wrong</span>}
                </button>
              );
            })}
          </div>
        )}

        {cur.type==="mixmatch"&&(
          <div>
            <div style={{background:"#0a1200",border:"1px solid #1a3a00",borderRadius:10,padding:"12px",marginBottom:10}}>
              <div style={{fontSize:12,color:"#66bb6a",marginBottom:8}}>👇 Tap a tile to select it (turns yellow), then tap another to swap positions:</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                {(mixOrder||[]).map((id,idx)=>{
                  const p=cur.parts.find(x=>x.id===id);
                  return (
                    <button key={id} style={{...s.tile(id,selectedTile,mixCorrect),background:mixCorrect?"#0a2a0a":selectedTile===id?"#2a2500":p.color+"55",borderColor:mixCorrect?"#66bb6a":selectedTile===id?"#ffd54f":p.color}} onClick={()=>handleTileClick(id)}>
                      <span style={{fontSize:11,background:p.color,color:"#e8f5e9",padding:"1px 6px",borderRadius:4,flexShrink:0}}>{idx+1}</span>
                      {p.text}
                    </button>
                  );
                })}
              </div>
            </div>
            <div style={{background:"#050d05",border:"1px solid #1a3a1a",borderRadius:8,padding:"10px 12px",marginBottom:10}}>
              <div style={{fontSize:11,color:"#4a7a4a",marginBottom:4}}>Your sentence reads:</div>
              <div style={{fontSize:14,color:mixCorrect?"#66bb6a":"#a5d6a7",fontStyle:"italic",lineHeight:1.6}}>
                "{(mixOrder||[]).map(id=>cur.parts.find(p=>p.id===id)?.text).join(" ")}"
              </div>
            </div>
            {!mixCorrect
              ? <button onClick={checkMix} style={{padding:"8px 18px",borderRadius:8,border:`1.5px solid ${cur.lockColor}`,background:"#050d05",color:cur.lockColor,cursor:"pointer",fontSize:13,fontWeight:500}}>✅ Check my sentence!</button>
              : <p style={{color:"#66bb6a",fontSize:14,fontWeight:500,margin:0}}>✅ Perfect sentence! The door is ready to open!</p>}
          </div>
        )}

        {cur.type==="creative"&&(
          <div>
            {!endingPicked&&cur.choices.map((c,i)=>(
              <button key={i} style={{display:"block",width:"100%",textAlign:"left",padding:"11px 14px",margin:"6px 0",borderRadius:9,border:`1.5px solid ${cur.lockColor}`,background:"#050d05",color:"#e8f5e9",cursor:"pointer",fontSize:14,boxSizing:"border-box"}} onClick={()=>handleEnding(c)}>
                <span style={{fontSize:16,marginRight:8}}>{c.emoji}</span>{c.label}
              </button>
            ))}
            {endingPicked&&endingPicked.emoji!=="✏️"&&(
              <div style={{background:"#050d05",border:`1px solid ${cur.lockColor}`,borderRadius:9,padding:"14px"}}>
                <p style={{color:"#a5d6a7",fontSize:14,margin:"0 0 8px",lineHeight:1.7}}>{endingPicked.label}</p>
                <p style={{color:"#ffd54f",fontSize:13,margin:"0 0 8px"}}>+{endingPicked.gems} 💎 earned!</p>
                <button onClick={()=>setEndingPicked(null)} style={{padding:"5px 12px",borderRadius:6,border:"1px solid #2d5a2d",background:"#0a1a0a",color:"#66bb6a",cursor:"pointer",fontSize:12}}>← Choose a different ending</button>
              </div>
            )}
            {endingPicked&&endingPicked.emoji==="✏️"&&(
              <div>
                <p style={{fontSize:13,color:"#81c784",margin:"0 0 8px"}}>Write what happened after the scouts threw the sticks and stones. Try to use at least 2 sentences!</p>
                <textarea value={customText} onChange={e=>setCustomText(e.target.value)} placeholder="The tiger yelped in pain and scrambled back into the thick undergrowth..." rows={4}
                  style={{width:"100%",background:"#050d05",color:"#e8f5e9",border:`1px solid ${cur.lockColor}`,borderRadius:8,padding:"10px",fontSize:14,boxSizing:"border-box",resize:"vertical",lineHeight:1.7}}/>
                {!aiFeedback&&(
                  <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
                    <button onClick={submitCustom} disabled={loadingAI||!customText.trim()} style={{padding:"8px 16px",borderRadius:8,border:`1.5px solid ${cur.lockColor}`,background:"#050d05",color:cur.lockColor,cursor:"pointer",fontSize:13,fontWeight:500}}>
                      {loadingAI?"🦜 The parrot is reading your story...":"Submit my ending! ✏️"}
                    </button>
                    <button onClick={()=>setEndingPicked(null)} style={{padding:"8px 12px",borderRadius:8,border:"1px solid #2d5a2d",background:"#0a1a0a",color:"#66bb6a",cursor:"pointer",fontSize:13}}>← Back</button>
                  </div>
                )}
                {aiFeedback&&(
                  <div style={{marginTop:10,background:"#050d05",border:"1px solid #66bb6a",borderRadius:9,padding:"12px"}}>
                    <p style={{color:"#ffd54f",fontSize:12,margin:"0 0 4px",fontWeight:500}}>🦜 Jungle Parrot says:</p>
                    <p style={{color:"#a5d6a7",fontSize:14,margin:"0 0 6px",lineHeight:1.6}}>{aiFeedback}</p>
                    <p style={{color:"#ffd54f",fontSize:13,margin:0}}>+5 💎 for your creative ending!</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {canUnlock()&&!unlocked&&(
          <button style={s.unlockBtn} onClick={doUnlock}>🔓 Unlock the Door!</button>
        )}
      </div>

      {toast&&<div style={s.toast(toast.ok)}>{toast.ok?"✅":"❌"} {toast.msg}</div>}
    </div>
  );
}
