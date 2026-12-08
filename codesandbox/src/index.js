import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter, Routes, Route, NavLink, useParams} from 'react-router-dom';
import './styles.css';
const STORE='cpit405-lab8-links';
function load(){try{const value=JSON.parse(localStorage.getItem(STORE)||'[]');return Array.isArray(value)?value.filter(x=>typeof x.url==='string'&&typeof x.short==='string'&&x.short.startsWith('https://is.gd/')):[];}catch{return [];}}
function shorten(url,alias){return new Promise((resolve,reject)=>{
 const callback='shorten_'+crypto.randomUUID().replaceAll('-','');const script=document.createElement('script');
 function cleanup(){clearTimeout(timer);delete window[callback];script.remove();}
 const timer=setTimeout(()=>{cleanup();reject(new Error('Shortening service timed out. Try again later.'));},20000);
 window[callback]=data=>{cleanup();if(data.errorcode)return reject(new Error(data.errormessage||'Unable to shorten URL.'));if(!data.shorturl?.startsWith('https://is.gd/'))return reject(new Error('Invalid shortening response.'));resolve(data.shorturl);};
 script.onerror=()=>{cleanup();reject(new Error('Cannot reach the shortening service. Check your connection.'));};
 const params=new URLSearchParams({format:'json',callback,url});if(alias)params.set('shorturl',alias);
 script.src='https://is.gd/create.php?'+params;document.head.append(script);
});}
function Home(){
 const [links,setLinks]=useState(load),[url,setUrl]=useState(''),[alias,setAlias]=useState(''),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
 async function submit(event){event.preventDefault();if(busy)return;setMessage('');try{
  const parsed=new URL(url.trim());if(!['http:','https:'].includes(parsed.protocol))throw new Error('Enter a valid HTTP or HTTPS URL.');
  const custom=alias.trim();if(custom&&!/^[a-zA-Z0-9_]{5,30}$/.test(custom))throw new Error('Use 5–30 letters, numbers or underscores for the alias.');
  setBusy(true);const short=await shorten(parsed.href,custom);
  const updated=[{short,url:parsed.href},...links.filter(x=>x.short!==short)];
  setLinks(updated);try{localStorage.setItem(STORE,JSON.stringify(updated));setMessage('Your short link is ready.');}catch{setMessage('Link created. Browser storage is unavailable, so copy it before leaving.');}
  setUrl('');setAlias('');
 }catch(error){setMessage(error instanceof TypeError?'Enter a valid URL, including https://.':error.message);}finally{setBusy(false);}}
 async function copy(value){try{await navigator.clipboard.writeText(value);setMessage('Link copied.');}catch{setMessage('Copy unavailable. Select and copy the link below.');}}
 return <><h1>Small links. Big possibilities.</h1><p>Shorten a URL or choose a memorable custom alias.</p><form onSubmit={submit}><label htmlFor="url">Long URL</label><input id="url" type="url" value={url} onChange={e=>setUrl(e.target.value)} required placeholder="https://example.com/a-long-address"/><label htmlFor="alias">Custom alias (optional)</label><input id="alias" value={alias} onChange={e=>setAlias(e.target.value)} placeholder="my-link" maxLength={30}/><p><button disabled={busy}>{busy?'Shortening…':'Shorten URL'}</button></p><small>Creates publicly shareable links with is.gd. Your submitted URL and optional alias are sent to that service. Link history is saved in this browser.</small></form><p role="status">{message}</p><section className="panel"><h2>Your links</h2>{links.length?links.map(link=><article className="saved" key={link.short}><a href={link.short}>{link.short}</a><p>{link.url}</p><button className="secondary" onClick={()=>copy(link.short)}>Copy</button></article>):<p>No links yet. Create your first one above.</p>}</section></>;
}
function App(){return <HashRouter><main><header><strong>Link Shrinker <span className="eyebrow">/ Lab 08</span></strong><nav><NavLink to="/">Home</NavLink><NavLink to="/about">About us</NavLink></nav></header><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<section className="panel"><h1>About us</h1><p>A CPIT 405 React project by Abdullah Alfattani. This app uses useState, form events and React Router to create custom links and navigate between pages.</p><p>Public short links are created by is.gd, including optional custom aliases. History is saved locally; the resulting short URLs can be shared with anyone.</p></section>}/><Route path="*" element={<p>Page not found.</p>}/></Routes></main></HashRouter>}
createRoot(document.getElementById('root')).render(<App/>);
