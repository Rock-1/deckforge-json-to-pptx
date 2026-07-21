'use strict';
const pptxgen = require('pptxgenjs');
const { theme } = require('./theme');

const SW = 13.333, SH = 7.5;
function txt(slide, text, x, y, w, h, opt={}) { slide.addText(String(text), {x,y,w,h,margin:0,breakLine:false,fontFace:opt.fontFace||'Heiti SC',fontSize:opt.fontSize||18,color:opt.color||'17211B',bold:!!opt.bold,align:opt.align||'left',valign:opt.valign||'mid',fit:'shrink',paraSpaceAfterPt:0,bullet:opt.bullet,transparency:opt.transparency||0}); }
function rect(slide, x,y,w,h,fill,line='none',radius=false) { slide.addShape(radius?'roundRect':'rect',{x,y,w,h,rectRadius:radius?0.08:0,fill:{color:fill},line:line==='none'?{color:fill,transparency:100}:{color:line}}); }
function line(slide,x,y,w,h,color,width=1){ slide.addShape('line',{x,y,w,h,line:{color,width,beginArrowType:'none',endArrowType:'none'}}); }
function base(slide,t,i,total,title){ slide.background={color:t.bg}; rect(slide,0,0,0.13,SH,t.accent); if(t.mode==='beauty'){rect(slide,10.95,-.65,3.1,2.3,t.soft,'none',true);rect(slide,11.65,.05,1,1,t.accent,'none',true);} txt(slide,String(i).padStart(2,'0'),11.9,0.38,0.65,0.25,{fontSize:10,color:t.ink,bold:true,align:'right'}); txt(slide,`${i}/${total}`,11.9,6.95,0.65,0.2,{fontSize:8,color:t.ink,align:'right'}); line(slide,0.72,6.78,11.84,0,t.soft,1); if(title) txt(slide,title,0.78,0.48,10,0.64,{fontSize:t.mode==='beauty'?29:27,bold:true,color:t.ink}); }
function pill(slide,text,x,y,w,t){ rect(slide,x,y,w,0.34,t.soft,'none',true); txt(slide,text,x+0.1,y,w-0.2,0.34,{fontSize:10,bold:true,color:t.ink,align:'center'}); }
function cards(slide, items, y, t, numbered=true){ const gap=.2,w=(11.78-gap*(items.length-1))/items.length; items.forEach((v,j)=>{ const x=.78+j*(w+gap); rect(slide,x,y,w,2.25,'FFFFFF','none',true); if(numbered) txt(slide,`0${j+1}`,x+.22,y+.2,w-.44,.32,{fontSize:11,bold:true,color:t.accent}); txt(slide,v,x+.22,y+.7,w-.44,1.05,{fontSize:18,bold:true,color:t.ink,align:'center'}); rect(slide,x+.22,y+1.92,w-.44,.06,t.accent); }); }
function motif(slide,topic,t){
  if(t.mode!=='beauty') return;
  const cx=10.85,cy=2.55;
  slide.addShape('ellipse',{x:cx-1.35,y:cy-1.35,w:2.7,h:2.7,fill:{color:t.accent,transparency:10},line:{color:t.accent,transparency:100}});
  slide.addShape('ellipse',{x:cx-.88,y:cy-.88,w:1.76,h:1.76,fill:{color:t.dark,transparency:15},line:{color:'FFFFFF',transparency:35,width:1.5}});
  const mark=topic.includes('Python')?'PY':topic.includes('咖啡')?'☕':topic.includes('京都')?'京':topic.includes('Rust')?'R':topic.includes('复盘')?'25':'AI';
  txt(slide,mark,cx-1.0,cy-.55,2,1.1,{fontSize:34,bold:true,color:'FFFFFF',align:'center'});
  for(let j=0;j<3;j++) line(slide,9.05+j*.38,4.45-j*.2,2.65,0,'FFFFFF',1);
}

function draw(slide,s,t,i,total,input){
  if(s.kind==='cover'){ slide.background={color:t.dark}; motif(slide,input.topic,t); rect(slide,.78,.62,1.15,.1,t.accent); txt(slide,t.mode==='beauty'?'DECKFORGE / SIGNATURE':'DECKFORGE / FAST',.78,.86,3,.3,{fontSize:11,bold:true,color:t.soft}); txt(slide,s.title,.78,2.0,t.mode==='beauty'?8.6:10.8,1.65,{fontSize:t.mode==='beauty'?39:42,bold:true,color:'FFFFFF'}); txt(slide,s.subtitle,.82,4.05,t.mode==='beauty'?7.9:8.8,.72,{fontSize:19,color:t.soft}); txt(slide,`${input.audience}  ·  27 SLIDES`,.82,6.47,4,.25,{fontSize:10,bold:true,color:'FFFFFF'}); txt(slide,'→',11.45,5.8,.8,.8,{fontSize:38,color:t.accent,align:'center'}); return; }
  if(s.kind==='section'){ slide.background={color:t.accent}; txt(slide,`0${s.chapter}`,.82,.7,1.4,.7,{fontSize:38,bold:true,color:'FFFFFF'}); line(slide,.82,1.55,11.5,0,'FFFFFF',1.5); txt(slide,s.title,.82,2.25,10.8,1.2,{fontSize:40,bold:true,color:'FFFFFF'}); txt(slide,s.kicker,.85,3.7,5,.45,{fontSize:17,color:'FFFFFF'}); return; }
  if(s.kind==='closing'){ slide.background={color:t.dark}; txt(slide,s.title,.82,1.5,10.8,1.1,{fontSize:43,bold:true,color:'FFFFFF'}); rect(slide,.82,3.12,1.4,.09,t.accent); txt(slide,s.subtitle,.82,3.65,10.6,.75,{fontSize:18,color:t.soft}); txt(slide,`为 ${s.audience} 设计`,.82,6.45,5,.3,{fontSize:10,bold:true,color:'FFFFFF'}); return; }
  base(slide,t,i,total,s.title);
  switch(s.kind){
    case 'manifesto': txt(slide,'“',.82,1.35,1,.8,{fontSize:60,color:t.accent}); txt(slide,s.quote,1.55,2.0,9.9,1.65,{fontSize:31,bold:true,color:t.ink}); rect(slide,1.55,4.2,2.1,.08,t.accent); break;
    case 'agenda': cards(slide,s.items,2.15,t); break;
    case 'bigNumber': txt(slide,s.number,.8,1.35,3.2,2.5,{fontSize:102,bold:true,color:t.accent}); txt(slide,s.body,4.15,2.0,7.4,1.25,{fontSize:28,bold:true,color:t.ink}); break;
    case 'contrast': rect(slide,.8,1.65,5.55,3.75,t.soft,'none',true); rect(slide,6.55,1.65,5.55,3.75,t.dark,'none',true); txt(slide,'×',1.15,1.95,.6,.6,{fontSize:32,bold:true,color:t.accent}); txt(slide,s.left,1.2,2.8,4.7,.7,{fontSize:27,bold:true,color:t.ink,align:'center'}); txt(slide,'→',5.98,3.0,.95,.55,{fontSize:28,color:t.accent,align:'center'}); txt(slide,'✓',6.95,1.95,.6,.6,{fontSize:28,bold:true,color:t.accent}); txt(slide,s.right,6.95,2.8,4.7,.7,{fontSize:27,bold:true,color:'FFFFFF',align:'center'}); pill(slide,s.note,4.1,5.75,5.1,t); break;
    case 'concept': txt(slide,String(s.index).padStart(2,'0'),.85,1.35,1.8,1.2,{fontSize:56,bold:true,color:t.accent}); txt(slide,s.body,3.0,1.58,8.5,.95,{fontSize:27,bold:true,color:t.ink}); rect(slide,3.0,3.05,8.45,1.48,'FFFFFF','none',true); txt(slide,'EXAMPLE',3.28,3.28,1.2,.25,{fontSize:10,bold:true,color:t.accent}); txt(slide,s.example,3.28,3.72,7.8,.45,{fontSize:21,bold:true,color:t.ink}); break;
    case 'recap': pill(slide,'RECAP',.82,1.45,1.15,t); cards(slide,s.items,2.25,t,false); break;
    case 'matrix': { const n=s.items.length; s.items.forEach((v,j)=>{const x=.82+j*2.32; rect(slide,x,2.05,2.05,2.55,j%2?t.soft:'FFFFFF','none',true); txt(slide,String(j+1),x+.18,2.25,.4,.3,{fontSize:12,bold:true,color:t.accent}); txt(slide,v,x+.18,3.0,1.68,.75,{fontSize:18,bold:true,color:t.ink,align:'center'});}); break; }
    case 'process': { s.steps.forEach((v,j)=>{const x=.85+j*2.85; rect(slide,x,2.2,2.2,1.5,'FFFFFF','none',true); txt(slide,v,x+.15,2.57,1.9,.55,{fontSize:17,bold:true,color:t.ink,align:'center'}); if(j<s.steps.length-1) txt(slide,'→',x+2.28,2.67,.5,.3,{fontSize:20,color:t.accent,align:'center'});}); break; }
    case 'quote': txt(slide,'“',.82,1.45,1,.8,{fontSize:62,color:t.accent}); txt(slide,s.quote,1.6,2.15,9.7,1.5,{fontSize:30,bold:true,color:t.ink}); txt(slide,'判断 > 记忆',8.55,5.32,2.7,.45,{fontSize:16,bold:true,color:t.accent,align:'right'}); break;
    case 'scenario': cards(slide,s.steps,1.72,t); txt(slide,`结果：${s.outcome}`,.82,4.65,11.2,.8,{fontSize:23,bold:true,color:t.ink,align:'center'}); break;
    case 'decision': cards(slide,s.items,2.05,t); break;
    case 'checklist': case 'risk': s.items.forEach((v,j)=>{rect(slide,.85,1.55+j*1.35,.54,.54,j===0?t.accent:t.soft,'none',true); txt(slide,j===0?'✓':String(j+1),.85,1.55+j*1.35,.54,.54,{fontSize:14,bold:true,color:j===0?'FFFFFF':t.ink,align:'center'}); txt(slide,v,1.7,1.47+j*1.35,9.8,.72,{fontSize:22,bold:true,color:t.ink});}); break;
    case 'timeline': line(slide,1.1,3.2,10.7,0,t.accent,3); s.items.forEach((v,j)=>{const x=1.1+j*5.35; slide.addShape('ellipse',{x:x-.11,y:3.02,w:.34,h:.34,fill:{color:t.accent},line:{color:t.accent}}); txt(slide,v,x-.55,3.55,2.8,.9,{fontSize:17,bold:true,color:t.ink,align:'center'});}); break;
    case 'summary': s.items.forEach((v,j)=>{txt(slide,`0${j+1}`,.9,1.42+j*1.55,.7,.45,{fontSize:17,bold:true,color:t.accent}); txt(slide,v,1.8,1.3+j*1.55,9.8,.75,{fontSize:21,bold:true,color:t.ink}); line(slide,1.8,2.18+j*1.55,9.7,0,t.soft,1);}); break;
  }
}

async function render(deckPlan, out, mode='balanced'){
  const pptx=new pptxgen(); pptx.layout='LAYOUT_WIDE'; pptx.author='DeckForge'; pptx.subject=deckPlan.input.brief; pptx.title=deckPlan.input.topic; pptx.company='DeckForge'; pptx.lang='zh-CN'; pptx.theme={headFontFace:'Heiti SC',bodyFontFace:'Heiti SC',lang:'zh-CN'};
  const t=theme(deckPlan.input.topic,mode); deckPlan.slides.forEach((s,i)=>{const slide=pptx.addSlide(); draw(slide,s,t,i+1,deckPlan.slides.length,deckPlan.input); slide.addNotes(`Narrative role: ${s.kind}\nMode: ${mode}`);});
  await pptx.writeFile({fileName:out,compression:true}); return {slides:deckPlan.slides.length,mode,out};
}
module.exports={render};
