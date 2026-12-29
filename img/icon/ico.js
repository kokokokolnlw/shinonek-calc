// スタイル・勢力・武器属性のアイコン（ゲーム内アイコン）
window.ICO=(()=>{
  const M={陰:'in',陽:'you',閃:'sen',絢:'ken',繚:'ryou',善:'zen',悪:'aku',無:'mu',斬:'zan',突:'totsu',打:'da',裂:'retsu',特:'toku',術:'jutsu'};
  const s=document.currentScript,base=s?s.src.replace(/ico\.js[^/]*$/,''):'../img/icon/';
  const st=document.createElement('style');
  st.textContent='.ico{width:1.45em;height:1.45em;vertical-align:middle;display:inline-block;flex:none;object-fit:contain}.ico.sq{border-radius:3px}.ico+.ico,.ico+.icot,.icot+.ico{margin-left:2px}.icot{display:inline-flex;align-items:center;justify-content:center;min-width:1.45em;height:1.45em;padding:0 .3em;border-radius:4px;background:#7b3fc4;color:#fff;font-weight:900;font-size:.8em;vertical-align:middle}';
  document.head.appendChild(st);
  const e=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const W=['斬','突','打','裂','特','術'];
  const one=(k,c='')=>{k=String(k||'').trim();if(!k)return'';return M[k]?`<img class="ico${W.includes(k)?' sq':''}${c?' '+c:''}" src="${base}${M[k]}.webp" alt="${e(k)}" title="${e(k)}" width="20" height="20" loading="lazy">`:`<span class="icot" title="${e(k)}">${e(k)}</span>`};
  const many=(t,c)=>String(t||'').split(/[・／\/、,\s]+/).filter(Boolean).map(k=>one(k,c)).join('');
  return{one,many,has:k=>!!M[String(k||'').trim()],base};
})();
