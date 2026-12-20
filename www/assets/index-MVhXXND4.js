var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function n(e,t,n){let r=e===`random`?[`fortress`,`pagodas`,`pyramid`,`bridges`][Math.floor(n()*4)]:e,i=[],a=new Set,o=(e,t,n)=>`${e},${t},${n}`,s=(e,t,n)=>{if(a.has(o(e,t,n)))return!1;for(let r of i)if(r.z===n&&Math.abs(r.x-e)<2&&Math.abs(r.y-t)<2)return!1;if(n>0){let r=0;for(let a of i)a.z===n-1&&Math.abs(a.x-e)<2&&Math.abs(a.y-t)<2&&r++;if(r===0)return!1}return!0},c=(e,n,r)=>i.length>=t||!s(e,n,r)?!1:(i.push({x:e,y:n,z:r}),a.add(o(e,n,r)),!0),l=(e,n,r)=>{let a=24-e;return e===a?i.length+1<=t&&s(e,n,r)?(c(e,n,r),!0):!1:i.length+2<=t&&s(e,n,r)&&s(a,n,r)?(c(e,n,r),c(a,n,r),!0):!1},u=t===144?[0,2,4,6,8,10,12]:[2,4,6,8,10],d=t===144?[2,4,6,8,10,12]:[4,6,8,10,12],f=[];for(let e=0;e<4;e++){let t=e*2;for(let i of u)for(let a of d){if(a<t||i<t||i>12-t)continue;let o=n()*.45,s=Math.abs(a-12),c=Math.abs(i-6);r===`fortress`?(o+=s>=4||c>=4?.9:.4,e>=2&&s<=4&&c<=2&&(o+=1)):r===`pagodas`?o+=Math.abs(s-6)<=2&&c<=4?1.2:.25:r===`pyramid`?o+=1.4-(s*.1+c*.12):r===`bridges`&&(o+=c===0||c===4||s>=6?1.1:.3),f.push({x:a,y:i,z:e,weight:o})}}for(let e=0;e<4&&i.length<t;e++){let n=f.filter(t=>t.z===e).sort((e,t)=>t.weight-e.weight),r=e===0?Math.floor(t*.52):e===1?Math.floor(t*.8):e===2?Math.floor(t*.94):t;for(let e of n){if(i.length>=r)break;l(e.x,e.y,e.z)}}let p=0;for(;i.length<t&&p<600;)p++,l(Math.floor(n()*7)*2,Math.floor(n()*7)*2,Math.floor(n()*4));for(;i.length>t;)i.pop();let m=1/0,h=1/0;for(let e of i)e.x<m&&(m=e.x),e.y<h&&(h=e.y);for(let e of i)e.x-=m,e.y-=h;return{slots:i,styleName:r.charAt(0).toUpperCase()+r.slice(1)}}var r=t({default:()=>i}),i={id:`bridges`,name:`Courtyard Bridges`,description:`Elevated walkways spanning across an open courtyard.`,order:5,supportedSizes:[144,72],generateLayout(e,t){return n(`bridges`,e,t)}},a=t({default:()=>o}),o={id:`fortress`,name:`Symmetrical Fortress`,description:`Outer ramparts framing an elevated central keep.`,order:2,supportedSizes:[144,72],generateLayout(e,t){return n(`fortress`,e,t)}},s=t({default:()=>c}),c={id:`pagodas`,name:`Twin Pagodas`,description:`Mirrored twin towers rising side by side.`,order:3,supportedSizes:[144,72],generateLayout(e,t){return n(`pagodas`,e,t)}},l=t({default:()=>u}),u={id:`pyramid`,name:`Stepped Pyramid`,description:`Concentric terraced tiers peaking in the center.`,order:4,supportedSizes:[144,72],generateLayout(e,t){return n(`pyramid`,e,t)}},d=t({default:()=>f}),f={id:`random`,name:`Infinite Random`,description:`Infinite procedural variations across all 4 classic architectures.`,order:1,supportedSizes:[144,72],generateLayout(e,t){return n(`random`,e,t)}},p=t({default:()=>m}),m={id:`shisen-grid`,name:`Shisen Courtyard`,description:`Flat single-layer grid for 2-turn Shisen-Sho path matching.`,order:6,supportedSizes:[72,144],compatibleModes:[`shisen-sho`],generateLayout(e){let t=e===144?16:12,n=e===144?9:6,r=[];for(let e=0;e<t;e++)for(let t=0;t<n;t++)r.push({x:e*2,y:t*2,z:0});return{slots:r,styleName:`Shisen Grid`}}};function h(e,t){return Math.abs(e.x-t.x)<2&&Math.abs(e.y-t.y)<2}function g(e,t){let n=!1,r=!1;for(let i of t)if(i!==e&&(i.z>e.z&&h(e,i)||i.z===e.z&&Math.abs(i.y-e.y)<2&&(i.x===e.x-2&&(n=!0),i.x===e.x+2&&(r=!0),n&&r)))return!1;return!(n&&r)}function _(e,t){for(let n of t)if(n!==e&&n.z>e.z&&h(e,n))return!1;return!0}function v(e,t,n){if(e.id===t.id||e.def.matchGroup!==t.def.matchGroup)return null;let r=1/0,i=-1/0,a=1/0,o=-1/0,s=new Set;for(let c of n){let n=Math.round(c.x/2),l=Math.round(c.y/2);n<r&&(r=n),n>i&&(i=n),l<a&&(a=l),l>o&&(o=l),c.id!==e.id&&c.id!==t.id&&s.add(`${n},${l}`)}--r,i+=1,--a,o+=1;let c=Math.round(e.x/2),l=Math.round(e.y/2),u=Math.round(t.x/2),d=Math.round(t.y/2),f=[[1,0],[-1,0],[0,1],[0,-1]],p=[{x:c,y:l,dir:-1,turns:0,parent:null}],m=new Map;for(;p.length>0;){let e=p.shift();for(let t=0;t<4;t++){let n=e.dir===-1||e.dir===t?e.turns:e.turns+1;if(n>2)continue;let c=e.x+f[t][0],l=e.y+f[t][1];for(;c>=r&&c<=i&&l>=a&&l<=o;){if(c===u&&l===d)return ee({x:c,y:l,dir:t,turns:n,parent:e});if(s.has(`${c},${l}`))break;let r=`${c},${l},${t}`,i=m.get(r);(i===void 0||n<i)&&(m.set(r,n),p.push({x:c,y:l,dir:t,turns:n,parent:e})),c+=f[t][0],l+=f[t][1]}}}return null}function ee(e){let t=[],n=e;for(;n;)t.push({x:n.x*2+1,y:n.y*2+1}),n=n.parent;t.reverse();let r=[];for(let e of t){if(r.length>=2){let t=r[r.length-2],n=r[r.length-1];if(t.x===n.x&&n.x===e.x||t.y===n.y&&n.y===e.y){r[r.length-1]=e;continue}}r.push(e)}return r}function y(e){let t=0x811c9dc5,n=String(e);for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function b(e){let t=e>>>0;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function x(e,t){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1)),i=e[n];e[n]=e[r],e[r]=i}return e}function te(){let e=new Date;return`${e.getFullYear()}${String(e.getMonth()+1).padStart(2,`0`)}${String(e.getDate()).padStart(2,`0`)}`}function S(){return String(Math.floor(1e5+Math.random()*899999))}var C=[``,`一`,`二`,`三`,`四`,`五`,`六`,`七`,`八`,`九`],w=[{id:`wind-E`,char:`東`,label:`E`,color:`#0f766e`,accent:`#ccfbf1`,tilt:-4},{id:`wind-S`,char:`南`,label:`S`,color:`#e11d48`,accent:`#ffe4e6`,tilt:4},{id:`wind-W`,char:`西`,label:`W`,color:`#4338ca`,accent:`#e0e7ff`,tilt:-3},{id:`wind-N`,char:`北`,label:`N`,color:`#b45309`,accent:`#fef3c7`,tilt:3}],ne=[{id:`dragon-R`,char:`中`,label:`R`,color:`#c41e3a`},{id:`dragon-G`,char:`發`,label:`G`,color:`#157a48`},{id:`dragon-W`,char:`白`,label:`W`,color:`#1d4ed8`}],T=[{id:`flower-1`,char:`梅`,label:`F1`,color:`#c2185b`,hat:`plum`,bandana:`#db2777`,accent:`#fbcfe8`},{id:`flower-2`,char:`蘭`,label:`F2`,color:`#7b1fa2`,hat:`orchid`,bandana:`#7e22ce`,accent:`#e9d5ff`},{id:`flower-3`,char:`菊`,label:`F3`,color:`#d97706`,hat:`chrys`,bandana:`#d97706`,accent:`#fef3c7`},{id:`flower-4`,char:`竹`,label:`F4`,color:`#15803d`,hat:`leaf`,bandana:`#15803d`,accent:`#dcfce7`}],E=[{id:`season-1`,char:`春`,label:`S1`,color:`#15803d`,bandana:`#ec4899`,accent:`#fce7f3`,hat:`plum`,shades:!1,snow:!1},{id:`season-2`,char:`夏`,label:`S2`,color:`#dc2626`,bandana:`#0284c7`,accent:`#fde047`,hat:``,shades:!0,snow:!1},{id:`season-3`,char:`秋`,label:`S3`,color:`#c2410c`,bandana:`#ea580c`,accent:`#ffedd5`,hat:`maple`,shades:!1,snow:!1},{id:`season-4`,char:`冬`,label:`S4`,color:`#0369a1`,bandana:`#d61f33`,accent:`#ffffff`,hat:``,shades:!1,snow:!0}];function re(e){let t=[];for(let e=1;e<=9;e++){let n={key:`dot-${e}`,matchGroup:`dot-${e}`,suit:`dot`,val:e,corner:`${e}`};t.push([n,n],[n,n])}for(let e=1;e<=9;e++){let n={key:`bam-${e}`,matchGroup:`bam-${e}`,suit:`bam`,val:e,corner:`${e}`};t.push([n,n],[n,n])}for(let e=1;e<=9;e++){let n={key:`wan-${e}`,matchGroup:`wan-${e}`,suit:`wan`,val:e,corner:`${e}`};t.push([n,n],[n,n])}for(let e of w){let n={key:e.id,matchGroup:e.id,suit:`wind`,char:e.char,corner:e.label,color:e.color,accent:e.accent,tilt:e.tilt};t.push([n,n],[n,n])}for(let e of ne){let n={key:e.id,matchGroup:e.id,suit:`dragon`,char:e.char,color:e.color,corner:e.label};t.push([n,n],[n,n])}return t.push([{key:T[0].id,matchGroup:`flower`,suit:`flower`,...T[0],corner:T[0].label},{key:T[1].id,matchGroup:`flower`,suit:`flower`,...T[1],corner:T[1].label}],[{key:T[2].id,matchGroup:`flower`,suit:`flower`,...T[2],corner:T[2].label},{key:T[3].id,matchGroup:`flower`,suit:`flower`,...T[3],corner:T[3].label}]),t.push([{key:E[0].id,matchGroup:`season`,suit:`season`,...E[0],corner:E[0].label},{key:E[1].id,matchGroup:`season`,suit:`season`,...E[1],corner:E[1].label}],[{key:E[2].id,matchGroup:`season`,suit:`season`,...E[2],corner:E[2].label},{key:E[3].id,matchGroup:`season`,suit:`season`,...E[3],corner:E[3].label}]),e===72?t.filter((e,t)=>t%2==0):t}function ie(e,t){let n=[];for(let e=1;e<=9;e++)n.push({key:`dot-${e}`,matchGroup:`dot-${e}`,suit:`dot`,val:e,corner:`${e}`}),n.push({key:`bam-${e}`,matchGroup:`bam-${e}`,suit:`bam`,val:e,corner:`${e}`}),n.push({key:`wan-${e}`,matchGroup:`wan-${e}`,suit:`wan`,val:e,corner:`${e}`});for(let e of w)n.push({key:e.id,matchGroup:e.id,suit:`wind`,char:e.char,corner:e.label,color:e.color,accent:e.accent,tilt:e.tilt});for(let e of ne)n.push({key:e.id,matchGroup:e.id,suit:`dragon`,char:e.char,color:e.color,corner:e.label});x(n,t);let r=Math.floor(e/3),i=Math.min(n.length,Math.max(12,Math.min(24,Math.ceil(r*.6)))),a=n.slice(0,i),o=[];for(let e=0;e<r;e++){let t=a[e%a.length];o.push([t,t,t])}return o}function ae(e,t,n,r,i){let a=x(t.slice(),i),o=new Set(e),s=[];for(;o.size>=n;){let e=[];for(let t of o)r(t,o)&&e.push(t);if(e.length<n)return null;x(e,i),e.sort((e,t)=>t.z-e.z+(i()-.5)*1.4);let t=a.pop();if(!t||t.length<n)return null;for(let r=0;r<n;r++){let n=e[r];o.delete(n),s.push({slot:n,def:t[r]})}}return o.size===0?s.map((e,t)=>({id:t,x:e.slot.x,y:e.slot.y,z:e.slot.z,def:e.def,removed:!1})):null}var oe=t({default:()=>se}),se={id:`classic`,name:`Classic Solitaire`,description:`Match uncovered pairs with a free left or right edge.`,order:1,isDefault:!0,matchGroupSize:2,defaultBoardId:`random`,supportedSizes:[144,72],isSelectable(e,t){return g(e,t)},canMatch(e){return e.length===2&&e[0].id!==e[1].id&&e[0].def.matchGroup===e[1].def.matchGroup},buildGroups(e){return re(e)},assignSolvable(e,t,n){return ae(e,t,2,g,n)}},ce=t({default:()=>le}),le={id:`shisen-sho`,name:`Shisen-Sho Connect`,description:`Flat 2D tile connect! Pair matches linked by up to two 90° turns.`,order:3,matchGroupSize:2,defaultBoardId:`shisen-grid`,supportedSizes:[72,144],isSelectable(){return!0},canMatch(e,t){return e.length===2&&v(e[0],e[1],t)!==null},getMatchPath(e,t,n){return v(e,t,n)},buildGroups(e){return re(e)},assignSolvable(e,t,n){let r=t.flat(),i=e.map((e,t)=>({id:t,x:e.x,y:e.y,z:e.z,def:r[t%r.length],removed:!1}));for(let t=0;t<10;t++){let t=x(r.slice(),n),a=e.map((e,n)=>({id:n,x:e.x,y:e.y,z:e.z,def:t[n%t.length],removed:!1})),o=0;for(let e=0;e<a.length;e++)for(let t=e+1;t<a.length;t++)if(v(a[e],a[t],a)&&++o>=5)return a;i=a}return i}},ue=t({default:()=>de}),de={id:`triple-match`,name:`Triple-Tile Match`,description:`Collect 3 matching uncovered tiles using the 7-slot holding tray.`,order:2,matchGroupSize:3,defaultBoardId:`random`,supportedSizes:[72,144],trayCapacity:7,isSelectable(e,t){return _(e,t)},canMatch(e){return e.length===3&&e.every(t=>t.def.matchGroup===e[0].def.matchGroup)},buildGroups(e,t){return ie(e,t)},assignSolvable(e,t,n){return ae(e,t,3,_,n)}},D={1:[[30,42,13,`#c41e3a`]],2:[[30,27,8.6,`#157a48`],[30,57,8.6,`#1d4ed8`]],3:[[18,24,7.2,`#1d4ed8`],[30,43,7.2,`#c41e3a`],[42,62,7.2,`#157a48`]],4:[[20,27,7.6,`#1d4ed8`],[40,27,7.6,`#157a48`],[20,57,7.6,`#157a48`],[40,57,7.6,`#1d4ed8`]],5:[[18,25,7,`#1d4ed8`],[42,25,7,`#157a48`],[30,44,7,`#c41e3a`],[18,62,7,`#157a48`],[42,62,7,`#1d4ed8`]],6:[[20,23,6.4,`#157a48`],[40,23,6.4,`#157a48`],[20,44,6.4,`#c41e3a`],[40,44,6.4,`#c41e3a`],[20,61,6.4,`#c41e3a`],[40,61,6.4,`#c41e3a`]],7:[[16,19,5.6,`#157a48`],[30,24,5.6,`#157a48`],[44,29,5.6,`#157a48`],[20,46,6,`#c41e3a`],[40,46,6,`#c41e3a`],[20,62,6,`#c41e3a`],[40,62,6,`#c41e3a`]],8:[[20,20,5.6,`#1d4ed8`],[40,20,5.6,`#1d4ed8`],[20,35,5.6,`#1d4ed8`],[40,35,5.6,`#1d4ed8`],[20,50,5.6,`#1d4ed8`],[40,50,5.6,`#1d4ed8`],[20,65,5.6,`#1d4ed8`],[40,65,5.6,`#1d4ed8`]],9:[[16,22,5.5,`#157a48`],[30,22,5.5,`#157a48`],[44,22,5.5,`#157a48`],[16,42,5.5,`#c41e3a`],[30,42,5.5,`#c41e3a`],[44,42,5.5,`#c41e3a`],[16,62,5.5,`#1d4ed8`],[30,62,5.5,`#1d4ed8`],[44,62,5.5,`#1d4ed8`]]},O={2:[[30,19,20,`#1d4ed8`],[30,45,20,`#157a48`]],3:[[30,19,20,`#1d4ed8`],[20,45,20,`#157a48`],[40,45,20,`#157a48`]],4:[[20,19,20,`#1d4ed8`],[40,19,20,`#157a48`],[20,45,20,`#157a48`],[40,45,20,`#1d4ed8`]],5:[[17,19,20,`#157a48`],[43,19,20,`#1d4ed8`],[30,33,19,`#c41e3a`],[17,46,20,`#1d4ed8`],[43,46,20,`#157a48`]],6:[[18,19,20,`#157a48`],[30,19,20,`#157a48`],[42,19,20,`#157a48`],[18,46,20,`#1d4ed8`],[30,46,20,`#1d4ed8`],[42,46,20,`#1d4ed8`]],7:[[30,15,14,`#c41e3a`],[18,34,14,`#157a48`],[30,34,14,`#1d4ed8`],[42,34,14,`#157a48`],[18,52,14,`#157a48`],[30,52,14,`#1d4ed8`],[42,52,14,`#157a48`]],8:[[16,17,15,`#157a48`],[30,17,15,`#157a48`],[44,17,15,`#157a48`],[23,35,14,`#c41e3a`],[37,35,14,`#c41e3a`],[16,52,15,`#1d4ed8`],[30,52,15,`#1d4ed8`],[44,52,15,`#1d4ed8`]],9:[[17,17,14,`#c41e3a`],[30,17,14,`#1d4ed8`],[43,17,14,`#157a48`],[17,35,14,`#c41e3a`],[30,35,14,`#1d4ed8`],[43,35,14,`#157a48`],[17,53,14,`#c41e3a`],[30,53,14,`#1d4ed8`],[43,53,14,`#157a48`]]};function k(e,t,n,r){return`
    <rect x="${e-2.6}" y="${t}" width="5.2" height="${n}" rx="2.4" fill="${r}" />
    <line x1="${e-2.2}" y1="${t+n/2}" x2="${e+2.2}" y2="${t+n/2}" stroke="#fcf8ee" stroke-width="1.2" />
  `}var et=t({default:()=>tt}),A=new Map,tt={id:`classic`,name:`Classic Traditional`,description:`Crisp ivory tiles with traditional Dots, Bamboo, Characters, Winds, and Dragons.`,order:2,renderTileSvg(e){let t=A.get(e.key);if(t)return t;let n=``,r=e.suit===`wan`?`#b91c1c`:e.suit===`bam`?`#157a48`:e.suit===`dot`?`#1d4ed8`:e.color||`#1f2937`;e.suit===`dot`&&e.val?n=D[e.val].map(([e,t,n,r])=>`
            <circle cx="${e}" cy="${t}" r="${n}" fill="${r}" />
            <circle cx="${e}" cy="${t}" r="${(n*.58).toFixed(1)}" fill="none" stroke="#fcf8ee" stroke-width="1.3" />
            <circle cx="${e}" cy="${t}" r="${(n*.22).toFixed(1)}" fill="#fcf8ee" />
          `).join(``):e.suit===`bam`&&e.val?n=e.val===1?`
          <ellipse cx="30" cy="48" rx="11" ry="14" fill="#157a48"/>
          <path d="M19 52 Q30 68 41 52 Q30 58 19 52Z" fill="#0e5a34"/>
          <circle cx="30" cy="29" r="7.5" fill="#157a48"/>
          <path d="M36 27 L44 29 L36 32 Z" fill="#d97706"/>
          <circle cx="32" cy="27.5" r="1.6" fill="#fff"/>
          <path d="M23 44 Q30 39 37 44 Q30 54 23 44Z" fill="#c41e3a"/>
          <path d="M27 61 L24 68 M33 61 L36 68" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
        `:O[e.val].map(([e,t,n,r])=>k(e,t,n,r)).join(``):e.suit===`wan`&&e.val?n=`
        <text x="30" y="34" text-anchor="middle" font-size="22" font-weight="800" fill="#182026">${C[e.val]}</text>
        <text x="30" y="62" text-anchor="middle" font-size="25" font-weight="800" fill="#c41e3a">萬</text>
      `:e.suit===`wind`?n=`<text x="30" y="53" text-anchor="middle" font-size="34" font-weight="800" fill="#182026">${e.char}</text>`:e.suit===`dragon`?n=e.key===`dragon-W`?`
          <rect x="13" y="16" width="34" height="48" rx="4" fill="none" stroke="#1d4ed8" stroke-width="3.2"/>
          <rect x="18" y="21" width="24" height="38" rx="2" fill="none" stroke="#1d4ed8" stroke-width="1.2" stroke-dasharray="3 2"/>
        `:`<text x="30" y="53" text-anchor="middle" font-size="35" font-weight="900" fill="${e.color}">${e.char}</text>`:e.suit===`flower`?n=`
        <circle cx="30" cy="43" r="19" fill="#f472b6" fill-opacity="0.14" stroke="${e.color}" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="30" y="52" text-anchor="middle" font-size="27" font-weight="800" fill="${e.color}">${e.char}</text>
      `:e.suit===`season`&&(n=`
        <circle cx="30" cy="43" r="19" fill="#38bdf8" fill-opacity="0.14" stroke="${e.color}" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="30" y="52" text-anchor="middle" font-size="27" font-weight="800" fill="${e.color}">${e.char}</text>
      `);let i=`
      <svg viewBox="0 0 60 78" xmlns="http://www.w3.org/2000/svg">
        <text x="6.5" y="13" font-size="9.5" font-weight="800" fill="${r}">${e.corner}</text>
        ${n}
      </svg>
    `;return A.set(e.key,i),i}},nt=t({default:()=>it});function j(e={}){let{cx:t=30,cy:n=43,scale:r=1,bandana:i=`#d61f33`,snowflakes:a=!0,tongue:o=!0,wink:s=!1,shades:c=!1,tilt:l=0,hat:u=``,accent:d=`#ffffff`,showBandana:f=!0,showTail:p=!0}=e,m=p?`<path d="M-7 -17 C-8 -24, 1 -26, 4 -20 C6 -17, 2 -15, -2 -16 Z" fill="#fbf3e4" stroke="#d9c3a5" stroke-width="0.8"/>`:``,h=``;u===`plum`?h=`<g transform="translate(12.5,-14.5)">
      <circle cx="0" cy="-3.2" r="2.8" fill="#f472b6"/><circle cx="3" cy="-1" r="2.8" fill="#f472b6"/>
      <circle cx="1.9" cy="2.6" r="2.8" fill="#f472b6"/><circle cx="-1.9" cy="2.6" r="2.8" fill="#f472b6"/>
      <circle cx="-3" cy="-1" r="2.8" fill="#f472b6"/><circle cx="0" cy="0" r="2" fill="#fde047"/>
    </g>`:u===`orchid`?h=`<g transform="translate(0,-17.5)">
      <ellipse cx="-5.5" cy="0" rx="5.5" ry="3.3" fill="#a855f7" transform="rotate(-16 -5.5 0)"/>
      <ellipse cx="5.5" cy="0" rx="5.5" ry="3.3" fill="#a855f7" transform="rotate(16 5.5 0)"/>
      <circle cx="0" cy="0.4" r="2.6" fill="#f3e8ff"/>
    </g>`:u===`chrys`?h=`<g transform="translate(0,-17.5)">
      <circle cx="-7.5" cy="2" r="3.1" fill="#f59e0b"/><circle cx="0" cy="-1" r="3.8" fill="#fbbf24"/>
      <circle cx="7.5" cy="2" r="3.1" fill="#f59e0b"/><circle cx="-7.5" cy="2" r="1.2" fill="#fffbeb"/>
      <circle cx="0" cy="-1" r="1.5" fill="#b45309"/><circle cx="7.5" cy="2" r="1.2" fill="#fffbeb"/>
    </g>`:u===`leaf`?h=`<g transform="translate(0,-17.5)">
      <path d="M0 3 Q-8 -6 -10 -1 Q-5 3 0 3Z" fill="#22c55e"/>
      <path d="M0 3 Q8 -6 10 -1 Q5 3 0 3Z" fill="#16a34a"/>
      <line x1="0" y1="3" x2="0" y2="-3" stroke="#15803d" stroke-width="1.2" stroke-linecap="round"/>
    </g>`:u===`maple`&&(h=`<g transform="translate(12.5,-14.5) rotate(18)">
      <path d="M0 -5.8 L1.9 -1.8 L5.8 -2.8 L2.8 0.9 L4.8 4 L0 2.3 L-4.8 4 L-2.8 0.9 L-5.8 -2.8 L-1.9 -1.8 Z" fill="#ea580c"/>
    </g>`);let g=``;g=c?`
      <rect x="-12.8" y="-4.4" width="10.8" height="6.8" rx="3" fill="#18181b" stroke="#f59e0b" stroke-width="1.2"/>
      <rect x="2" y="-4.4" width="10.8" height="6.8" rx="3" fill="#18181b" stroke="#f59e0b" stroke-width="1.2"/>
      <line x1="-2" y1="-1.4" x2="2" y2="-1.4" stroke="#f59e0b" stroke-width="1.3"/>
      <line x1="-10.2" y1="-2.4" x2="-6.8" y2="-2.4" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.72"/>
      <line x1="4.6" y1="-2.4" x2="8" y2="-2.4" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.72"/>`:s?`
      <circle cx="-7" cy="-1.2" r="3.1" fill="#19110d"/>
      <circle cx="-8.1" cy="-2.3" r="1.15" fill="#ffffff"/>
      <circle cx="-6.1" cy="-0.3" r="0.45" fill="#ffffff"/>
      <path d="M4 -1.2 Q7 -4.4 10 -1.2" fill="none" stroke="#19110d" stroke-width="2" stroke-linecap="round"/>`:`
      <circle cx="-7" cy="-1.2" r="3.1" fill="#19110d"/>
      <circle cx="-8.1" cy="-2.3" r="1.15" fill="#ffffff"/>
      <circle cx="-6.1" cy="-0.3" r="0.45" fill="#ffffff"/>
      <circle cx="7" cy="-1.2" r="3.1" fill="#19110d"/>
      <circle cx="5.9" cy="-2.3" r="1.15" fill="#ffffff"/>
      <circle cx="7.9" cy="-0.3" r="0.45" fill="#ffffff"/>`;let _=o?`<path d="M-2.2 6.1 C-2.4 10.6, 2.4 10.6, 2.2 6.1 Z" fill="#f4729b" stroke="#d94d78" stroke-width="0.5"/>
       <line x1="0" y1="6.3" x2="0" y2="8.8" stroke="#d94d78" stroke-width="0.55" stroke-linecap="round"/>`:``,v=``;return f&&(v=`
      <path d="M-13.2 11.4 Q0 15.2 13.2 11.4 L0 26.2 Z" fill="${i}" stroke="#7f1d1d" stroke-opacity="0.4" stroke-width="0.7" stroke-linejoin="round"/>
      ${a?`<g stroke="${d}" stroke-width="0.9" stroke-linecap="round" opacity="0.94">
           <path d="M0 16.2 L0 21.4 M-2.6 18.8 L2.6 18.8 M-1.8 17 L1.8 20.6 M1.8 17 L-1.8 20.6"/>
           <path d="M-7.2 13.4 L-7.2 16.4 M-8.7 14.9 L-5.7 14.9"/>
           <path d="M7.2 13.4 L7.2 16.4 M5.7 14.9 L8.7 14.9"/>
         </g>
         <circle cx="-3.8" cy="17.8" r="0.75" fill="${d}" opacity="0.88"/>
         <circle cx="3.8" cy="17.8" r="0.75" fill="${d}" opacity="0.88"/>`:`<circle cx="0" cy="18.2" r="1.35" fill="${d}" opacity="0.88"/>
         <circle cx="-5.8" cy="14.8" r="1.05" fill="${d}" opacity="0.88"/>
         <circle cx="5.8" cy="14.8" r="1.05" fill="${d}" opacity="0.88"/>`}`),`
    <g transform="translate(${t},${n}) scale(${r}) rotate(${l})">
      ${m}
      <ellipse cx="-12.2" cy="-12.2" rx="6" ry="7.2" transform="rotate(-24 -12.2 -12.2)" fill="url(#pomEarGrad)" stroke="#c79563" stroke-width="0.8"/>
      <ellipse cx="-11.3" cy="-10.8" rx="3.1" ry="4.1" transform="rotate(-24 -11.3 -10.8)" fill="#f9ead4"/>
      <ellipse cx="12.2" cy="-12.2" rx="6" ry="7.2" transform="rotate(24 12.2 -12.2)" fill="url(#pomEarGrad)" stroke="#c79563" stroke-width="0.8"/>
      <ellipse cx="11.3" cy="-10.8" rx="3.1" ry="4.1" transform="rotate(24 11.3 -10.8)" fill="#f9ead4"/>
      <path d="M-16.8 -1.5 C-18.8 -9.5, -11.2 -17.2, 0 -16.8 C11.2 -17.2, 18.8 -9.5, 16.8 -1.5 C19.2 4.5, 14.5 14.5, 0 14.8 C-14.5 14.5, -19.2 4.5, -16.8 -1.5 Z"
            fill="url(#pomFurGrad)" stroke="#d2bc9d" stroke-width="0.95"/>
      <ellipse cx="0" cy="-3.5" rx="10.5" ry="6.8" fill="url(#pomBridgeGrad)"/>
      <ellipse cx="-9.5" cy="4.4" rx="4" ry="2.4" fill="#f7b7ae" opacity="0.34"/>
      <ellipse cx="9.5" cy="4.4" rx="4" ry="2.4" fill="#f7b7ae" opacity="0.34"/>
      <ellipse cx="0" cy="4.2" rx="6.6" ry="5" fill="#fffdf9"/>
      ${g}
      <ellipse cx="0" cy="2.1" rx="2.55" ry="1.85" fill="#231814"/>
      <ellipse cx="-0.7" cy="1.5" rx="0.8" ry="0.45" fill="#827067"/>
      <path d="M-4.5 4.8 Q0 9.6 4.5 4.8 Q0 6.8 -4.5 4.8 Z" fill="#2a1918"/>
      <path d="M-5.1 4.4 Q-2.2 6.7 0 4.6 Q2.2 6.7 5.1 4.4" fill="none" stroke="#231814" stroke-width="1.1" stroke-linecap="round"/>
      ${_}
      ${v}
      ${h}
    </g>`}function rt(e=48.5,t=11.5){return`
    <g transform="translate(${e},${t}) scale(0.28)">
      <ellipse cx="-11" cy="-11" rx="6" ry="7" transform="rotate(-24 -11 -11)" fill="#dfa870"/>
      <ellipse cx="11" cy="-11" rx="6" ry="7" transform="rotate(24 11 -11)" fill="#dfa870"/>
      <circle cx="0" cy="0" r="15" fill="#fffaf0" stroke="#c8ae8a" stroke-width="1.8"/>
      <circle cx="-6" cy="-1" r="2.8" fill="#19110d"/>
      <circle cx="6" cy="-1" r="2.8" fill="#19110d"/>
      <ellipse cx="0" cy="2" rx="2.4" ry="1.8" fill="#231814"/>
      <path d="M-2.2 5.2 Q0 9.5 2.2 5.2 Z" fill="#f4729b"/>
    </g>`}var M=new Map,it={id:`pom`,name:`Teacup Pom (Default)`,description:`Custom-illustrated Teacup Pomeranian tiles across all 144 tiles.`,order:1,isDefault:!0,sharedDefsSvg:`
    <radialGradient id="pomFurGrad" cx="50%" cy="42%" r="58%">
      <stop offset="0%" stop-color="#fffdf8"/>
      <stop offset="72%" stop-color="#fff6e6"/>
      <stop offset="100%" stop-color="#f2e0c4"/>
    </radialGradient>
    <radialGradient id="pomBridgeGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#dfae79" stop-opacity="0.62"/>
      <stop offset="65%" stop-color="#e8c396" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#fffaf0" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="pomEarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#d59457"/>
      <stop offset="55%" stop-color="#e6b885"/>
      <stop offset="100%" stop-color="#f8e8cf"/>
    </linearGradient>
  `,renderTileSvg(e){let t=M.get(e.key);if(t)return t;let n=``,r=e.suit===`wan`?`#b91c1c`:e.suit===`bam`?`#157a48`:e.suit===`dot`?`#1d4ed8`:e.color||`#1f2937`;if(e.suit===`dot`&&e.val)n=e.val===1?`
          <circle cx="30" cy="43" r="23.5" fill="#fef3c7" stroke="#c41e3a" stroke-width="1.8" stroke-dasharray="3 2"/>
          ${j({cx:30,cy:42,scale:.86,bandana:`#d61f33`,snowflakes:!0,tilt:-5})}
        `:D[e.val].map(([e,t,n,r])=>function(e,t,n,r){let i=(n/8).toFixed(2);return`
    <g transform="translate(${e},${t})">
      <circle cx="0" cy="0" r="${n}" fill="${r}"/>
      <circle cx="0" cy="0" r="${(n*.84).toFixed(2)}" fill="#fffaf0"/>
      <g transform="scale(${i})">
        <ellipse cx="-4.3" cy="-4.2" rx="2.2" ry="2.6" transform="rotate(-22 -4.3 -4.2)" fill="#dfa870"/>
        <ellipse cx="4.3" cy="-4.2" rx="2.2" ry="2.6" transform="rotate(22 4.3 -4.2)" fill="#dfa870"/>
        <circle cx="0" cy="0.4" r="5.3" fill="#fffaf0" stroke="#e2cca8" stroke-width="0.5"/>
        <circle cx="-2.1" cy="-0.3" r="1.05" fill="#1a120e"/>
        <circle cx="2.1" cy="-0.3" r="1.05" fill="#1a120e"/>
        <circle cx="-2.4" cy="-0.7" r="0.35" fill="#ffffff"/>
        <circle cx="1.8" cy="-0.7" r="0.35" fill="#ffffff"/>
        <ellipse cx="0" cy="0.9" rx="0.9" ry="0.65" fill="#231814"/>
        <path d="M-1 2.2 Q0 3.7 1 2.2 Z" fill="#f4729b"/>
      </g>
    </g>`}(e,t,n,r)).join(``);else if(e.suit===`bam`&&e.val)n=e.val===1?`
          <g opacity="0.88">
            <path d="M10 68 Q12 46 15 24" stroke="#15803d" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <ellipse cx="9" cy="36" rx="4.5" ry="1.8" fill="#22c55e" transform="rotate(-32 9 36)"/>
            <ellipse cx="17" cy="28" rx="4.5" ry="1.8" fill="#16a34a" transform="rotate(24 17 28)"/>
            <path d="M51 68 Q49 48 46 26" stroke="#15803d" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <ellipse cx="52" cy="39" rx="4.5" ry="1.8" fill="#22c55e" transform="rotate(28 52 39)"/>
          </g>
          <ellipse cx="30" cy="54" rx="13" ry="11" fill="url(#pomFurGrad)" stroke="#d2bc9d" stroke-width="0.9"/>
          <rect x="20.5" y="56" width="6.5" height="14" rx="3.2" fill="#fffaf0" stroke="#d2bc9d" stroke-width="0.8"/>
          <ellipse cx="23.8" cy="68.5" rx="3.5" ry="2.2" fill="#e8c396"/>
          <rect x="33" y="56" width="6.5" height="14" rx="3.2" fill="#fffaf0" stroke="#d2bc9d" stroke-width="0.8"/>
          <ellipse cx="36.2" cy="68.5" rx="3.5" ry="2.2" fill="#e8c396"/>
          ${j({cx:30,cy:35,scale:.84,bandana:`#d61f33`,snowflakes:!0,tilt:-5})}
        `:O[e.val].map(([e,t,n,r])=>k(e,t,n,r)).join(``)+rt();else if(e.suit===`wan`&&e.val)n=`
        <text x="30" y="30" text-anchor="middle" font-size="18" font-weight="800" fill="#182026">${C[e.val]}</text>
        <text x="30" y="49" text-anchor="middle" font-size="19" font-weight="900" fill="#c41e3a">萬</text>
        ${j({cx:30,cy:65,scale:.62,showBandana:!1,showTail:!1})}
        <ellipse cx="18.5" cy="73.5" rx="3.1" ry="2.1" fill="#f0d3ae" stroke="#cfa97e" stroke-width="0.6"/>
        <ellipse cx="41.5" cy="73.5" rx="3.1" ry="2.1" fill="#f0d3ae" stroke="#cfa97e" stroke-width="0.6"/>
      `;else if(e.suit===`wind`)n=`
        <text x="48" y="14.5" text-anchor="middle" font-size="11.5" font-weight="900" fill="${e.color}">${e.char}</text>
        ${j({cx:30,cy:44,scale:.94,bandana:e.color,snowflakes:!1,accent:e.accent,tilt:e.tilt})}
      `;else if(e.suit===`dragon`)e.key===`dragon-W`?n=`
          <rect x="7" y="13" width="46" height="58" rx="5" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
          <rect x="10.5" y="16.5" width="39" height="51" rx="3" fill="none" stroke="#93c5fd" stroke-width="1" stroke-dasharray="3 2"/>
          ${j({cx:30,cy:35,scale:.72,showBandana:!1,showTail:!0,tilt:-3})}
          <ellipse cx="21.5" cy="46.5" rx="3.2" ry="2.2" fill="#f7e3c8" stroke="#d2bc9d" stroke-width="0.7"/>
          <ellipse cx="38.5" cy="46.5" rx="3.2" ry="2.2" fill="#f7e3c8" stroke="#d2bc9d" stroke-width="0.7"/>
          <path d="M43 49 C49 49, 49 59, 41.5 59" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M16 47 L44 47 C43.5 60, 38 64.5, 30 64.5 C22 64.5, 16.5 60, 16 47 Z" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
          <path d="M18.5 53 Q30 56 41.5 53" fill="none" stroke="#3b82f6" stroke-width="1.2" stroke-dasharray="2.5 2"/>
          <ellipse cx="30" cy="65.5" rx="15" ry="2.2" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
        `:e.key===`dragon-R`?n=`
          <text x="48" y="14.5" text-anchor="middle" font-size="11.5" font-weight="900" fill="#c41e3a">中</text>
          ${j({cx:30,cy:44,scale:.96,bandana:`#d61f33`,snowflakes:!0,tilt:-5})}
        `:e.key===`dragon-G`&&(n=`
          <text x="48" y="14.5" text-anchor="middle" font-size="11.5" font-weight="900" fill="#157a48">發</text>
          ${j({cx:30,cy:44,scale:.96,bandana:`#15803d`,snowflakes:!1,wink:!0,accent:`#fde047`,tilt:4})}
        `);else if(e.suit===`flower`)n=`
        <text x="48" y="14.5" text-anchor="middle" font-size="11" font-weight="900" fill="${e.color}">${e.char}</text>
        ${j({cx:30,cy:45,scale:.9,bandana:e.bandana,snowflakes:!1,hat:e.hat,accent:e.accent,tilt:-3})}
      `;else if(e.suit===`season`){let t=e.snow?`<g stroke="#38bdf8" stroke-width="1" opacity="0.85"><path d="M10 26 L10 32 M7 29 L13 29"/><path d="M50 58 L50 64 M47 61 L53 61"/></g>`:``;n=`
        <text x="48" y="14.5" text-anchor="middle" font-size="11" font-weight="900" fill="${e.color}">${e.char}</text>
        ${t}
        ${j({cx:30,cy:44,scale:.92,bandana:e.bandana,snowflakes:e.snow,shades:e.shades,hat:e.hat,accent:e.accent,tilt:e.snow?-5:3})}
      `}let i=`
      <svg viewBox="0 0 60 78" xmlns="http://www.w3.org/2000/svg">
        <text x="6.5" y="${e.key===`dragon-W`?`10.5`:`13`}" font-size="${e.key===`dragon-W`?`8.5`:`9.5`}" font-weight="800" fill="${r}">${e.corner}</text>
        ${n}
      </svg>
    `;return M.set(e.key,i),i}},at=t({default:()=>ot}),ot={id:`jade`,name:`Imperial Jade`,description:`Classic emerald felt with warm brushed-gold trim.`,order:1,isDefault:!0,metaThemeColor:`#0f3d2e`,tokens:{bgTop:`#0c3528`,bgMid:`#124d3a`,bgBot:`#09261d`,surface:`rgba(8, 28, 21, 0.78)`,surfaceSolid:`#103226`,border:`rgba(255, 255, 255, 0.14)`,text:`#f5f2e8`,textMuted:`rgba(245, 242, 232, 0.7)`,accent:`#e4b94d`,accentDark:`#b98b24`,tileBack:`#137a54`,tileBackDark:`#0c583c`,tileSide:`#dfd5bc`,tileFace:`#fcf8ee`,tileFaceHi:`#fffdf7`}},st=t({default:()=>ct}),ct={id:`linen`,name:`Soft Linen`,description:`Bright warm-linen daylight surface.`,order:4,isLight:!0,metaThemeColor:`#d9d0be`,tokens:{bgTop:`#d9d0be`,bgMid:`#e6dfd1`,bgBot:`#c8beaa`,surface:`rgba(255, 252, 245, 0.88)`,surfaceSolid:`#f6f1e6`,border:`rgba(45, 38, 28, 0.14)`,text:`#231f1a`,textMuted:`rgba(35, 31, 26, 0.65)`,accent:`#b57c16`,accentDark:`#8e5f0d`,tileBack:`#1f7c58`,tileBackDark:`#145a3f`,tileSide:`#dfd5bc`,tileFace:`#fcf8ee`,tileFaceHi:`#fffdf7`}},lt=t({default:()=>ut}),ut={id:`rosewood`,name:`Rosewood`,description:`Warm burgundy mahogany parlor table.`,order:3,metaThemeColor:`#3a171c`,tokens:{bgTop:`#3a171c`,bgMid:`#532128`,bgBot:`#270e12`,surface:`rgba(42, 14, 18, 0.82)`,surfaceSolid:`#41181e`,border:`rgba(255, 255, 255, 0.14)`,text:`#f5f2e8`,textMuted:`rgba(245, 242, 232, 0.7)`,accent:`#e4b94d`,accentDark:`#b98b24`,tileBack:`#8f2d38`,tileBackDark:`#631b23`,tileSide:`#dfd5bc`,tileFace:`#fcf8ee`,tileFaceHi:`#fffdf7`}},dt=t({default:()=>en}),en={id:`slate`,name:`Midnight Slate`,description:`Deep evening sapphire felt for low-glare play.`,order:2,metaThemeColor:`#151c2c`,tokens:{bgTop:`#151c2c`,bgMid:`#1e2940`,bgBot:`#0f1420`,surface:`rgba(15, 21, 34, 0.82)`,surfaceSolid:`#182236`,border:`rgba(255, 255, 255, 0.14)`,text:`#f5f2e8`,textMuted:`rgba(245, 242, 232, 0.7)`,accent:`#e4b94d`,accentDark:`#b98b24`,tileBack:`#2d5c8a`,tileBackDark:`#1d3f61`,tileSide:`#dfd5bc`,tileFace:`#fcf8ee`,tileFaceHi:`#fffdf7`}};function N(e){let t=Object.values(e).map(e=>e.default).sort((e,t)=>(e.order??100)-(t.order??100)||e.id.localeCompare(t.id)),n=new Map;for(let e of t)n.set(e.id,e);return n}var P=N(Object.assign({"./boards/bridges.ts":r,"./boards/fortress.ts":a,"./boards/pagodas.ts":s,"./boards/pyramid.ts":l,"./boards/random.ts":d,"./boards/shisen-grid.ts":p})),F=N(Object.assign({"./modes/classic.ts":oe,"./modes/shisen-sho.ts":ce,"./modes/triple-match.ts":ue})),I=N(Object.assign({"./art-packs/classic/index.ts":et,"./art-packs/teacup-pom/index.ts":nt})),L=N(Object.assign({"./themes/jade.ts":at,"./themes/linen.ts":st,"./themes/rosewood.ts":lt,"./themes/slate.ts":dt}));function R(e){return Array.from(P.values()).filter(t=>t.compatibleModes&&t.compatibleModes.length>0?t.compatibleModes.includes(e.id):t.supportedSizes.some(t=>e.supportedSizes.includes(t)))}function tn(){for(let e of F.values())if(e.isDefault)return e;return F.get(`classic`)??Array.from(F.values())[0]}function nn(){for(let e of I.values())if(e.isDefault)return e;return I.get(`pom`)??Array.from(I.values())[0]}function rn(){for(let e of L.values())if(e.isDefault)return e;return L.get(`jade`)??Array.from(L.values())[0]}var z=new class{ctx=null;enabled=!0;getAudio(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}),this.ctx}play(e){if(!this.enabled)return;let t=this.getAudio();if(!t)return;let n=t.currentTime,r=(e,n,r,i)=>{let a=t.createOscillator(),o=t.createGain();a.type=`triangle`,a.frequency.setValueAtTime(e,n),a.frequency.exponentialRampToValueAtTime(e*.45,n+r),o.gain.setValueAtTime(i,n),o.gain.exponentialRampToValueAtTime(.001,n+r),a.connect(o),o.connect(t.destination),a.start(n),a.stop(n+r)};e===`select`?r(920,n,.045,.14):e===`match`?(r(1040,n,.05,.16),r(1480,n+.04,.065,.15)):e===`error`?r(260,n,.09,.14):e===`win`&&[523.25,659.25,783.99,1046.5].forEach((e,t)=>r(e,n+t*.09,.22,.15))}},B;{let e=B||={};e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var V=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},an=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,on=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?an(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new V(`"${e}" plugin is not implemented on ${c}`,B.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new V(`"${e}.${t}()" is not implemented on ${c}`,B.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=V,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},H=(e=>e.Capacitor=on(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),U=H.registerPlugin,W=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];(n||=[]).push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new H.Exception(e,B.Unimplemented)}unavailable(e=`not available`){return new H.Exception(e,B.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},sn=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),cn=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),ln=class extends W{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=cn(n).trim(),r=cn(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=sn(e.key),n=sn(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};U(`CapacitorCookies`,{web:()=>new ln});var un=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),dn=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},er=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,tr=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=dn(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},nr=class extends W{async request(e){let t=tr(e,e.webFetchExtra),n=er(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await un(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};U(`CapacitorHttp`,{web:()=>new nr});var rr;{let e=rr||={};e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var ir;{let e=ir||={};e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var ar=class extends W{async setStyle(){this.unavailable(`not available for web`)}async getStyle(){throw this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};U(`SystemBars`,{web:()=>new ar});var G;{let e=G||={};e.Heavy=`HEAVY`,e.Medium=`MEDIUM`,e.Light=`LIGHT`}var K;{let e=K||={};e.Success=`SUCCESS`,e.Warning=`WARNING`,e.Error=`ERROR`}var or=`modulepreload`,sr=function(e,t){return new URL(e,t).href},cr={},q={},lr=function(e){return e.pathname.endsWith(`.css`)},ur=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},dr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=sr(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=lr(i);return ur(cr,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?q[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:or,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete q[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(q[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},J=U(`Haptics`,{web:()=>dr(()=>import(`./web-DC6jRv5m.js`).then(e=>new e.HapticsWeb),[],import.meta.url)}),ei=U(`SplashScreen`,{web:()=>dr(()=>import(`./web-CvSp_2ty.js`).then(e=>new e.SplashScreenWeb),[],import.meta.url)}),Y=new class{hapticsEnabled=!0;init(){try{let e=window.Capacitor?.Plugins?.SystemBars;e?.setStyle&&e.setStyle({style:`DARK`}),H.isNativePlatform()&&setTimeout(()=>{ei.hide().catch(()=>{})},250)}catch{}}triggerHaptic(e){if(this.hapticsEnabled)try{H.isNativePlatform()?e===`select`?J.selectionChanged().catch(()=>{}):e===`match`?J.impact({style:G.Light}).catch(()=>{}):e===`error`?J.notification({type:K.Warning}).catch(()=>{}):e===`win`&&J.notification({type:K.Success}).catch(()=>{}):typeof navigator<`u`&&navigator.vibrate&&(e===`match`?navigator.vibrate(12):e===`error`?navigator.vibrate([18,30,18]):e===`win`&&navigator.vibrate([25,40,25,40,60]))}catch{}}},ti=`infinite_mahjong_pom_default_v2`,X={mode:`classic`,tileArt:`pom`,style:`random`,size:144,theme:`jade`,highlight:!0,sound:!0,haptics:!0};function ni(){try{let e=localStorage.getItem(ti);if(!e)return{settings:{...X},totalWins:0};let t=JSON.parse(e);return{settings:{...X,...t.settings??{}},totalWins:typeof t.totalWins==`number`?t.totalWins:0}}catch{return{settings:{...X},totalWins:0}}}function ri(e){try{localStorage.setItem(ti,JSON.stringify(e))}catch{}}var ii=class{settings;totalWins;mode;board;artPack;theme;seed=``;styleName=`Fortress`;tiles=[];trayIds=[];selectedId=null;hintIds=[];lastMatchPath=null;score=0;combo=0;lastMatchTs=0;seconds=0;endState=`none`;history=[];timerHandle=null;listeners=new Set;constructor(){let e=ni();this.settings=e.settings,this.totalWins=e.totalWins,z.enabled=this.settings.sound,Y.hapticsEnabled=this.settings.haptics,this.mode=F.get(this.settings.mode)??tn();let t=R(this.mode);this.board=t.find(e=>e.id===this.settings.style)??P.get(this.mode.defaultBoardId)??t[0],this.artPack=I.get(this.settings.tileArt)??nn(),this.theme=L.get(this.settings.theme)??rn(),this.mode.supportedSizes.includes(this.settings.size)||(this.settings.size=this.mode.supportedSizes[0])}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(e){for(let t of this.listeners)t(e)}persist(){ri({settings:this.settings,totalWins:this.totalWins})}getActiveBoardTiles(){if(this.trayIds.length===0)return this.tiles.filter(e=>!e.removed);let e=new Set(this.trayIds);return this.tiles.filter(t=>!t.removed&&!e.has(t.id))}getTrayTiles(){let e=new Map(this.tiles.map(e=>[e.id,e]));return this.trayIds.map(t=>e.get(t)).filter(e=>!(!e||e.removed))}getRemainingCount(){return this.tiles.filter(e=>!e.removed).length}canUndo(){return this.history.length>0}getPlayableInfo(){let e=this.getActiveBoardTiles(),t=e.filter(t=>this.mode.isSelectable(t,e)),n=[];if(!this.mode.trayCapacity)for(let r=0;r<t.length;r++)for(let i=r+1;i<t.length;i++)this.mode.canMatch([t[r],t[i]],e)&&n.push([t[r],t[i]]);return{active:e,free:t,pairs:n}}startNewGame(e,t=`Guaranteed-Solvable Board Ready!`){let n=e?String(e).trim():S();this.seed=n||S(),this.selectedId=null,this.hintIds=[],this.lastMatchPath=null,this.history=[],this.trayIds=[],this.score=0,this.combo=0,this.lastMatchTs=0,this.seconds=0,this.endState=`none`;let r=this.board.supportedSizes.includes(this.settings.size)?this.settings.size:this.board.supportedSizes[0],i=null,a=this.board.name;for(let e=0;e<40&&!i;e++){let t=b(y(`${this.seed}-${e}`)),n=this.board.generateLayout(r,t);a=n.styleName;let o=this.mode.buildGroups(n.slots.length,t);i=this.mode.assignSolvable(n.slots,o,t)}if(!i){let e=P.get(`pyramid`)??this.board,t=b(y(`${this.seed}-fallback`)),n=e.generateLayout(r,t);a=n.styleName;let o=this.mode.buildGroups(n.slots.length,t);if(!(i=this.mode.assignSolvable(n.slots,o,t))){let e=x(o.flat(),t);i=n.slots.map((t,n)=>({id:n,x:t.x,y:t.y,z:t.z,def:e[n%e.length],removed:!1}))}}this.styleName=a,this.tiles=i,this.startTimer(),this.emit({type:`new-board`}),this.emit({type:`toast`,message:t})}startDaily(){let e=te();this.startNewGame(e,`Daily Board #${e}`)}setMode(e){let t=F.get(e);if(!t)return;this.mode=t,this.settings.mode=t.id;let n=R(t);n.some(e=>e.id===this.board.id)||(this.board=P.get(t.defaultBoardId)??n[0],this.settings.style=this.board.id),t.supportedSizes.includes(this.settings.size)||(this.settings.size=t.supportedSizes[0]),this.persist()}setBoardStyle(e){let t=P.get(e);t&&(this.board=t,this.settings.style=t.id,t.supportedSizes.includes(this.settings.size)||(this.settings.size=t.supportedSizes[0]),this.persist())}setBoardSize(e){this.settings.size=e===72?72:144,this.persist()}setArtPack(e){let t=I.get(e);t&&(this.artPack=t,this.settings.tileArt=t.id,this.persist(),this.emit({type:`art-change`}))}setTheme(e){let t=L.get(e);t&&(this.theme=t,this.settings.theme=t.id,this.persist(),this.emit({type:`theme-change`}))}setToggle(e,t){this.settings[e]=t,e===`sound`&&(z.enabled=t),e===`haptics`&&(Y.hapticsEnabled=t),this.persist(),e===`highlight`&&this.emit({type:`state-change`})}onTileTap(e){if(this.endState!==`none`)return;let t=this.getActiveBoardTiles(),n=t.find(t=>t.id===e);if(!n||n.removed)return;if(!this.mode.isSelectable(n,t)){z.play(`error`),Y.triggerHaptic(`error`),this.emit({type:`shake`,tileId:n.id});return}if(this.hintIds=[],this.lastMatchPath=null,this.mode.trayCapacity){this.handleTrayTap(n);return}if(this.selectedId===e){this.selectedId=null,z.play(`select`),this.emit({type:`state-change`});return}if(this.selectedId===null){this.selectedId=e,z.play(`select`),Y.triggerHaptic(`select`),this.emit({type:`state-change`});return}let r=t.find(e=>e.id===this.selectedId);if(r&&this.mode.canMatch([r,n],t)){this.pushUndo();let e=this.mode.getMatchPath?this.mode.getMatchPath(r,n,t):null;r.removed=!0,n.removed=!0,this.selectedId=null,this.lastMatchPath=e,this.awardMatchPoints(),z.play(`match`),Y.triggerHaptic(`match`),this.checkEndCondition(),this.emit({type:`state-change`})}else this.selectedId=e,z.play(`select`),Y.triggerHaptic(`select`),this.emit({type:`state-change`})}handleTrayTap(e){let t=this.mode.trayCapacity??7;if(this.trayIds.length>=t)return;this.pushUndo();let n=this.getTrayTiles(),r=n.length;for(let t=n.length-1;t>=0;t--)if(n[t].def.matchGroup===e.def.matchGroup){r=t+1;break}this.trayIds.splice(r,0,e.id);let i=this.getTrayTiles().filter(t=>t.def.matchGroup===e.def.matchGroup);if(i.length>=this.mode.matchGroupSize){let e=new Set(i.slice(0,this.mode.matchGroupSize).map(e=>e.id));for(let e of i.slice(0,this.mode.matchGroupSize))e.removed=!0;this.trayIds=this.trayIds.filter(t=>!e.has(t)),this.awardMatchPoints(),z.play(`match`),Y.triggerHaptic(`match`)}else z.play(`select`),Y.triggerHaptic(`select`);this.checkEndCondition(),this.emit({type:`state-change`})}awardMatchPoints(){let e=Date.now();this.combo=e-this.lastMatchTs<4500?Math.min(this.combo+1,8):1,this.lastMatchTs=e;let t=100*this.combo;this.score+=t,this.combo>=3&&this.emit({type:`toast`,message:`${this.combo}x Combo! +${t}`})}doUndo(){let e=this.history.pop();if(!e)return;let t=new Map(this.tiles.map(e=>[e.id,e]));for(let n of e.tiles){let e=t.get(n.id);e&&(e.removed=n.removed,e.def=n.def)}this.trayIds=[...e.trayIds],this.score=e.score,this.selectedId=null,this.hintIds=[],this.lastMatchPath=null,this.combo=0;let n=this.endState!==`none`;this.endState=`none`,n&&this.startTimer(),z.play(`select`),Y.triggerHaptic(`select`),this.emit({type:`art-change`}),this.emit({type:`state-change`})}doHint(){if(this.endState!==`none`)return;if(this.mode.trayCapacity){let{free:e}=this.getPlayableInfo(),t=this.getTrayTiles(),n=new Map,r;for(let e of t)n.set(e.def.matchGroup,(n.get(e.def.matchGroup)??0)+1);for(let[t,i]of n.entries())if(i>=2&&(r=e.find(e=>e.def.matchGroup===t)))break;if(!r){for(let[t]of n.entries())if(r=e.find(e=>e.def.matchGroup===t))break}if(!(r||=e[0])){this.emit({type:`toast`,message:`No moves left — tap Shuffle!`});return}this.hintIds=[r.id],z.play(`select`),Y.triggerHaptic(`select`),this.emit({type:`state-change`});return}let{pairs:e}=this.getPlayableInfo();if(e.length===0){this.emit({type:`toast`,message:`No moves left — tap Shuffle!`});return}let[t,n]=e[0];this.selectedId=null,this.hintIds=[t.id,n.id],z.play(`select`),Y.triggerHaptic(`select`),this.emit({type:`state-change`})}doSmartShuffle(){let e=this.getActiveBoardTiles();if(e.length<this.mode.matchGroupSize)return;this.pushUndo();let t=new Map;for(let n of e){let e=n.def.matchGroup,r=t.get(e)??[];r.push(n.def),t.set(e,r)}let n=[],r=[];for(let e of t.values()){for(;e.length>=this.mode.matchGroupSize;){let t=[];for(let n=0;n<this.mode.matchGroupSize;n++)t.push(e.pop());n.push(t)}for(;e.length>0;)r.push(e.pop())}let i=e.map(e=>({x:e.x,y:e.y,z:e.z})),a=null;if(r.length===0)for(let e=0;e<25&&!a;e++)a=this.mode.assignSolvable(i,n,b(y(`${Date.now()}-${e}`)));if(a){let t=new Map;for(let e of a)t.set(`${e.x},${e.y},${e.z}`,e.def);for(let n of e){let e=t.get(`${n.x},${n.y},${n.z}`);e&&(n.def=e)}this.emit({type:`toast`,message:`Smart Solvable Shuffle Applied!`})}else{let t=x(e.map(e=>e.def),b(Date.now()));e.forEach((e,n)=>{e.def=t[n]}),this.emit({type:`toast`,message:`Remaining Tiles Shuffled`})}this.selectedId=null,this.hintIds=[],this.lastMatchPath=null,this.combo=0;let o=this.endState!==`none`;this.endState=`none`,o&&this.startTimer(),z.play(`match`),Y.triggerHaptic(`match`),this.emit({type:`art-change`}),this.checkEndCondition(),this.emit({type:`state-change`})}pushUndo(){this.history.push({tiles:this.tiles.map(e=>({id:e.id,removed:e.removed,def:e.def})),trayIds:[...this.trayIds],score:this.score})}checkEndCondition(){if(this.getRemainingCount()===0)this.stopTimer(),this.totalWins+=1,this.persist(),this.endState=`won`,z.play(`win`),Y.triggerHaptic(`win`);else if(this.mode.trayCapacity&&this.trayIds.length>=this.mode.trayCapacity)this.stopTimer(),this.endState=`tray-full`,z.play(`error`),Y.triggerHaptic(`error`);else{if(!this.mode.trayCapacity){let{pairs:e}=this.getPlayableInfo();if(e.length===0){this.endState=`no-moves`,z.play(`error`),Y.triggerHaptic(`error`);return}}this.endState=`none`}}startTimer(){this.stopTimer(),this.timerHandle=window.setInterval(()=>{this.endState===`none`&&(this.seconds+=1,this.emit({type:`tick`}))},1e3)}stopTimer(){this.timerHandle!==null&&(clearInterval(this.timerHandle),this.timerHandle=null)}},ai=class{viewportEl;cameraEl;boardEl;resetBtnEl;cam={x:0,y:0,scale:1,baseX:0,baseY:0,baseScale:1};pointers=new Map;gestureMoved=!1;startDist=0;startScale=1;lastMid=null;dragStart=null;suppressClickUntil=0;constructor(e,t,n,r){this.viewportEl=e,this.cameraEl=t,this.boardEl=n,this.resetBtnEl=r,this.bindEvents()}shouldSuppressClick(){return Date.now()<this.suppressClickUntil}fitBoardToViewport(){let e=this.viewportEl.clientWidth,t=this.viewportEl.clientHeight,n=this.boardEl.offsetWidth||500,r=this.boardEl.offsetHeight||500,i=Math.min((e-24)/n,(t-24)/r,1.35),a=(e-n*i)/2,o=(t-r*i)/2;this.cam={x:a,y:o,scale:i,baseX:a,baseY:o,baseScale:i},this.applyCamera()}applyCamera(){this.cameraEl.style.transform=`translate3d(${this.cam.x}px, ${this.cam.y}px, 0) scale(${this.cam.scale})`;let e=Math.abs(this.cam.scale-this.cam.baseScale)>.04||Math.abs(this.cam.x-this.cam.baseX)>20||Math.abs(this.cam.y-this.cam.baseY)>20;this.resetBtnEl.classList.toggle(`visible`,e)}bindEvents(){this.viewportEl.addEventListener(`pointerdown`,e=>{if(!e.target?.closest(`button`)){if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1)this.gestureMoved=!1,this.dragStart={x:e.clientX,y:e.clientY,camX:this.cam.x,camY:this.cam.y};else if(this.pointers.size===2){this.gestureMoved=!0;let[e,t]=Array.from(this.pointers.values());this.startDist=Math.hypot(t.x-e.x,t.y-e.y),this.startScale=this.cam.scale,this.lastMid={x:(e.x+t.x)/2,y:(e.y+t.y)/2}}}}),window.addEventListener(`pointermove`,e=>{if(this.pointers.has(e.pointerId)){if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1&&this.dragStart){let t=e.clientX-this.dragStart.x,n=e.clientY-this.dragStart.y;Math.hypot(t,n)>8&&(this.gestureMoved=!0,this.cam.x=this.dragStart.camX+t,this.cam.y=this.dragStart.camY+n,this.applyCamera())}else if(this.pointers.size===2&&this.lastMid){this.gestureMoved=!0;let[e,t]=Array.from(this.pointers.values()),n=Math.hypot(t.x-e.x,t.y-e.y),r={x:(e.x+t.x)/2,y:(e.y+t.y)/2},i=Math.max(this.cam.baseScale*.75,Math.min(2.6,this.startScale*(n/(this.startDist||1)))),a=this.viewportEl.getBoundingClientRect(),o=r.x-a.left,s=r.y-a.top,c=i/this.cam.scale;this.cam.x=o-(o-this.cam.x)*c+(r.x-this.lastMid.x),this.cam.y=s-(s-this.cam.y)*c+(r.y-this.lastMid.y),this.cam.scale=i,this.lastMid=r,this.applyCamera()}}});let e=e=>{this.pointers.has(e.pointerId)&&(this.gestureMoved&&(this.suppressClickUntil=Date.now()+200),this.pointers.delete(e.pointerId),this.pointers.size<2&&(this.lastMid=null),this.pointers.size===0&&(this.dragStart=null,this.gestureMoved=!1))};window.addEventListener(`pointerup`,e),window.addEventListener(`pointercancel`,e),this.viewportEl.addEventListener(`wheel`,e=>{e.preventDefault();let t=e.deltaY<0?1.09:.92,n=Math.max(this.cam.baseScale*.75,Math.min(2.6,this.cam.scale*t)),r=this.viewportEl.getBoundingClientRect(),i=e.clientX-r.left,a=e.clientY-r.top,o=n/this.cam.scale;this.cam.x=i-(i-this.cam.x)*o,this.cam.y=a-(a-this.cam.y)*o,this.cam.scale=n,this.applyCamera()},{passive:!1}),this.resetBtnEl.addEventListener(`click`,()=>this.fitBoardToViewport()),window.addEventListener(`resize`,()=>this.fitBoardToViewport())}},Z=60,Q=78,oi=31,si=40,ci=-5,li=-6,ui=class{engine;viewport;boardEl;trayEl;defsHostEl;tileElements=new Map;pathSvgEl=null;boardW=500;boardH=500;constructor(e,t,n,r,i){this.engine=e,this.viewport=t,this.boardEl=n,this.trayEl=r,this.defsHostEl=i}syncSharedDefs(){let e=this.engine.artPack.id;this.defsHostEl.dataset.packId!==e&&(this.defsHostEl.dataset.packId=e,this.defsHostEl.innerHTML=`<defs>${this.engine.artPack.sharedDefsSvg??``}</defs>`)}buildBoardDom(){this.syncSharedDefs(),this.boardEl.innerHTML=``,this.tileElements.clear(),this.pathSvgEl=null;let e=0,t=0;for(let n of this.engine.tiles){let r=n.x*oi+n.z*ci+24,i=n.y*si+n.z*li+24;r+Z+24>e&&(e=r+Z+24),i+Q+24>t&&(t=i+Q+24);let a=document.createElement(`div`);a.className=`tile`,a.dataset.id=String(n.id),a.style.left=`${r}px`,a.style.top=`${i}px`,a.style.zIndex=String(n.z*500+n.y*20+n.x),a.innerHTML=`
        <div class="tile-depth"></div>
        <div class="tile-bevel"></div>
        <div class="tile-face">${this.engine.artPack.renderTileSvg(n.def)}</div>
      `,a.addEventListener(`click`,e=>{this.viewport.shouldSuppressClick()||(e.stopPropagation(),this.engine.onTileTap(n.id))}),this.tileElements.set(n.id,a),this.boardEl.appendChild(a)}this.boardW=e,this.boardH=t,this.boardEl.style.width=`${e}px`,this.boardEl.style.height=`${t}px`,this.refreshTileStates(),this.viewport.fitBoardToViewport()}redrawTileFaces(){this.syncSharedDefs();for(let e of this.engine.tiles){let t=this.tileElements.get(e.id);if(!t)continue;let n=t.querySelector(`.tile-face`);n&&(n.innerHTML=this.engine.artPack.renderTileSvg(e.def))}this.renderTray()}shakeTile(e){let t=this.tileElements.get(e);t&&(t.classList.remove(`shake`),t.offsetWidth,t.classList.add(`shake`))}refreshTileStates(){let{free:e}=this.engine.getPlayableInfo(),t=new Set(e.map(e=>e.id)),n=new Set(this.engine.trayIds),r=new Set(this.engine.hintIds),i=this.engine.settings.highlight;for(let e of this.engine.tiles){let a=this.tileElements.get(e.id);if(!a)continue;if(e.removed||n.has(e.id)){a.classList.add(`matched`),a.classList.remove(`selected`,`blocked`,`dim-blocked`,`hinted`);continue}a.classList.remove(`matched`);let o=t.has(e.id);a.classList.toggle(`blocked`,!o),a.classList.toggle(`dim-blocked`,!o&&i),a.classList.toggle(`selected`,e.id===this.engine.selectedId),a.classList.toggle(`hinted`,r.has(e.id))}this.renderMatchPath(),this.renderTray()}renderMatchPath(){this.pathSvgEl&&=(this.pathSvgEl.remove(),null);let e=this.engine.lastMatchPath;if(!e||e.length<2)return;let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t.setAttribute(`class`,`path-overlay`),t.setAttribute(`viewBox`,`0 0 ${this.boardW} ${this.boardH}`);let n=e.map((e,t)=>{let n=(e.x-1)*oi+Z/2+24,r=(e.y-1)*si+Q/2+24;return`${t===0?`M`:`L`}${n.toFixed(1)} ${r.toFixed(1)}`}).join(` `),r=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);r.setAttribute(`d`,n),t.appendChild(r),this.pathSvgEl=t,this.boardEl.appendChild(t),window.setTimeout(()=>{this.pathSvgEl===t&&(t.remove(),this.pathSvgEl=null)},360)}renderTray(){let e=this.engine.mode.trayCapacity;if(!e){this.trayEl.hidden=!0,this.trayEl.innerHTML=``;return}this.trayEl.hidden=!1;let t=this.engine.getTrayTiles(),n=[];for(let r=0;r<e;r++){let e=t[r];e?n.push(`<div class="tray-slot filled">${this.engine.artPack.renderTileSvg(e.def)}</div>`):n.push(`<div class="tray-slot empty"></div>`)}this.trayEl.innerHTML=`<div class="tray-track">${n.join(``)}</div>`}},di=class{engine;backdropEl;optMode;optTileArt;optStyle;optSize;optTheme;optHighlight;optSound;optHaptics;inputSeed;constructor(e,t){this.engine=e,this.backdropEl=t,this.backdropEl.innerHTML=`
      <div class="modal-card">
        <div class="modal-header">
          <h2 class="modal-title">Game Settings</h2>
          <button class="icon-btn" id="close-settings" aria-label="Close">&times;</button>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Game Mode</div>
            <div class="setting-desc">Solitaire, Triple-Match, or Shisen-Sho</div>
          </div>
          <select id="opt-mode"></select>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Chip Artwork</div>
            <div class="setting-desc">Teacup Pom or Classic tiles</div>
          </div>
          <select id="opt-tileart"></select>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Board Architecture</div>
            <div class="setting-desc">Infinite procedural variations</div>
          </div>
          <select id="opt-style"></select>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Board Size</div>
            <div class="setting-desc">Standard 144 or Quick 72 tiles</div>
          </div>
          <select id="opt-size"></select>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Table Theme</div>
            <div class="setting-desc">Visual felt color</div>
          </div>
          <select id="opt-theme"></select>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Highlight Free Tiles</div>
            <div class="setting-desc">Gently shade locked tiles</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="opt-highlight" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Tile Sound Effects</div>
            <div class="setting-desc">Wooden mahjong tile clacks</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="opt-sound" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div>
            <div class="setting-label">Haptic Feedback</div>
            <div class="setting-desc">Subtle taps on iOS &amp; Android</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="opt-haptics" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row" style="flex-direction:column; align-items:stretch;">
          <div class="setting-label">Play Specific Board Seed</div>
          <div class="seed-row">
            <input type="text" id="input-seed" placeholder="Enter any number or word..." />
            <button id="btn-load-seed">Play</button>
          </div>
        </div>

        <div class="pledge-box">
          <strong>100% Free &amp; Privacy Pledge:</strong> Infinite Mahjong has zero ads, zero tracking, zero pop-ups, zero in-app purchases, and never connects to the internet. Every board is generated locally on your device.
        </div>

        <button class="btn-block btn-gold" id="btn-apply-new">Start New Board</button>
      </div>
    `,this.optMode=this.backdropEl.querySelector(`#opt-mode`),this.optTileArt=this.backdropEl.querySelector(`#opt-tileart`),this.optStyle=this.backdropEl.querySelector(`#opt-style`),this.optSize=this.backdropEl.querySelector(`#opt-size`),this.optTheme=this.backdropEl.querySelector(`#opt-theme`),this.optHighlight=this.backdropEl.querySelector(`#opt-highlight`),this.optSound=this.backdropEl.querySelector(`#opt-sound`),this.optHaptics=this.backdropEl.querySelector(`#opt-haptics`),this.inputSeed=this.backdropEl.querySelector(`#input-seed`),this.populateStaticOptions(),this.bindEvents(),this.syncUi()}open(){this.syncUi(),this.inputSeed.value=this.engine.seed,this.backdropEl.classList.add(`open`)}close(){this.backdropEl.classList.remove(`open`)}populateStaticOptions(){this.optMode.innerHTML=Array.from(F.values()).map(e=>`<option value="${e.id}">${e.name}</option>`).join(``),this.optTileArt.innerHTML=Array.from(I.values()).map(e=>`<option value="${e.id}">${e.name}</option>`).join(``),this.optTheme.innerHTML=Array.from(L.values()).map(e=>`<option value="${e.id}">${e.name}</option>`).join(``)}populateDynamicBoardAndSizeOptions(){let e=R(this.engine.mode);this.optStyle.innerHTML=e.map(e=>`<option value="${e.id}">${e.name}</option>`).join(``),this.optStyle.value=this.engine.board.id;let t=this.engine.board.supportedSizes.filter(e=>this.engine.mode.supportedSizes.includes(e));this.optSize.innerHTML=t.map(e=>`<option value="${e}">${e===144?`Standard (144)`:`Quick (${e})`}</option>`).join(``),this.optSize.value=String(this.engine.settings.size)}syncUi(){this.optMode.value=this.engine.mode.id,this.optTileArt.value=this.engine.artPack.id,this.optTheme.value=this.engine.theme.id,this.populateDynamicBoardAndSizeOptions(),this.optHighlight.checked=this.engine.settings.highlight,this.optSound.checked=this.engine.settings.sound,this.optHaptics.checked=this.engine.settings.haptics}bindEvents(){this.backdropEl.querySelector(`#close-settings`)?.addEventListener(`click`,()=>this.close()),this.backdropEl.addEventListener(`click`,e=>{e.target===this.backdropEl&&this.close()}),this.optMode.addEventListener(`change`,()=>{this.engine.setMode(this.optMode.value),this.populateDynamicBoardAndSizeOptions()}),this.optTileArt.addEventListener(`change`,()=>{this.engine.setArtPack(this.optTileArt.value)}),this.optStyle.addEventListener(`change`,()=>{this.engine.setBoardStyle(this.optStyle.value),this.populateDynamicBoardAndSizeOptions()}),this.optSize.addEventListener(`change`,()=>{this.engine.setBoardSize(Number(this.optSize.value))}),this.optTheme.addEventListener(`change`,()=>{this.engine.setTheme(this.optTheme.value)}),this.optHighlight.addEventListener(`change`,()=>{this.engine.setToggle(`highlight`,this.optHighlight.checked)}),this.optSound.addEventListener(`change`,()=>{this.engine.setToggle(`sound`,this.optSound.checked)}),this.optHaptics.addEventListener(`change`,()=>{this.engine.setToggle(`haptics`,this.optHaptics.checked)}),this.backdropEl.querySelector(`#btn-load-seed`)?.addEventListener(`click`,()=>{let e=this.inputSeed.value.trim();this.close(),this.engine.startNewGame(e||void 0)}),this.backdropEl.querySelector(`#btn-apply-new`)?.addEventListener(`click`,()=>{this.close(),this.engine.startNewGame()})}};function $(e){let t=Math.floor(e/60),n=e%60;return`${t}:${n<10?`0`:``}${n}`}var ea=class{engine;settingsModal;elMeta;elStatTiles;elStatMoves;elStatMovesLabel;elStatScore;elStatTime;btnUndo;elToast;elModalEnd;elEndTitle;elEndSub;elEndScore;elEndTime;elEndWins;btnEndPrimary;btnEndSecondary;toastTimer=null;constructor(e,t,n){this.engine=e,this.settingsModal=t,this.elMeta=n.querySelector(`#board-meta`),this.elStatTiles=n.querySelector(`#stat-tiles`),this.elStatMoves=n.querySelector(`#stat-moves`),this.elStatMovesLabel=n.querySelector(`#stat-moves-label`),this.elStatScore=n.querySelector(`#stat-score`),this.elStatTime=n.querySelector(`#stat-time`),this.btnUndo=n.querySelector(`#btn-undo`),this.elToast=n.querySelector(`#toast`),this.elModalEnd=n.querySelector(`#modal-end`),this.elEndTitle=n.querySelector(`#end-title`),this.elEndSub=n.querySelector(`#end-sub`),this.elEndScore=n.querySelector(`#end-score`),this.elEndTime=n.querySelector(`#end-time`),this.elEndWins=n.querySelector(`#end-wins`),this.btnEndPrimary=n.querySelector(`#btn-end-primary`),this.btnEndSecondary=n.querySelector(`#btn-end-secondary`),n.querySelector(`#btn-settings`)?.addEventListener(`click`,()=>this.settingsModal.open()),this.btnUndo.addEventListener(`click`,()=>this.engine.doUndo()),n.querySelector(`#btn-hint`)?.addEventListener(`click`,()=>this.engine.doHint()),n.querySelector(`#btn-shuffle`)?.addEventListener(`click`,()=>this.engine.doSmartShuffle()),n.querySelector(`#btn-daily`)?.addEventListener(`click`,()=>this.engine.startDaily()),n.querySelector(`#btn-new`)?.addEventListener(`click`,()=>this.engine.startNewGame()),this.btnEndPrimary.addEventListener(`click`,()=>{this.closeEndModal(),this.engine.endState===`no-moves`?this.engine.doSmartShuffle():this.engine.endState===`tray-full`?this.engine.doUndo():this.engine.startNewGame()}),this.btnEndSecondary.addEventListener(`click`,()=>{this.closeEndModal(),this.engine.startNewGame()})}showToast(e){this.elToast.textContent=e,this.elToast.classList.add(`show`),this.toastTimer!==null&&clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.elToast.classList.remove(`show`)},1900)}closeEndModal(){this.elModalEnd.classList.remove(`open`)}updateTime(){this.elStatTime.textContent=$(this.engine.seconds)}updateAll(){let e=this.engine.mode.id===`classic`?``:`${this.engine.mode.name} • `;this.elMeta.textContent=`${e}${this.engine.styleName} • Seed #${this.engine.seed}`;let{free:t,pairs:n}=this.engine.getPlayableInfo();this.elStatTiles.textContent=String(this.engine.getRemainingCount()),this.elStatMovesLabel.textContent=this.engine.mode.trayCapacity?`Open`:`Moves`,this.elStatMoves.textContent=String(this.engine.mode.trayCapacity?t.length:n.length),this.elStatScore.textContent=String(this.engine.score),this.elStatTime.textContent=$(this.engine.seconds),this.btnUndo.disabled=!this.engine.canUndo(),this.syncEndModal()}syncEndModal(){this.engine.endState===`none`?this.elModalEnd.classList.remove(`open`):(this.elEndScore.textContent=String(this.engine.score),this.elEndTime.textContent=$(this.engine.seconds),this.elEndWins.textContent=String(this.engine.totalWins),this.engine.endState===`won`?(this.elEndTitle.textContent=`Board Cleared!`,this.elEndSub.textContent=`Seed #${this.engine.seed} solved cleanly.`,this.btnEndPrimary.textContent=`Play Next Infinite Board`,this.btnEndSecondary.style.display=`none`):this.engine.endState===`tray-full`?(this.elEndTitle.textContent=`Holding Tray Full`,this.elEndSub.textContent=`Undo a move to clear space in your tray, or start a fresh board.`,this.btnEndPrimary.textContent=`Undo Last Move`,this.btnEndSecondary.style.display=`block`,this.btnEndSecondary.textContent=`Start Fresh Board`):(this.elEndTitle.textContent=`No Moves Remaining`,this.elEndSub.textContent=`Smart Shuffle rearranges the remaining tiles into a solvable layout.`,this.btnEndPrimary.textContent=`Smart Shuffle Remaining`,this.btnEndSecondary.style.display=`block`,this.btnEndSecondary.textContent=`Start Fresh Board`),this.elModalEnd.classList.add(`open`))}};function ta(e){let t=e.theme,n=t.tokens,r=document.documentElement.style;document.body.dataset.theme=t.id,document.body.dataset.themeLight=t.isLight?`true`:`false`,r.setProperty(`--bg-top`,n.bgTop),r.setProperty(`--bg-mid`,n.bgMid),r.setProperty(`--bg-bot`,n.bgBot),r.setProperty(`--surface`,n.surface),r.setProperty(`--surface-solid`,n.surfaceSolid),r.setProperty(`--border`,n.border),r.setProperty(`--text`,n.text),r.setProperty(`--text-muted`,n.textMuted),r.setProperty(`--accent`,n.accent),r.setProperty(`--accent-dark`,n.accentDark),r.setProperty(`--tile-back`,n.tileBack),r.setProperty(`--tile-back-dark`,n.tileBackDark),r.setProperty(`--tile-side`,n.tileSide),r.setProperty(`--tile-face`,n.tileFace),r.setProperty(`--tile-face-hi`,n.tileFaceHi);let i=document.querySelector(`meta[name="theme-color"]`);i&&(i.content=t.metaThemeColor)}(function(){let e=document.getElementById(`app`);if(!e)return;e.innerHTML=`
    <svg id="svg-defs-host" width="0" height="0" style="position:absolute; pointer-events:none;" aria-hidden="true"></svg>

    <header>
      <div class="brand-group">
        <div class="brand-title">
          Infinite Mahjong
          <span class="brand-badge">Zero Ads</span>
        </div>
        <div class="seed-sub" id="board-meta">Fortress &bull; Seed #000000</div>
      </div>

      <div class="hud-stats">
        <div class="stat-pill">
          <span class="stat-label">Tiles</span>
          <span class="stat-val" id="stat-tiles">144</span>
        </div>
        <div class="stat-pill">
          <span class="stat-label" id="stat-moves-label">Moves</span>
          <span class="stat-val" id="stat-moves">0</span>
        </div>
        <div class="stat-pill">
          <span class="stat-label">Score</span>
          <span class="stat-val" id="stat-score">0</span>
        </div>
        <div class="stat-pill">
          <span class="stat-label">Time</span>
          <span class="stat-val" id="stat-time">0:00</span>
        </div>
        <button class="icon-btn" id="btn-settings" aria-label="Settings">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        </button>
      </div>
    </header>

    <main id="viewport">
      <div id="toast"></div>
      <div id="board-camera">
        <div id="board"></div>
      </div>
      <button id="reset-zoom-btn">Reset View</button>
    </main>

    <section id="holding-tray" hidden></section>

    <footer>
      <button class="action-btn" id="btn-undo" disabled>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 14L4 9l5-5"></path>
          <path d="M20 20v-7a4 4 0 0 0-4-4H4"></path>
        </svg>
        <span>Undo</span>
      </button>
      <button class="action-btn" id="btn-hint">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18h6"></path>
          <path d="M10 22h4"></path>
          <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"></path>
        </svg>
        <span>Hint</span>
      </button>
      <button class="action-btn" id="btn-shuffle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="16 3 21 3 21 8"></polyline>
          <line x1="4" y1="20" x2="21" y2="3"></line>
          <polyline points="21 16 21 21 16 21"></polyline>
          <line x1="15" y1="15" x2="21" y2="21"></line>
          <line x1="4" y1="4" x2="9" y2="9"></line>
        </svg>
        <span>Shuffle</span>
      </button>
      <button class="action-btn" id="btn-daily">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <span>Daily</span>
      </button>
      <button class="action-btn primary" id="btn-new">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"></path>
          <polyline points="21 3 21 8 16 8"></polyline>
        </svg>
        <span>New Board</span>
      </button>
    </footer>

    <div class="modal-backdrop" id="modal-settings"></div>

    <div class="modal-backdrop" id="modal-end">
      <div class="modal-card" style="text-align:center;">
        <h2 class="modal-title" id="end-title">Board Cleared!</h2>
        <p style="font-size:13px; color:var(--text-muted); margin:6px 0 0;" id="end-sub">Every tile matched cleanly.</p>

        <div class="win-grid">
          <div class="win-stat">
            <div class="big" id="end-score">0</div>
            <div class="lbl">Score</div>
          </div>
          <div class="win-stat">
            <div class="big" id="end-time">0:00</div>
            <div class="lbl">Time</div>
          </div>
          <div class="win-stat">
            <div class="big" id="end-wins">1</div>
            <div class="lbl">Total Wins</div>
          </div>
        </div>

        <button class="btn-block btn-gold" id="btn-end-primary">Play Next Infinite Board</button>
        <button class="btn-block btn-subtle" id="btn-end-secondary" style="display:none;">Smart Shuffle Remaining</button>
      </div>
    </div>
  `;let t=e.querySelector(`#svg-defs-host`),n=e.querySelector(`#viewport`),r=e.querySelector(`#board-camera`),i=e.querySelector(`#board`),a=e.querySelector(`#reset-zoom-btn`),o=e.querySelector(`#holding-tray`),s=e.querySelector(`#modal-settings`),c=new ii,l=new ui(c,new ai(n,r,i,a),i,o,t),u=new ea(c,new di(c,s),e);c.subscribe(e=>{e.type===`new-board`?(l.buildBoardDom(),u.updateAll()):e.type===`state-change`?(l.refreshTileStates(),u.updateAll()):e.type===`art-change`?l.redrawTileFaces():e.type===`theme-change`?ta(c):e.type===`tick`?u.updateTime():e.type===`toast`&&e.message?u.showToast(e.message):e.type===`shake`&&typeof e.tileId==`number`&&l.shakeTile(e.tileId)}),ta(c),Y.init(),c.startNewGame()})();export{K as n,W as r,G as t};