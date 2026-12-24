import{r as e}from"./rolldown-runtime-BCiCTKAo.js";import{Nr as t,bt as n,kr as r}from"./stats-I7XggtVz.js";import{o as i,r as a}from"./prefs-BTqnACwc.js";var o=[19416,19168,42352,21717,53856,55632,91476,22176,39632,21970,19168,42422,42192,53840,119381,46400,54944,44450,38320,84343,18800,42160,46261,27216,27968,109396,11104,38256,21234,18800,25958,54432,59984,28309,23248,11104,100067,37600,116951,51536,54432,120998,46416,22176,107956,9680,37584,53938,43344,46423,27808,46416,86869,19872,42416,83315,21168,43432,59728,27296,44710,43856,19296,43748,42352,21088,62051,55632,23383,22176,38608,19925,19152,42192,54484,53840,54616,46400,46752,103846,38320,18864,43380,42160,45690,27216,27968,44870,43872,38256,19189,18800,25776,29859,59984,27480,21952,43872,38613,37600,51552,55636,54432,55888,30034,22176,43959,9680,37584,51893,43344,46240,47780,44368,21977,19360,42416,86390,21168,43312,31060,27296,44368,23378,19296,42726,42208,53856,60005,54576,23200,30371,38608,19195,19152,42192,118966,53840,54560,56645,46496,22224,21938,18864,42359,42160,43600,111189,27936,44448,84835,37744,18936,18800,25776,92326,59984,27424,108228,43744,41696,53987,51552,54615,54432,55888,23893,22176,42704,21972,21200,43448,43344,46240,46758,44368,21920,43940,42416,21168,45683,26928,29495,27296,44368,84821,19296,42352,21732,53600,59752,54560,55968,92838,22224,19168,43476,41680,53584,62034,54560],s=1900,c=[`甲`,`乙`,`丙`,`丁`,`戊`,`己`,`庚`,`辛`,`壬`,`癸`],l=[`子`,`丑`,`寅`,`卯`,`辰`,`巳`,`午`,`未`,`申`,`酉`,`戌`,`亥`],u=[`鼠`,`牛`,`虎`,`兔`,`龙`,`蛇`,`马`,`羊`,`猴`,`鸡`,`狗`,`猪`],d=[`正`,`二`,`三`,`四`,`五`,`六`,`七`,`八`,`九`,`十`,`冬`,`腊`],f=`初一.初二.初三.初四.初五.初六.初七.初八.初九.初十.十一.十二.十三.十四.十五.十六.十七.十八.十九.二十.廿一.廿二.廿三.廿四.廿五.廿六.廿七.廿八.廿九.三十`.split(`.`);function p(e){let t=348,n=o[e-s];for(let e=32768;e>8;e>>=1)t+=(n&e)===0?0:1;return t+h(e)}function m(e){return o[e-s]&15}function h(e){return m(e)===0?0:o[e-1900]&65536?30:29}function g(e,t){return o[e-1900]&65536>>t?30:29}function _(e){let t=e.getFullYear();if(t<1900||t>2100)return null;let n=Math.floor((Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())-Date.UTC(1900,0,31))/864e5);if(n<0)return null;let r=s,i=0;for(;r<=2100&&n>0;r++)i=p(r),n-=i;n<0&&(n+=i,r--);let a=m(r),o=!1,_=1,v=0;for(;_<=12&&n>0;_++)a>0&&_===a+1&&!o?(_--,o=!0,v=h(r)):v=g(r,_),o&&_===a+1&&(o=!1),n-=v;n===0&&a>0&&_===a+1&&(o?o=!1:(o=!0,_--)),n<0&&(n+=v,_--);let y=c[(r-4)%10],b=l[(r-4)%12];return{year:r,month:_,day:n+1,isLeap:o,stemBranch:`${y}${b}`,zodiac:u[(r-4)%12],monthName:`${o?`闰`:``}${d[_-1]}月`,dayName:f[n]}}function v(e){let t=_(e);return t?t.day===1?t.isLeap?`闰${t.monthName.slice(0,-1)}`:t.monthName.slice(0,-1):t.dayName:null}function y(e){let t=_(e);return t?`${t.stemBranch}${t.zodiac}年 ${t.monthName}${t.dayName}`:null}var b=e({calendarPlugin:()=>k,createCalendar:()=>O}),x=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],S=[`一`,`二`,`三`,`四`,`五`,`六`,`日`],C=[`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`,`Su`];function w(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function T(e,t){return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()}function E(e){let t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),n=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-n);let r=new Date(Date.UTC(t.getUTCFullYear(),0,1));return Math.ceil(((t.getTime()-r.getTime())/864e5+1)/7)}var D=`
.morz-calendar { font-size: 12.5px; user-select: none; padding: 2px 2px 6px; min-width: 0; }
.morz-calendar .cal-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 2px 2px 8px; }
.morz-calendar .cal-title { display: flex; align-items: baseline; gap: 4px; font-size: 1.06em; font-weight: 600; letter-spacing: 0.01em; }
.morz-calendar .cal-nav-group { display: flex; align-items: center; gap: 1px; }
.morz-calendar .cal-nav {
  border: 0; background: none; color: var(--ui-muted, #8a8f98); cursor: pointer;
  border-radius: 6px; padding: 3px 6px; font: inherit; line-height: 1.3;
}
.morz-calendar .cal-nav:hover { background: var(--ui-hover, rgba(127,127,127,0.16)); color: var(--ui-text, inherit); }
.morz-calendar .cal-today { font-size: 0.9em; }
.morz-calendar .cal-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); column-gap: 2px; row-gap: 1px; min-width: 0; }
.morz-calendar .cal-grid.with-week { grid-template-columns: 1.4em repeat(7, 1fr); }
.morz-calendar .cal-week {
  display: flex; align-items: center; justify-content: flex-end; padding-right: 3px;
  font-size: 0.68em; opacity: 0.35; font-variant-numeric: tabular-nums;
}
.morz-calendar .cal-week-label { justify-content: flex-start; padding: 0 0 0 3px; font-weight: 600; opacity: 0.5; }
.morz-calendar .cal-weekday {
  text-align: center; font-size: 0.72em; font-weight: 600; opacity: 0.5; padding: 2px 0 5px;
}
/* 日期格固定高度，不再随列宽变成大方块，整体更紧凑 */
.morz-calendar .cal-day {
  position: relative; min-height: 38px; min-width: 0; padding: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
  border: 0; border-radius: 8px; background: none; color: inherit; font: inherit; cursor: pointer;
}
.morz-calendar .cal-day:hover { background: var(--ui-hover, rgba(127,127,127,0.16)); }
.morz-calendar .cal-day.is-outside { opacity: 0.22; }
.morz-calendar .cal-day-num { font-size: 0.98em; line-height: 1.15; font-variant-numeric: tabular-nums; }
/* 今天：主题色圆点包住数字，农历让位（hover 仍能看到完整日期） */
.morz-calendar .cal-day.is-today { color: var(--ui-accent, #4183c4); font-weight: 700; }
.morz-calendar .cal-day.is-today .cal-day-num {
  display: grid; place-items: center; width: 25px; height: 25px; margin: -2px 0 -1px;
  border-radius: 50%; background: var(--ui-accent, #4183c4);
  /* 固定白字 + 轻阴影：--ui-panel 在部分主题里和 accent 太接近，数字会被吞掉；
     浅色 accent（如 sand）下阴影也能保住可读性。 */
  color: #fff; text-shadow: 0 0 2px rgba(0, 0, 0, 0.35);
}
.morz-calendar .cal-day.is-today .cal-lunar { display: none; }
/* 周末数字用主题色轻强调，和参考日历的红字语义一致。
   注意两点：① 必须排除今天——同优先级的周末规则写在后面，会把今天圆点里的
   白字覆盖掉；② color-mix 前给普通值，Safari 15（macOS 12）不支持 color-mix，
   无效声明会退化成 inherit，颜色直接变成单元格的 accent。 */
.morz-calendar .cal-day.is-weekend:not(.is-today) .cal-day-num {
  color: var(--ui-accent, #4183c4);
  color: color-mix(in srgb, var(--ui-accent, #4183c4) 72%, var(--ui-strong, #333));
}
/* 农历小字：初一是月名，用主题色强调；其余灰色小字 */
.morz-calendar .cal-lunar {
  font-size: 0.58em; line-height: 1.1; font-weight: 400; opacity: 0.5;
  max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.morz-calendar .cal-lunar.is-month { opacity: 0.88; color: var(--ui-accent, #4183c4); }
/* 相邻月份的农历是噪音：只留数字，主月信息更干净 */
.morz-calendar .cal-day.is-outside .cal-lunar { display: none; }
.morz-calendar .cal-day.has-note::after {
  content: ""; position: absolute; bottom: 2px; left: 50%; width: 3.5px; height: 3.5px;
  margin-left: -1.75px; border-radius: 50%; background: var(--ui-accent, #4183c4);
}
/* 今天的圆点已经足够醒目，不再叠笔记圆点 */
.morz-calendar .cal-day.is-today.has-note::after { display: none; }
.morz-calendar .cal-day.is-outside.has-note::after { opacity: 0.5; }
@media (pointer: coarse) {
  .morz-calendar .cal-day { min-height: 42px; }
}
/* 壁纸主页横幅里的迷你日历：同一套结构，尺寸更紧凑 */
.morz-calendar.is-compact { padding: 0; font-size: 11px; width: 100%; }
.morz-calendar.is-compact .cal-header { margin: 0 0 3px; }
.morz-calendar.is-compact .cal-title { font-size: 11.5px; }
.morz-calendar.is-compact .cal-nav { padding: 0 4px; font-size: 14px; line-height: 1.2; }
.morz-calendar.is-compact .cal-weekday { font-size: 9.5px; padding: 1px 0 3px; }
.morz-calendar.is-compact .cal-day { min-height: 23px; border-radius: 5px; }
.morz-calendar.is-compact .cal-day-num { font-size: 10.5px; }
.morz-calendar.is-compact .cal-day.is-today .cal-day-num { width: 20px; height: 20px; margin: 0; }
.morz-calendar.is-compact .cal-day.has-note::after { bottom: 1px; width: 3px; height: 3px; margin-left: -1.5px; }
.morz-calendar.is-compact .cal-day.is-outside { visibility: hidden; }
.morz-calendar.is-compact .cal-header { padding: 0 2px; }
/* 右栏继续收窄时再退让：标题、今天按钮、日期格 */
.morz-calendar { container-type: inline-size; container-name: cal; }
@container cal (max-width: 280px) {
  .morz-calendar .cal-header { margin-bottom: 6px; gap: 4px; }
  .morz-calendar .cal-title { font-size: 0.98em; gap: 3px; }
  .morz-calendar .cal-today { display: none; }
  .morz-calendar .cal-weekday { font-size: 0.68em; padding: 2px 0 4px; }
  .morz-calendar .cal-day { min-height: 33px; border-radius: 7px; }
  .morz-calendar .cal-day-num { font-size: 0.92em; }
  .morz-calendar .cal-day.is-today .cal-day-num { width: 23px; height: 23px; }
}
/* 「回顾」：历史上的今天 / 昨天 / 上周今天的日记入口 */
.morz-calendar .cal-review { margin-top: 10px; border-top: 1px solid var(--ui-border, rgba(127,127,127,0.22)); padding-top: 7px; }
.morz-calendar .cal-review-title { font-size: 0.88em; font-weight: 600; color: var(--ui-muted, #8a8f98); margin: 0 2px 4px; letter-spacing: 0.04em; }
.morz-calendar .cal-review-row {
  display: flex; align-items: baseline; gap: 6px; width: 100%;
  border: 0; background: none; padding: 3px 6px; margin: 0 -2px;
  border-radius: 6px; cursor: pointer; font: inherit; text-align: left;
  color: var(--ui-text, inherit);
}
.morz-calendar .cal-review-row:hover { background: var(--ui-hover, rgba(127,127,127,0.16)); color: var(--ui-strong, inherit); }
.morz-calendar .cal-review-label { flex: none; color: var(--ui-accent, #4183c4); font-size: 0.94em; }
.morz-calendar .cal-review-path {
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  color: var(--ui-muted, #8a8f98); font-size: 0.9em;
}
`;function O(e,o={}){let s=o.variant===`compact`,c=w(`div`,s?`morz-calendar is-compact`:`morz-calendar`),l=document.createElement(`style`);l.textContent=D,c.append(l);let u=new Date;u=new Date(u.getFullYear(),u.getMonth(),1);let d=0,f=0,p=()=>{if(s)return{weekStart:`monday`,showWeekNumbers:!1,showLunar:!1};try{let t=e.daily.calendarOptions();return{weekStart:t.weekStart??`monday`,showWeekNumbers:t.showWeekNumbers!==!1,showLunar:(t.showLunar??r()===`zh`)&&r()===`zh`}}catch{return{weekStart:`monday`,showWeekNumbers:!0,showLunar:r()===`zh`}}},m=new Map,h=async t=>{let n=m.get(t);if(n&&Date.now()-n.at<6e5)return n.ok;let r=!1;try{r=await e.vault.exists(t)}catch{}return m.set(t,{ok:r,at:Date.now()}),r},g=0,_=!1,b=()=>{if(_)return;_=!0;let t=++g,n=u.getFullYear(),r=u.getMonth(),{weekStart:i}=p(),a=i===`sunday`?0:1,o=(new Date(n,r,1).getDay()-a+7)%7,l=new Date(n,r+1,0).getDate(),d=s?6:Math.ceil((o+l)/7),f=new Date(n,r,1-o),m=[];for(let t=0;t<d;t++)for(let n=0;n<7;n++){let r=new Date(f.getFullYear(),f.getMonth(),f.getDate()+t*7+n);try{let t=e.daily.path(r);t&&m.push(t)}catch{}}let v=new Date;for(let t of[1,7,30]){let n=new Date(v.getFullYear(),v.getMonth(),v.getDate()-t);try{let t=e.daily.path(n);t&&m.push(t)}catch{}}for(let t=1;t<=5;t++){let n=new Date(v.getFullYear()-t,v.getMonth(),v.getDate());try{let t=e.daily.path(n);t&&m.push(t)}catch{}}Promise.all(m.map(e=>h(e))).then(()=>{_=!1,t===g&&c.isConnected&&c.getClientRects().length!==0&&j()},()=>{_=!1})},O=(e,t)=>{let n=a();n[e]=t,i(n);let r=window.morzApp;r&&(r.prefs[e]=t,r.savePrefs?.()),window.dispatchEvent(new CustomEvent(`morz:daily-settings-changed`,{detail:{key:e,value:t}}))},k=(e,i)=>{let a=p(),o=r()===`zh`;n([{label:t(`每周起始日`,`Week starts on`),icon:`calendar`,submenu:[{label:t(`周一`,`Monday`),checked:a.weekStart===`monday`,run:()=>O(`calendarWeekStart`,`monday`)},{label:t(`周日`,`Sunday`),checked:a.weekStart===`sunday`,run:()=>O(`calendarWeekStart`,`sunday`)}]},{label:t(`显示周数`,`Show week numbers`),checked:a.showWeekNumbers,run:()=>O(`calendarShowWeekNumbers`,!a.showWeekNumbers)},...o?[{label:t(`显示农历`,`Show lunar dates`),checked:a.showLunar,run:()=>O(`calendarShowLunar`,!a.showLunar)}]:[]],{x:e,y:i},{className:`menu-calendar`,hideShortcuts:!0})},A=async t=>{try{await e.daily.open(t,{confirmCreate:!0})}catch{}N(120)},j=async()=>{let n=performance.now(),i=()=>{let e=performance.now(),t=window;t.__morzCalendarDrawMs=Math.round(e-n),t.__morzCalendarDrawWindows??=[],t.__morzCalendarDrawWindows.push({start:n,end:e}),t.__morzCalendarDrawWindows.length>20&&t.__morzCalendarDrawWindows.shift()},a=++d,o=u.getFullYear(),l=u.getMonth(),{weekStart:f,showWeekNumbers:h,showLunar:g}=p(),_=f===`sunday`?0:1;for(let e of[...c.children])e.tagName!==`STYLE`&&e.remove();let D=w(`div`,`cal-header`),O=w(`span`,`cal-title`);O.append(w(`span`,void 0,r()===`zh`?`${o}年${l+1}月`:`${x[l]} ${o}`));let N=w(`span`,`cal-nav-group`),P=w(`button`,`cal-nav`,`‹`);P.title=t(`上个月`,`Previous month`),P.setAttribute(`aria-label`,P.title),P.addEventListener(`click`,()=>{u=new Date(o,l-1,1),j()});let F=w(`button`,`cal-nav cal-today`,t(`今天`,`Today`));F.addEventListener(`click`,()=>{let e=new Date;u=new Date(e.getFullYear(),e.getMonth(),1),j()});let I=w(`button`,`cal-nav`,`›`);I.title=t(`下个月`,`Next month`),I.setAttribute(`aria-label`,I.title),I.addEventListener(`click`,()=>{u=new Date(o,l+1,1),j()}),N.append(P),s||N.append(F),N.append(I),D.append(O,N),s?(O.style.cursor=`pointer`,O.title=t(`回到本月`,`Back to this month`),O.addEventListener(`click`,()=>{let e=new Date;u=new Date(e.getFullYear(),e.getMonth(),1),j()})):D.addEventListener(`contextmenu`,e=>{e.preventDefault(),e.stopPropagation(),k(e.clientX,e.clientY)});let L=w(`div`,`cal-grid`+(h?` with-week`:``));h&&L.append(w(`span`,`cal-week cal-week-label`,`W`));let R=r()===`zh`?S:C,z=f===`sunday`?[R[6],...R.slice(0,6)]:R;for(let e of z)L.append(w(`span`,`cal-weekday`,e));let B=(new Date(o,l,1).getDay()-_+7)%7,V=new Date(o,l+1,0).getDate(),H=s?6:Math.ceil((B+V)/7),U=new Date(o,l,1-B),W=new Date,G=[];for(let t=0;t<H;t++){let n=new Date(U.getFullYear(),U.getMonth(),U.getDate()+t*7),r=h?String(E(n)):null;for(let n=0;n<7;n++){let i=new Date(U.getFullYear(),U.getMonth(),U.getDate()+t*7+n),a=``;try{a=e.daily.path(i)}catch{}G.push({date:i,path:a,week:n===0?r:null})}}let K=new Set,q=!1;for(let e of G){if(!e.path)continue;let t=m.get(e.path);t?t.ok&&K.add(e.path):q=!0}if(q&&b(),a!==d)i();else{for(let e of G){e.week&&L.append(w(`span`,`cal-week`,e.week));let{date:t,path:n}=e,r=w(`button`,`cal-day`),i=w(`span`,`cal-day-num`,String(t.getDate()));if(r.append(i),g){let e=v(t);if(e){let t=w(`span`,`cal-lunar`+(/^[正二三四五六七八九十冬腊]$/.test(e)?` is-month`:``),e);r.append(t)}}if(t.getMonth()!==l&&r.classList.add(`is-outside`),(t.getDay()===0||t.getDay()===6)&&r.classList.add(`is-weekend`),T(t,W)&&r.classList.add(`is-today`),n&&(r.dataset.path=n,K.has(n)&&r.classList.add(`has-note`)),g){let e=y(t);e&&(r.title=n?`${n}（${e}）`:e)}else n&&(r.title=n);r.addEventListener(`click`,()=>void A(t)),L.append(r)}c.append(D,L),s||await M(c,a,e),i()}};async function M(e,n,i){let a=new Date,o=e=>new Date(a.getFullYear(),a.getMonth(),a.getDate()-e),s=[{label:t(`昨天`,`Yesterday`),date:o(1)},{label:t(`上周今天`,`A week ago`),date:o(7)},{label:t(`30 天前`,`30 days ago`),date:o(30)}],c=a.getFullYear();for(let e=1;e<=5;e++){let n=e===1?t(`去年今天`,`Last year`):e===2?t(`前年今天`,`Two years ago`):r()===`zh`?`${c-e}年今天`:`${c-e}`;s.push({label:n,date:new Date(c-e,a.getMonth(),a.getDate())})}let l=[],u=new Set;for(let e of s){let t=``;try{t=i.daily.path(e.date)}catch{}if(t&&!u.has(t)&&await h(t)&&(u.add(t),l.push({...e,path:t}),l.length>=5))break}if(n!==d||!l.length)return;let f=w(`div`,`cal-review`);f.append(w(`div`,`cal-review-title`,t(`回顾`,`On this day`)));for(let e of l){let t=w(`button`,`cal-review-row`);t.append(w(`span`,`cal-review-label`,e.label),w(`span`,`cal-review-path`,e.path)),t.title=e.path,t.addEventListener(`click`,()=>{i.daily.open(e.date,{confirmCreate:!1}).catch(()=>void 0)}),f.append(t)}e.append(f)}function N(t=250){c.isConnected&&(f&&e.timers.clear(f),f=e.timers.setTimeout(()=>{f=0,c.isConnected&&c.getClientRects().length!==0&&j()},t))}for(let t of[`create`,`delete`,`rename`])e.vault.on(t,(e,n)=>{let r=Date.now();n&&m.set(n,{ok:!1,at:r}),t===`delete`?m.set(e,{ok:!1,at:r}):m.set(e,{ok:!0,at:r}),N()});let P=()=>{b(),N(0)};window.addEventListener(`morz:daily-settings-changed`,P),e.onDispose(()=>window.removeEventListener(`morz:daily-settings-changed`,P));let F=()=>{c.isConnected&&c.getClientRects().length!==0&&j()};return window.addEventListener(`morz:calendar-refresh`,F),e.onDispose(()=>window.removeEventListener(`morz:calendar-refresh`,F)),b(),{element:c,refresh:()=>void j()}}var k={manifest:{id:`calendar`,name:`Calendar`,nameI18n:{zh:`日历`},version:`1.1.0`,description:`Month grid with note dots; asks before creating a daily note`,descriptionI18n:{zh:`月历面板：有笔记的日期带圆点，点空白日期先确认再创建`},category:`navigation`,icon:`calendar`,author:`Morz`,permissions:[`vault:read`,`workspace`]},async activate(e){let n=O(e);e.ui.panel({id:`calendar`,name:t(`日历`,`Calendar`),icon:`<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>`,render:()=>(n.refresh(),n.element),order:0,defaultVisible:!0,defaultActive:!0}),e.ui.command({id:`open-today`,name:t(`打开今天的笔记`,`Open today's note`),run:()=>void e.daily.open()})}};export{O as n,_ as r,b as t};