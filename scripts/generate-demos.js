'use strict';
const fs=require('fs'); const path=require('path'); const {performance}=require('perf_hooks'); const {plan}=require('../src/planner'); const {render}=require('../src/render');
const inputs=[
 {topic:'Python 入门 30 分钟',brief:'帮零基础的人理解什么是变量、循环、函数、列表、字典，并能照着写出几行能跑的代码',audience:'编程零基础'},
 {topic:'2025 我的年度复盘',brief:'这一年我做的几件主要的事、踩过的几个坑、明年想试的方向',audience:'朋友圈分享'},
 {topic:'如何挑选一款适合自己的咖啡豆',brief:'从烘焙度、产地、处理法、风味描述讲起，给一个挑豆决策框架',audience:'咖啡新手'},
 {topic:'给老板讲清楚为什么我们应该用 Rust 重写订单系统',brief:'现在用 Python 写的订单系统在大促时频繁超时，影响下单。希望说服一个非技术背景的 CEO 同意立项',audience:'非技术 CEO'},
 {topic:'周末两天玩遍京都',brief:'周六上午到周日晚上，预算人均 3000，希望涵盖经典景点和一两个小众体验',audience:'第一次去日本的游客'}
];
const slug=['python','year-review','coffee','rust-order','kyoto'];
async function main(){const rows=[]; for(const mode of ['beauty','balanced']){const dir=path.join(__dirname,'..','demos',mode);fs.mkdirSync(dir,{recursive:true});for(let i=0;i<inputs.length;i++){const out=path.join(dir,`${i+1}-${slug[i]}.pptx`);const t=performance.now();await render(plan(inputs[i]),out,mode);const sec=(performance.now()-t)/1000;rows.push({mode,topic:inputs[i].topic,slides:27,seconds:+sec.toFixed(3),llm_cost_usd:0,bytes:fs.statSync(out).size});console.log(`${mode} ${i+1}/5 ${sec.toFixed(2)}s`);}}fs.writeFileSync(path.join(__dirname,'..','demos','metrics.json'),JSON.stringify({generated_at:new Date().toISOString(),environment:`Node ${process.version} / ${process.platform} ${process.arch}`,rows},null,2));}
main().catch(e=>{console.error(e);process.exit(1);});
