'use client'
import {useState,useEffect,useRef} from 'react'
const names=['Focus','Short break','Long break']
export default function Timer(){
 const [lengths,change]=useState([25,5,15]),[mode,select]=useState(0),[left,set]=useState(1500)
 const [deadline,run]=useState(0),[rounds,count]=useState(0),[total,sum]=useState(0)
 const [sound,mute]=useState(true),[status,announce]=useState('Ready to focus')
 const audio=useRef<AudioContext|null>(null),finished=useRef(0)
 const duration=lengths[mode]*60
 const display=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0')
 function reset(i:number){run(0);select(i);set(lengths[i]*60);announce(names[i]+' ready')}
 function start(){
  if(!mode && (left===duration || !left))window.dispatchEvent(new Event('focus_round_started'))
  if(sound && window.AudioContext){
   try{audio.current??=new AudioContext();void audio.current.resume()}catch{}
  }
  finished.current=0
  run(Date.now()+(left||duration)*1000);announce(names[mode]+' in progress')
 }
 useEffect(()=>{
  if(!deadline)return
  const tick=()=>{
   const remaining=Math.max(0,Math.min(duration,Math.ceil((deadline-Date.now())/1000)))
   set(remaining)
   if(!remaining && finished.current!==deadline){
    finished.current=deadline;run(0)
    if(!mode){window.dispatchEvent(new Event('focus_round_completed'));count(n=>n+1);sum(n=>n+duration/60)}
    announce(names[mode]+' complete')
    const ctx=audio.current
    if(sound&&ctx){
     const tone=ctx.createOscillator(),gain=ctx.createGain()
     tone.frequency.value=660;gain.gain.value=.16;gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+1)
     tone.connect(gain).connect(ctx.destination);tone.start();tone.stop(ctx.currentTime+1)
    }
   }
  }
  tick();const id=setInterval(tick,250);document.addEventListener('visibilitychange',tick)
  return ()=>{clearInterval(id);document.removeEventListener('visibilitychange',tick)}
 },[deadline,mode,duration,sound])
 useEffect(()=>{const original=document.title;document.title=(left?display:'Done')+' · '+names[mode]+' | FocusBill';return ()=>{document.title=original}},[display,mode,left])
 useEffect(()=>()=>{void audio.current?.close()},[])
 const next=mode?0:rounds%4?1:2
 return <div className="panel clock">
 <div className="actions">{names.map((name,i)=><button key={name} disabled={!!deadline} aria-pressed={i===mode} onClick={()=>reset(i)}>{name}</button>)}</div>
 <div className="dial" style={{background:'conic-gradient(#61f2d2 '+left/duration*360+'deg,#365aa7 0deg)'}}><div><strong role="timer">{display}</strong><span role="status">{status}</span></div></div>
 <div className="actions"><button className="primary" onClick={()=>{if(deadline){run(0);announce('Paused')}else start()}}>{deadline?'Pause':left===duration?'Start':left?'Resume':'Repeat'}</button>
 {!left&&<button onClick={()=>reset(next)}>Next · {names[next]}</button>}
 <button onClick={()=>reset(mode)}>Reset</button></div>
 <p style={{margin:'20px auto'}}>{rounds} completed focus rounds · {total} focus minutes</p>
 <label><input style={{width:'auto'}} type="checkbox" checked={sound} onChange={e=>mute(e.target.checked)}/> End chime</label>
 <form className="actions" key={mode} onSubmit={e=>{
  e.preventDefault();const m=Number(new FormData(e.currentTarget).get('minutes'))
  change(lengths.map((v,i)=>i===mode?m:v));set(m*60);announce(names[mode]+' ready')
 }}><label>Minutes <input name="minutes" type="number" disabled={!!deadline} style={{width:92}} min="1" max="120" required defaultValue={lengths[mode]}/></label>
 <button disabled={!!deadline}>Set duration</button></form>
 <small>Changing mode or duration resets the current round.</small>
 </div>
}
