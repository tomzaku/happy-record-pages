const b="sticky-note-title",p={width:220,height:72},u=`
body { margin: 0; background: #fff3a8; font-family: system-ui, sans-serif; }
.sticky-frame { position: fixed; inset: 0; width: 100%; height: 100%; border: 0; }
.sticky-min { position: fixed; top: 6px; right: 8px; width: 24px; height: 24px; padding: 0;
  border: 0; border-radius: 6px; background: transparent; color: #2b2616; font-size: 18px;
  line-height: 1; cursor: pointer; }
.sticky-min:hover { background: rgba(43, 38, 22, 0.12); }
.sticky-bubble { position: fixed; inset: 0; width: 100%; padding: 0 12px; overflow: hidden;
  border: 0; background: #ffe866; color: #2b2616; font: 600 13px system-ui, sans-serif;
  text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }
.sticky-bubble:hover { background: #ffdf33; }
[hidden] { display: none !important; }
`,l=(t,d,c)=>{const n=t.document,h=n.createElement("style");h.textContent=u;const e=n.createElement("button");e.className="sticky-min",e.textContent="–",e.title=c,e.setAttribute("aria-label",c);const i=n.createElement("button");i.className="sticky-bubble",i.textContent="📝",i.hidden=!0,d.className="sticky-frame";let r={width:t.outerWidth,height:t.outerHeight};const a=o=>{d.hidden=o,e.hidden=o,i.hidden=!o};e.addEventListener("click",()=>{r={width:t.outerWidth,height:t.outerHeight},a(!0),t.resizeTo(p.width,p.height)}),i.addEventListener("click",()=>{a(!1),t.resizeTo(r.width,r.height)}),t.addEventListener("message",o=>{const s=o.data;o.source===d.contentWindow&&(s==null?void 0:s.type)===b&&typeof s.title=="string"&&(i.textContent=`📝 ${s.title}`)}),n.head.append(h),n.body.append(d,e,i)};export{b as S,l as m};
