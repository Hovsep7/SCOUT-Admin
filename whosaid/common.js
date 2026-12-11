/* Ո՞Վ ԸՍԱՒ — shared bits for host.html and index.html (player).
   Uses the same Firebase project as Scout Admin (anonymous sign-in). */
(function(){
"use strict";
const CFG = {
  apiKey: "AIzaSyCCUhIsJeqsGTu9Nr_v2kFXL5DbjcK_aiA",
  authDomain: "scout-admin-218a7.firebaseapp.com",
  projectId: "scout-admin-218a7",
  storageBucket: "scout-admin-218a7.firebasestorage.app",
  messagingSenderId: "554067005715",
  appId: "1:554067005715:web:6ab8e187878513b4b70ae6"
};
if(!firebase.apps.length) firebase.initializeApp(CFG);

function ready(){
  return new Promise((res, rej)=>{
    const off = firebase.auth().onAuthStateChanged(async u=>{
      off();
      try{
        if(!u) u = (await firebase.auth().signInAnonymously()).user;
        res({db: firebase.firestore(), uid: u.uid});
      }catch(e){ rej(e); }
    });
  });
}

/* ---------- random funny avatars (pure SVG, seeded) ---------- */
function hash(s){ let h = 1779033703 ^ s.length; for(let i=0;i<s.length;i++){ h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h<<13 | h>>>19; } return h>>>0; }
function rng(seed){ let a = hash(String(seed)); return ()=>{ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a>>>15, 1 | a); t = t + Math.imul(t ^ t>>>7, 61 | t) ^ t; return ((t ^ t>>>14)>>>0) / 4294967296; }; }
const COLORS = ["#ff6b6b","#ffa94d","#ffd43b","#69db7c","#38d9a9","#4dabf7","#748ffc","#da77f2","#f783ac","#a9e34b","#ff922b","#66d9e8"];
const INK = "#1d2330";

function avatarSVG(seed){
  const r = rng(seed), pick = a => a[Math.floor(r()*a.length)];
  const c = pick(COLORS), c2 = pick(COLORS.filter(x=>x!==c));
  let body = "";
  switch(Math.floor(r()*5)){
    case 0: body = `<circle cx="50" cy="54" r="36" fill="${c}"/>`; break;
    case 1: body = `<rect x="15" y="20" width="70" height="70" rx="22" fill="${c}"/>`; break;
    case 2: body = `<ellipse cx="50" cy="56" rx="32" ry="38" fill="${c}"/>`; break;
    case 3: body = `<path d="M18 90V50a32 32 0 0 1 64 0v40l-8-7-8 7-8-7-8 7-8-7-8 7-8-7z" fill="${c}"/>`; break;
    default: body = `<path d="M50 16c20 0 36 12 36 34 0 26-14 40-36 40S14 76 14 50c0-22 16-34 36-34z" fill="${c}" transform="rotate(${Math.round(r()*16-8)} 50 54)"/>`;
  }
  const ey = 46, lx = 37, rx = 63;
  const googly = (x,s)=>{ const a=r()*6.28, d=s*0.45; return `<circle cx="${x}" cy="${ey}" r="${s}" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${(x+Math.cos(a)*d).toFixed(1)}" cy="${(ey+Math.sin(a)*d).toFixed(1)}" r="${s*0.42}" fill="${INK}"/>`; };
  let eyes = "";
  const ev = Math.floor(r()*8);
  switch(ev){
    case 0: eyes = `<circle cx="${lx}" cy="${ey}" r="4.5" fill="${INK}"/><circle cx="${rx}" cy="${ey}" r="4.5" fill="${INK}"/>`; break;
    case 1: eyes = googly(lx,9) + googly(rx,9); break;
    case 2: eyes = googly(lx,6) + googly(rx,12); break;
    case 3: eyes = `<path d="M${lx-7} ${ey}q7 5 14 0M${rx-7} ${ey}q7 5 14 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`; break;
    case 4: eyes = googly(50,13); break;
    case 5: eyes = `<path d="M${lx-11} ${ey-6}h56v4c0 9-5 13-12 13s-12-4-13-11h-6c-1 7-6 11-13 11s-12-4-12-13z" fill="${INK}"/><path d="M${lx-5} ${ey-2}l4 0" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`; break;
    case 6: eyes = `<path d="M${lx-5} ${ey-5}l10 10m0-10l-10 10M${rx-5} ${ey-5}l10 10m0-10l-10 10" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; break;
    default: eyes = `<circle cx="${lx}" cy="${ey}" r="4.5" fill="${INK}"/><path d="M${rx-7} ${ey+1}q7-6 14 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  const my = 68;
  let mouth = "";
  switch(Math.floor(r()*8)){
    case 0: mouth = `<path d="M38 ${my-2}q12 12 24 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`; break;
    case 1: mouth = `<path d="M36 ${my-4}h28q0 16-14 16t-14-16z" fill="${INK}"/><path d="M42 ${my+8}q8-6 16 0q-8 5-16 0z" fill="#ff8787"/>`; break;
    case 2: mouth = `<path d="M38 ${my-2}q12 8 24 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M50 ${my+1}h9v6a4.5 4.5 0 0 1-9 0z" fill="#ff8787" stroke="${INK}" stroke-width="2"/>`; break;
    case 3: mouth = `<ellipse cx="50" cy="${my}" rx="5" ry="6.5" fill="${INK}"/>`; break;
    case 4: mouth = `<rect x="36" y="${my-6}" width="28" height="12" rx="4" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M43 ${my-6}v12M50 ${my-6}v12M57 ${my-6}v12M36 ${my}h28" stroke="${INK}" stroke-width="1.5"/>`; break;
    case 5: mouth = `<path d="M36 ${my}q4.5-5 9 0t9 0 9 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`; break;
    case 6: mouth = `<path d="M38 ${my-3}q12 9 24 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="45" y="${my+1}" width="5" height="7" fill="#fff" stroke="${INK}" stroke-width="1.8"/><rect x="50" y="${my+1}" width="5" height="7" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`; break;
    default: mouth = `<path d="M40 ${my}h20" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  }
  const blush = r()<0.45 ? `<circle cx="27" cy="60" r="5" fill="#ff8787" opacity=".55"/><circle cx="73" cy="60" r="5" fill="#ff8787" opacity=".55"/>` : "";
  let extra = "";
  switch(Math.floor(r()*11)){
    case 0: extra = `<path d="M36 ${my-9}c5-5 10-4 14 0 4-4 9-5 14 0-6 3-10 2-14 0-4 2-8 3-14 0z" fill="${INK}"/>`; break;
    case 1: extra = `<path d="M50 0l14 24H36z" fill="${c2}" stroke="${INK}" stroke-width="2"/><circle cx="50" cy="1" r="4" fill="#fff"/>`; break;
    case 2: extra = `<path d="M20 28a30 20 0 0 1 60 0z" fill="${c2}"/><rect x="18" y="25" width="64" height="8" rx="4" fill="${INK}" opacity=".25"/><circle cx="50" cy="7" r="6" fill="${c2}"/>`; break;
    case 3: extra = `<path d="M32 22l4-16 8 10 6-12 6 12 8-10 4 16z" fill="#ffd43b" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`; break;
    case 4: extra = `<path d="M42 20l-6-14M58 20l6-14" stroke="${INK}" stroke-width="2.5"/><circle cx="36" cy="5" r="4" fill="${c2}"/><circle cx="64" cy="5" r="4" fill="${c2}"/>`; break;
    case 5: extra = `<path d="M${lx-9} ${ey-13}q20-6 40 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`; break;
    case 6: extra = `<path d="M8 28q42-12 84 0l-4 5q-38-9-76 0z" fill="#8d6e4a"/><path d="M28 26l22-22 22 22z" fill="#a47c55"/><path d="M38 16l12-12 12 12" stroke="#6e5236" stroke-width="2" fill="none"/>`; break;
    case 7: extra = `<path d="M50 20l-14-8v16zM50 20l14-8v16z" fill="${c2}" stroke="${INK}" stroke-width="2"/><circle cx="50" cy="20" r="4" fill="${c2}" stroke="${INK}" stroke-width="2"/>`; break;
    case 8: if(ev===5||ev===4) break; extra = `<circle cx="${lx}" cy="${ey}" r="11" fill="none" stroke="${INK}" stroke-width="2.5"/><circle cx="${rx}" cy="${ey}" r="11" fill="none" stroke="${INK}" stroke-width="2.5"/><path d="M${lx+11} ${ey}h4" stroke="${INK}" stroke-width="2.5"/>`; break;
    default: extra = "";
  }
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}${blush}${eyes}${mouth}${extra}</svg>`;
}

function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g, ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch])); }
function shuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

const OPT = [
  {c:"#E63946", s:"Ա", t:"#fff", r:-2.5},
  {c:"#3a86ff", s:"Բ", t:"#fff", r:1.8},
  {c:"#FFB703", s:"Գ", t:"#13202b", r:-1.2},
  {c:"#2BB673", s:"Դ", t:"#fff", r:2.6}
];

window.WS = { ready, avatarSVG, esc, shuffle, OPT, ROOMS: "whosaid_rooms" };
})();
