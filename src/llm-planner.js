'use strict';
const { planWithContent } = require('./planner');

const SYSTEM = `你是一名演示文稿叙事总监。只返回合法 JSON，不要 Markdown。输出结构：
{"promise":"一句受众收益","hook":"一句核心洞察","chapters":["章节1","章节2","章节3"],"concepts":[["概念","解释","短例子"],[...共5项]],"example":["案例标题","步骤1","步骤2","步骤3","步骤4"],"actions":["行动1","行动2","行动3"]}
规则：中文表达具体；不编造统计数字；标题≤16字；解释≤24字；整套内容要形成问题→框架→案例→行动的连续叙事。`;

function validate(c){
  if(!c||typeof c!=='object') throw new Error('LLM planner returned no object');
  if(typeof c.promise!=='string'||typeof c.hook!=='string') throw new Error('LLM planner missing promise/hook');
  if(!Array.isArray(c.chapters)||c.chapters.length!==3) throw new Error('LLM planner needs 3 chapters');
  if(!Array.isArray(c.concepts)||c.concepts.length!==5||c.concepts.some(x=>!Array.isArray(x)||x.length!==3)) throw new Error('LLM planner needs 5 concepts');
  if(!Array.isArray(c.example)||c.example.length!==5) throw new Error('LLM planner needs example + 4 steps');
  if(!Array.isArray(c.actions)||c.actions.length!==3) throw new Error('LLM planner needs 3 actions');
  return c;
}

async function llmPlan(input){
  const apiKey=process.env.OPENAI_API_KEY; if(!apiKey) throw new Error('OPENAI_API_KEY is required for --planner llm');
  const base=(process.env.OPENAI_BASE_URL||'https://api.openai.com/v1').replace(/\/$/,'');
  const model=process.env.DECKFORGE_MODEL||'gpt-4.1-mini';
  const started=Date.now();
  const res=await fetch(`${base}/chat/completions`,{method:'POST',headers:{'content-type':'application/json',authorization:`Bearer ${apiKey}`},body:JSON.stringify({model,temperature:.6,response_format:{type:'json_object'},messages:[{role:'system',content:SYSTEM},{role:'user',content:JSON.stringify(input)}]})});
  if(!res.ok) throw new Error(`LLM API ${res.status}: ${(await res.text()).slice(0,300)}`);
  const data=await res.json(); const raw=data.choices?.[0]?.message?.content; const content=validate(JSON.parse(raw));
  return {deck:planWithContent(input,content),usage:data.usage||{},model,planner_seconds:+((Date.now()-started)/1000).toFixed(3)};
}
module.exports={llmPlan,validate};
