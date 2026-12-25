/* 岳來岳愛你尋寶隊：全系列共用（進度、玉牌收藏、集與集之間的連結） */
(function(){
const K='yly-v1';
const POEM='海闊乘槎去沙長策馬還此心何所寄明月故鄉山';
const NUM=['一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十'];
const EPS={
  1:{name:'沉睡墓室',ch:'心',key:'tomb-v2'},
  2:{name:'沉船羅盤',ch:'海',key:'wreck-v1'},
  3:{name:'沙漠神廟',ch:'沙',key:'temple-v1'},
  4:{name:'雪山古寺',ch:'月',key:'snow-v1'},
  5:{name:'煙雨園林',ch:'槎',key:'rain-v1'},
  6:{name:'龍江寶船',ch:'闊',key:'ship-v1'},
  7:{name:'馬幫古道',ch:'馬',key:'caravan-v1'},
  8:{name:'票號密押',ch:'寄',key:'piaohao-v1'},
  9:{name:'圓樓祖訓',ch:'鄉',key:'tulou-v1'},
  10:{name:'御窯青花',ch:'明',key:'kiln-v1'},
  11:{name:'千年長安',ch:'長',key:'changan-v1'},
  12:{name:'雲海奇松',ch:'山',key:'pine-v1'},
  13:{name:'日光聖城',ch:'故',key:'lhasa-v1'},
  14:{name:'錦官城外',ch:'策',key:'jinguan-v1'},
  15:{name:'少室禪蹤',ch:'何',key:'shaolin-v1'},
  16:{name:'大漠孤煙',ch:'還',key:'gobi-v1'},
  17:{name:'萬仞宮牆',ch:'乘',key:'qufu-v1'},
  18:{name:'刺桐風信',ch:'去',key:'citong-v1'},
  19:{name:'武當問道',ch:'所',key:'wudang-v1'},
  20:{name:'紫禁明月',ch:'此',key:'zijin-v1'}
};
const LAST=20; // 已開放的最後一集
function get(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}}
function put(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
function tablet(ch,size){
  size=size||64;const h=Math.round(size*1.4);
  return `<svg class="yly-jade" viewBox="0 0 50 70" width="${size}" height="${h}" aria-hidden="true"><defs><linearGradient id="yj${ch.charCodeAt(0)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf8ee"/><stop offset=".55" stop-color="#e4e6d3"/><stop offset="1" stop-color="#bfc8b0"/></linearGradient></defs><rect x="3" y="3" width="44" height="64" rx="7" fill="url(#yj${ch.charCodeAt(0)})" stroke="#9aa58c" stroke-width="1.5"/><circle cx="25" cy="11" r="3" fill="none" stroke="#9aa58c" stroke-width="1.5"/><rect x="9" y="19" width="32" height="40" rx="3" fill="none" stroke="#c9cfb8" stroke-width="1"/><text x="25" y="49" text-anchor="middle" font-family="Noto Serif TC,serif" font-weight="900" font-size="26" fill="#5b6b50">${ch}</text></svg>`;
}
const YLY={POEM,EPS,LAST,NUM,tablet,
  got(){return get().got||{}},
  count(){return Object.keys(YLY.got()).length},
  visit(ep){const o=get();o.cur=ep;put(o)},
  collect(ep){const o=get();o.got=o.got||{};if(!o.got[ep])o.got[ep]=Date.now();put(o)},
  // 破關畫面：玉牌 + 下一集
  endBlock(ep){
    YLY.collect(ep);
    const e=EPS[ep],n=POEM.indexOf(e.ch)+1,nx=EPS[ep+1];
    const next=nx?`<a class="yly-btn pri" href="../ep${ep+1}/index.html">▶ 前往第${NUM[ep]}集・${nx.name}</a>`:`<a class="yly-btn pri" href="../finale/index.html">▶ ${YLY.count()>=20?'把二十塊玉牌放在一起':'完結篇：還差 '+(20-YLY.count())+' 塊玉牌'}</a>`;
    return `<div class="yly-tab">${tablet(e.ch,54)}<div><b>得到玉牌「${e.ch}」</b><span>陸行舟的詩，第 ${n} 個字。已收集 ${YLY.count()} / 20 塊。</span></div></div>
    <div class="yly-row">${next}<a class="yly-btn" href="../index.html#book">玉牌收藏冊</a></div>`;
  }
};
window.YLY=YLY;
const st=document.createElement('style');
st.textContent=`.yly-tab{display:flex;gap:14px;align-items:center;margin:14px 0 6px;padding:12px 14px;border-radius:12px;background:rgba(220,228,200,.08);border:1px solid rgba(220,228,200,.25)}
.yly-tab b{display:block;font-family:"Noto Serif TC",serif;font-size:19px;color:#eef0dc}
.yly-tab span{font-size:14px;opacity:.85}
.yly-row{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0 4px}
.yly-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:10px;border:1px solid rgba(255,255,255,.25);text-decoration:none;color:inherit;font-weight:500}
.yly-btn.pri{background:#e3a83c;border-color:#e3a83c;color:#1a1206;font-weight:700}
.yly-bar{flex-basis:100%;margin-bottom:6px}
.yly-home{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 16px;border-radius:999px;border:1.5px solid #e3a83c;color:#f3c45e;background:rgba(227,168,60,.12);font-size:15px;font-weight:700;text-decoration:none}
.yly-home:hover,.yly-home:focus-visible{background:#e3a83c;color:#1a1206}`;
document.head.appendChild(st);
const ep=+document.documentElement.dataset.ep;
if(ep){YLY.visit(ep);addEventListener('DOMContentLoaded',()=>{const h=document.querySelector('header');if(h&&!h.querySelector('.yly-home')){const d=document.createElement('div');d.className='yly-bar';d.innerHTML='<a class="yly-home" href="../index.html">← 回尋寶隊首頁</a>';h.prepend(d)}})}
})();
