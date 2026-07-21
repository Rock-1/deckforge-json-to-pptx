'use strict';

const { getContent } = require('./content');

function planWithContent(input, c) {
  const slides = [];
  const add = (kind, title, data = {}) => slides.push({ kind, title, ...data });
  add('cover', input.topic, { subtitle: c.promise });
  add('manifesto', '先说结论', { quote: c.hook });
  add('agenda', '这趟旅程分三步', { items: c.chapters });
  add('section', c.chapters[0], { chapter: 1, kicker: '建立共同语言' });
  add('bigNumber', '为什么现在值得花时间？', { number: '01', body: c.promise });
  add('contrast', '先避开一个常见误区', { left: '信息堆砌', right: '形成判断', note: '真正的学习发生在做选择时' });
  c.concepts.slice(0, 2).forEach((x, i) => add('concept', x[0], { body: x[1], example: x[2], index: i + 1 }));
  add('recap', '第一段，我们建立了什么？', { items: c.concepts.slice(0, 2).map(x => x[0]) });
  add('quote', '从知道名词，到看见关系', { quote: '单个概念只是信息；把概念放进同一张地图，才开始形成判断。' });
  add('section', c.chapters[1], { chapter: 2, kicker: '拆开关键积木' });
  c.concepts.slice(2).forEach((x, i) => add('concept', x[0], { body: x[1], example: x[2], index: i + 3 }));
  add('matrix', '把五个变量放在一起看', { items: c.concepts.map(x => x[0]) });
  add('process', c.example[0], { steps: c.example.slice(1) });
  add('quote', '关键不是记住，而是会判断', { quote: c.hook });
  add('recap', '第二段，把知识变成框架', { items: c.concepts.slice(2).map(x => x[0]) });
  add('section', c.chapters[2], { chapter: 3, kicker: '从理解走向行动' });
  add('scenario', '把框架放进真实场景', { steps: c.example.slice(1), outcome: c.promise });
  add('decision', '遇到选择时，只问三件事', { items: ['目标是什么？', '最关键的约束是什么？', '最小可验证动作是什么？'] });
  add('checklist', '你的行动清单', { items: c.actions });
  add('timeline', '从今天开始的 7 天', { items: ['今天：完成第一步', '第 3 天：观察反馈', '第 7 天：复盘并调整'] });
  add('risk', '提前处理三个阻力', { items: ['范围太大 → 缩小', '反馈太慢 → 加快验证', '标准模糊 → 定义信号'] });
  add('quote', '完成，比完美更接近答案', { quote: '先让最小动作发生，再用真实反馈修正下一步。' });
  add('summary', '带走这三句话', { items: [c.hook, c.promise, `下一步：${c.actions[0]}`] });
  add('closing', '现在，轮到你了', { subtitle: c.actions.join(' · '), audience: input.audience });
  if (slides.length !== 27) throw new Error(`Internal plan must be 27 slides, got ${slides.length}`);
  return { input, content: c, slides };
}
function plan(input) { return planWithContent(input, getContent(input)); }
module.exports = { plan, planWithContent };
