"use client";
import {useEffect,useState} from "react";
import {calcTax,rs} from "../lib/tax";
import {QS,LESSON,SAMPLE} from "../lib/data";
const KEY="tq-lb";

function Quiz({tag,onDone}){
  const [i,setI]=useState(0),[sc,setSc]=useState(0),[p,setP]=useState(null),q=QS[i];
  const pick=j=>{if(p===null){setP(j);if(j===q.a)setSc(sc+1)}};
  const next=()=>i+1<QS.length?(setI(i+1),setP(null)):onDone(sc);
  return <div className="card"><p className="tag">{tag} · {i+1}/{QS.length}</p><h2>{q.q}</h2>
    {q.o.map((o,j)=><button key={j} disabled={p!==null} className={"opt"+(p!==null?j===q.a?" ok":j===p?" no":"":"")} onClick={()=>pick(j)}>{o}</button>)}
    {p!==null&&<><p><b>{p===q.a?"Correct. ":"Not quite. "}</b>{q.w}</p><button className="btn" onClick={next}>{i+1<QS.length?"Next":"Continue"}</button></>}</div>;
}

export default function Page(){
  const [scr,setScr]=useState("home"),[sal,setSal]=useState(150000),[name,setName]=useState(""),
    [pre,setPre]=useState(0),[post,setPost]=useState(0),[t0,setT0]=useState(0),[lb,setLb]=useState([]),
    [ai,setAi]=useState(""),[sure,setSure]=useState(false);
  useEffect(()=>{try{const s=localStorage.getItem(KEY);if(s)setLb(JSON.parse(s));else{localStorage.setItem(KEY,JSON.stringify(SAMPLE));setLb(SAMPLE)}}catch{setLb(SAMPLE)}},[]);
  const saveLb=l=>{setLb(l);try{localStorage.setItem(KEY,JSON.stringify(l))}catch{}};
  const a=sal*12,t=calcTax(a),pc=a?t/a*100:0;
  const secs=Math.round((Date.now()-t0)/1000);
  const finish=s=>{setPost(s);const e={n:name.trim()||"Player",pre,post:s,secs:Math.round((Date.now()-t0)/1000)};saveLb([...lb,e]);setAi("");setScr("result")};
  const explain=async()=>{
    const off=`You went from ${pre}/3 to ${post}/3. Remember: the first Rs 600,000 a year is tax-free for salaried people, and only the part inside a slab pays that slab's rate.`;
    setAi(off);
    try{const r=await fetch("/api/ai",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:`A Pakistani student scored ${pre}/3 before and ${post}/3 after a short income tax lesson. In under 60 words, encourage them and recap: for salaried people in FY2026-27 the first Rs 600,000 a year is tax-free and only the part inside a slab pays that rate.`})});const j=await r.json();if(j.text)setAi(j.text+"\n\n✨ Live AI")}catch{}
  };
  const board=[...lb].sort((x,y)=>y.post-x.post||x.secs-y.secs);
  const clear=()=>{if(!sure){setSure(true);setTimeout(()=>setSure(false),4000);return}saveLb([]);setSure(false)};

  return <main>
    {scr==="home"&&<>
      <h1>🧾 TaxQuest</h1><p className="sub">Learn tax. Play. Get certified.</p>
      <div className="card"><p className="tag" style={{textAlign:"center"}}>😰 Do you know how much tax you pay? Find out in 1 second</p>
        <div className="inp"><span>Rs</span><input inputMode="numeric" value={sal} onChange={e=>setSal(Math.min(5e6,+e.target.value.replace(/\D/g,"")||0))} aria-label="Monthly salary"/><span className="sub">/ month</span></div>
        <div className="chips">{[50000,100000,150000,250000,500000].map(v=><button key={v} onClick={()=>setSal(v)}>{v/1000}k</button>)}</div>
        <p className="sub" style={{textAlign:"center",margin:0}}>You take home</p><div className="big">{rs(sal-t/12)}<small className="sub"> /month</small></div>
        <div className="bar"><i style={{width:100-pc+"%",background:"var(--b)"}}/><i style={{width:pc+"%",background:"#ec4899"}}/></div>
        <div className="row" style={{border:0}}><span>Tax {rs(t/12)} /month</span><b>{pc.toFixed(1)}% effective</b></div>
        <p className="sub" style={{margin:0}}>FY2026-27 salaried slabs. Only the part above Rs 600,000 a year is taxed.</p></div>
      <div className="card"><h2>⚡ Quick Play · 3 minutes</h2><p className="sub">3 questions, a 60-second lesson, the same 3 questions. Watch your score jump.</p>
        <input className="txt" placeholder="Your name" value={name} onChange={e=>setName(e.target.value.replace(/[<>&"]/g,""))}/>
        <button className="btn" onClick={()=>{setT0(Date.now());setScr("pre")}}>Start Quick Play</button></div>
      <button className="btn o" onClick={()=>setScr("board")}>🏆 Leaderboard</button>
      <p className="sub" style={{textAlign:"center"}}>Educational game, not tax advice. Confirm rates with FBR.</p></>}
    {scr==="pre"&&<Quiz key="pre" tag="⚡ Before the lesson" onDone={s=>{setPre(s);setScr("lesson")}}/>}
    {scr==="lesson"&&<div className="card"><h2>📚 60-second lesson</h2>{LESSON.map((x,i)=><p key={i}>{x}</p>)}<button className="btn" onClick={()=>setScr("post")}>Take the quiz again</button></div>}
    {scr==="post"&&<Quiz key="post" tag="⚡ After the lesson" onDone={finish}/>}
    {scr==="result"&&<><div className="card cert"><div style={{fontSize:48}}>🏆</div><h2>Certificate of Achievement</h2><p className="sub">This certifies that</p><h1>{name.trim()||"Player"}</h1>
        <p>completed the TaxQuest Quick Play and improved from <b>{pre}/3</b> to <b>{post}/3</b> in {secs}s.</p><p className="sub" style={{fontSize:12}}>Completion certificate for a learning game. Not issued or endorsed by FBR.</p></div>
      {ai?<div className="card" style={{whiteSpace:"pre-line"}}>{ai}</div>:<button className="btn" onClick={explain}>✨ Explain my score</button>}
      <button className="btn o" onClick={()=>setScr("board")}>🏆 See the leaderboard</button><button className="btn o" onClick={()=>setScr("home")}>Home</button></>}
    {scr==="board"&&<><button className="btn o" style={{width:"auto",padding:"6px 14px"}} onClick={()=>setScr("home")}>← Home</button>
      <div className="card"><h2>🏆 Leaderboard</h2>{board.length===0&&<p className="sub">No players yet. Be the first!</p>}
        {board.map((r,i)=><div className="row" key={i}><span>{["🥇","🥈","🥉"][i]||i+1+"."} {r.n}{r.sample&&<small className="sub"> · sample</small>}</span><span><b>{r.post}/3</b> <small className="sub">from {r.pre}/3 · {Math.floor(r.secs/60)}:{String(r.secs%60).padStart(2,"0")}</small></span></div>)}</div>
      <details><summary className="sub">⚙️ Organizer tools</summary><button className="btn o" onClick={()=>saveLb([...SAMPLE,...lb.filter(x=>!x.sample)])}>➕ Load sample players</button><button className="btn o" onClick={clear}>{sure?"⚠️ Tap again to delete everyone":"🗑️ Clear leaderboard"}</button></details></>}
  </main>;
}
