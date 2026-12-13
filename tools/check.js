#!/usr/bin/env node
// Valida o conteúdo: node tools/check.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..');
const cfg=JSON.parse(fs.readFileSync(path.join(root,'config.json'),'utf8'));
const app=fs.readFileSync(path.join(root,'src/app.html'),'utf8');
const art=app.slice(app.indexOf('const ART={'));const ICONS=new Set([...art.slice(0,art.indexOf('};')).matchAll(/\n(\w+):/g)].map(m=>m[1]));
const code=cfg.contentFiles.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n')+';this.UNITS=UNITS;this.NEXT=NEXT;';
const ctx={};vm.runInNewContext(code,ctx);
const U=ctx.UNITS;let err=0;const bad=(ui,m)=>{err++;console.log(`Unidade ${ui+1} (${U[ui]&&U[ui].t}): ${m}`)};
const seen=new Map();
U.forEach((u,ui)=>{
 for(const k of['t','pt','insp','topic','col','ic','tela'])if(typeof u[k]!=='string'||!u[k])bad(ui,'falta '+k);
 if(!ICONS.has(u.ic))bad(ui,'ícone desconhecido '+u.ic);
 if(!/^#[0-9a-f]{6}$/i.test(u.col))bad(ui,'cor inválida');
 if(!Array.isArray(u.ph)||u.ph.length!==12)bad(ui,'ph precisa ter 12 frases');
 (u.ph||[]).forEach((p,i)=>{if(p.length!==3||p.some(x=>typeof x!=='string'||!x))bad(ui,'ph '+i+' malformada');const k=p[0].toLowerCase();if(seen.has(k))bad(ui,'frase repetida: '+p[0]+' (também na unidade '+(seen.get(k)+1)+')');seen.set(k,ui)});
 if(!Array.isArray(u.w)||u.w.length!==8||u.w.some(x=>x.length!==2))bad(ui,'w precisa ter 8 pares');
 if(!Array.isArray(u.ex)||u.ex.length!==4||u.ex.some(x=>x.length!==5||new Set(x.slice(2)).size!==3))bad(ui,'ex precisa ter 4 trocas com 5 itens distintos');
 if(!Array.isArray(u.gr)||u.gr.length!==3||u.gr.some(x=>x.length!==2))bad(ui,'gr precisa ter 3 notas');
 const s=u.story;if(!s||!s.t||!s.d||!Array.isArray(s.l))bad(ui,'história malformada');else{
  let q=0,pk=0;s.l.forEach((l,i)=>{if(l.q){q++;if(!(l.a>=0&&l.a<l.o.length))bad(ui,'pergunta '+i+' com índice inválido')}else if(l.pick){pk++;if(!(l.a>=0&&l.a<l.pick.length)||!l.s||!l.p)bad(ui,'escolha '+i+' malformada')}else if(l.n){}else if(!(l.s&&l.f&&l.p))bad(ui,'fala '+i+' malformada')});
  if(q<2||pk<1)bad(ui,'história precisa de 2+ perguntas e 1+ escolha')}
});
const secs=cfg.sections.map(s=>s[0]);if(secs.some((s,i)=>i&&s<=secs[i-1]))console.log('seções fora de ordem'),err++;
console.log(`${U.length} unidades, ${U.reduce((a,u)=>a+u.ph.length,0)} frases, ${U.reduce((a,u)=>a+u.w.length,0)} palavras. ${err?err+' problema(s).':'Tudo certo.'}`);
process.exit(err?1:0);
