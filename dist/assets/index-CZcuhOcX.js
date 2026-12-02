(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))t(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&t(i)}).observe(document,{childList:!0,subtree:!0});function s(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function t(a){if(a.ep)return;a.ep=!0;const o=s(a);fetch(a.href,o)}})();const p={passcode:"0311",images:{framePhoto:"./assets/photos/page2-frame.jpg",framePhotoAlt:"A cherished memory of us",revealTopPhoto:"./assets/photos/page3-top.jpg",revealBottomPhoto:"./assets/photos/page3-bottom.svg",revealBottomPhotoAlt:"Our hidden memory together"},lockPage:{heading:"key to my heart",errorMessage:"you entered the wrong code"},framePage:{buttonText:"Apology to Bhutki"},revealPage:{revealThreshold:.35,brushHint:"move your cursor gently over the photo",apologyText:"Forgive me please 🥺",forgiveButtonText:"I forgive",notForgiveButtonText:"I do not forgive"},pleaseModal:{message:"please 🥺",forgiveButtonText:"I forgive",notForgiveButtonText:"I do not forgive"},outroPage:{heading:"Thank you for forgiving me, Bhutki",message:"I am truly sorry for hurting you and making you feel anything less than deeply loved. You mean the entire world to me — your smile, your warmth, your little laughs, and every quiet moment we share. I promise to listen closer, hold your heart gentler, and never take a single moment with you for granted. Thank you for being patient with me, and for letting me make things right. ♥",signature:"Always & forever yours"},decorations:{colors:{heartRed:"#E11D48",softPink:"#FF9EBB",lavender:"#C4B5FD",pastelYellow:"#FDE68A",cream:"#FFFDF7"}}},Ce=[{kind:"heart",top:"8%",left:"6%",size:22,dur:"6.5s",delay:"-0.8s",y:"-12px",rotA:"-8deg",rotB:"6deg"},{kind:"flower",top:"14%",right:"7%",size:28,dur:"7.4s",delay:"-2.1s",y:"-14px",rotA:"4deg",rotB:"-8deg"},{kind:"sparkle",top:"24%",left:"12%",size:18,dur:"4.2s",delay:"-1.2s"},{kind:"star",top:"12%",left:"25%",size:16,dur:"6.8s",delay:"-3.0s",y:"-10px",rotA:"-6deg",rotB:"8deg"},{kind:"heart",top:"28%",right:"11%",size:18,dur:"7.1s",delay:"-1.5s",y:"-11px",rotA:"6deg",rotB:"-6deg"},{kind:"sparkle",top:"42%",left:"5%",size:16,dur:"4.8s",delay:"-0.4s"},{kind:"flower",top:"54%",right:"5%",size:24,dur:"7.8s",delay:"-2.8s",y:"-13px",rotA:"-5deg",rotB:"7deg"},{kind:"heart",top:"74%",left:"8%",size:24,dur:"6.9s",delay:"-1.9s",y:"-12px",rotA:"-7deg",rotB:"5deg"},{kind:"star",top:"82%",right:"12%",size:18,dur:"6.3s",delay:"-0.6s",y:"-10px",rotA:"5deg",rotB:"-7deg"},{kind:"flower",top:"84%",left:"19%",size:24,dur:"7.6s",delay:"-3.4s",y:"-11px",rotA:"-6deg",rotB:"6deg"},{kind:"sparkle",top:"68%",right:"16%",size:17,dur:"4.5s",delay:"-2.2s"},{kind:"heart",top:"10%",right:"22%",size:16,dur:"7.2s",delay:"-2.5s",y:"-10px",rotA:"-5deg",rotB:"9deg"}];function Ee(r,e,s){switch(r){case"heart":return`
        <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
          <path fill="${s%2===0?e.heartRed:e.softPink}" d="M12 20.5s-7.2-4.4-9.2-8.7C1.4 8.7 3.2 5.2 6.6 4.7c2-.3 4 .7 5.4 2.4 1.4-1.7 3.4-2.7 5.4-2.4 3.4.5 5.2 4 3.8 7.1-2 4.3-9.2 8.7-9.2 8.7z"/>
        </svg>`;case"flower":{const t=s%2===0?e.lavender:e.softPink;return`
        <svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true">
          <circle cx="16" cy="7" r="5" fill="${t}"/>
          <circle cx="24.5" cy="13.2" r="5" fill="${t}"/>
          <circle cx="21.2" cy="23" r="5" fill="${t}"/>
          <circle cx="10.8" cy="23" r="5" fill="${t}"/>
          <circle cx="7.5" cy="13.2" r="5" fill="${t}"/>
          <circle cx="16" cy="16" r="4.5" fill="${e.pastelYellow}"/>
        </svg>`}case"star":return`
        <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
          <path fill="${e.pastelYellow}" stroke="#f5d061" stroke-width="1" d="M12 2.5l2.6 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.2l-5.3 3 1.1-6.1-4.5-4.2 6.1-.8z"/>
        </svg>`;case"sparkle":default:return`
        <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
          <path fill="${e.cream}" stroke="${e.lavender}" stroke-width="1.2" d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1z"/>
        </svg>`}}function Le(){const r=document.createElement("div");r.className="decor-layer",r.setAttribute("aria-hidden","true");const e=p.decorations.colors;Ce.forEach((t,a)=>{const o=document.createElement("div");o.className=t.kind==="sparkle"?"decor-item decor-item--sparkle":"decor-item",o.style.width=`${t.size}px`,o.style.height=`${t.size}px`,t.top&&(o.style.top=t.top),t.left&&(o.style.left=t.left),t.right&&(o.style.right=t.right),o.style.setProperty("--float-dur",t.dur),o.style.setProperty("--float-delay",t.delay),t.y&&o.style.setProperty("--float-y",t.y),t.rotA&&o.style.setProperty("--rot-a",t.rotA),t.rotB&&o.style.setProperty("--rot-b",t.rotB),o.innerHTML=Ee(t.kind,e,a),r.appendChild(o)});const s=()=>{document.body.classList.toggle("is-hidden",document.hidden)};return document.addEventListener("visibilitychange",s),{element:r,destroy:()=>{document.removeEventListener("visibilitychange",s),r.remove()}}}const we=[{label:"1",value:"1",type:"digit"},{label:"2",value:"2",type:"digit"},{label:"3",value:"3",type:"digit"},{label:"4",value:"4",type:"digit"},{label:"5",value:"5",type:"digit"},{label:"6",value:"6",type:"digit"},{label:"7",value:"7",type:"digit"},{label:"8",value:"8",type:"digit"},{label:"9",value:"9",type:"digit"},{label:"Clear",value:"clear",type:"clear",aria:"Clear entered digits"},{label:"0",value:"0",type:"digit"},{label:"⌫",value:"backspace",type:"backspace",aria:"Backspace"}],Me=[{bx:"-78px",by:"-68px",br:"-18deg"},{bx:"76px",by:"-72px",br:"16deg"},{bx:"-95px",by:"-18px",br:"-24deg"},{bx:"96px",by:"-20px",br:"22deg"},{bx:"-36px",by:"-96px",br:"-10deg"},{bx:"40px",by:"-94px",br:"12deg"}];function Pe({onUnlock:r}){const e=String(p.passcode),s=e.length;let t="",a=!1,o=!1,i=null,g=null,l=null;const c=document.createElement("section");c.className="page-stage",c.setAttribute("aria-label",p.lockPage.heading);const h=document.createElement("div");h.className="lock-card";const b=document.createElement("h1");b.className="lock-heading",b.textContent=p.lockPage.heading;const u=document.createElement("div");u.className="heart-lock-illustration",u.innerHTML=`
    <svg class="heart-lock-svg" viewBox="0 0 320 270" aria-hidden="true">
      <defs>
        <linearGradient id="heartBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ff5d7d" />
          <stop offset="55%" stop-color="#e11d48" />
          <stop offset="100%" stop-color="#be123c" />
        </linearGradient>
        <linearGradient id="lockBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fffdf8" />
          <stop offset="100%" stop-color="#f7ecff" />
        </linearGradient>
        <linearGradient id="shackleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#fde68a" />
          <stop offset="50%" stop-color="#fef3c7" />
          <stop offset="100%" stop-color="#f5d061" />
        </linearGradient>
      </defs>

      <!-- Large adorable red heart peeking behind & embracing the lock -->
      <path
        d="M160 244 C160 244 42 174 34 100 C28 54 64 24 102 28 C128 31 148 48 160 66 C172 48 192 31 218 28 C256 24 292 54 286 100 C278 174 160 244 160 244 Z"
        fill="url(#heartBodyGrad)"
      />
      <!-- Soft shine on heart upper-left lobe -->
      <ellipse cx="86" cy="64" rx="22" ry="12" transform="rotate(-24 86 64)" fill="rgba(255,255,255,0.28)" />

      <!-- Cute happy eyes & blush peeking beside the padlock shackle -->
      <circle cx="102" cy="82" r="4.8" fill="#432c52" />
      <circle cx="100.6" cy="80.5" r="1.6" fill="#ffffff" />
      <circle cx="218" cy="82" r="4.8" fill="#432c52" />
      <circle cx="216.6" cy="80.5" r="1.6" fill="#ffffff" />
      <ellipse cx="90" cy="91" rx="8" ry="4.5" fill="#fda4af" opacity="0.78" />
      <ellipse cx="230" cy="91" rx="8" ry="4.5" fill="#fda4af" opacity="0.78" />

      <!-- Padlock Shackle (animates open on unlock) -->
      <g class="lock-shackle">
        <path
          d="M134 114 V84 C134 65 145 53 160 53 C175 53 186 65 186 84 V114"
          fill="none"
          stroke="url(#shackleGrad)"
          stroke-width="12"
          stroke-linecap="round"
        />
        <path
          d="M134 114 V84 C134 65 145 53 160 53 C175 53 186 65 186 84 V114"
          fill="none"
          stroke="#e5b84b"
          stroke-width="2"
          stroke-linecap="round"
          opacity="0.45"
        />
      </g>

      <!-- Rounded 4-digit Padlock Body -->
      <rect
        x="108"
        y="108"
        width="104"
        height="96"
        rx="24"
        fill="url(#lockBodyGrad)"
        stroke="#e9d8fd"
        stroke-width="3"
      />
      <!-- Pastel yellow band on lock face -->
      <rect
        x="120"
        y="124"
        width="80"
        height="32"
        rx="11"
        fill="#fff5c0"
        stroke="#f3d977"
        stroke-width="1.8"
      />
      <!-- Tiny combo dial marks inside lock band -->
      <circle cx="136" cy="140" r="3.8" fill="#d8b4fe" />
      <circle cx="152" cy="140" r="3.8" fill="#d8b4fe" />
      <circle cx="168" cy="140" r="3.8" fill="#d8b4fe" />
      <circle cx="184" cy="140" r="3.8" fill="#d8b4fe" />

      <!-- Sweet mini heart keyhole below band -->
      <path
        d="M160 190 C160 190 147 180 147 172 C147 167 151 164 155 164 C157.5 164 159.2 166 160 168 C160.8 166 162.5 164 165 164 C169 164 173 167 173 172 C173 180 160 190 160 190 Z"
        fill="#f43f5e"
      />

      <!-- Cute chubby heart arms hugging around the sides of the padlock -->
      <path
        d="M54 134 C58 158 86 174 120 166 C129 164 133 154 127 147 C121 140 109 143 100 141 C84 138 75 127 72 117 Z"
        fill="#e11d48"
        stroke="#be123c"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <path
        d="M266 134 C262 158 234 174 200 166 C191 164 187 154 193 147 C199 140 211 143 220 141 C236 138 245 127 248 117 Z"
        fill="#e11d48"
        stroke="#be123c"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
    </svg>
    <div class="unlock-burst" aria-hidden="true">
      ${Me.map(n=>`
        <svg class="unlock-burst-heart" width="22" height="22" viewBox="0 0 24 24"
          style="--bx:${n.bx};--by:${n.by};--br:${n.br};">
          <path fill="#e11d48" d="M12 20.5s-7.2-4.4-9.2-8.7C1.4 8.7 3.2 5.2 6.6 4.7c2-.3 4 .7 5.4 2.4 1.4-1.7 3.4-2.7 5.4-2.4 3.4.5 5.2 4 3.8 7.1-2 4.3-9.2 8.7-9.2 8.7z"/>
        </svg>
      `).join("")}
    </div>
  `;const y=document.createElement("div");y.className="digit-indicators",y.setAttribute("role","status"),y.setAttribute("aria-label","Four-digit code entry");const L=[];for(let n=0;n<s;n++){const d=document.createElement("div");d.className="digit-slot",d.innerHTML='<span class="digit-dot"></span>',y.appendChild(d),L.push(d)}const v=document.createElement("p");v.className="lock-error",v.setAttribute("aria-live","assertive"),v.textContent="";const C=document.createElement("div");C.className="keypad",we.forEach(n=>{const d=document.createElement("button");d.type="button",d.className=n.type==="digit"?"keypad-btn":"keypad-btn keypad-btn--action",d.textContent=n.label,n.aria&&d.setAttribute("aria-label",n.aria),d.dataset.action=n.value,C.appendChild(d)});function x(){L.forEach((n,d)=>{const E=t[d];n.classList.toggle("is-filled",!!E),n.classList.toggle("is-active",!o&&d===t.length),n.classList.toggle("is-unlocked",o),E?n.textContent=E:n.innerHTML='<span class="digit-dot"></span>'})}function w(){v.textContent=p.lockPage.errorMessage,v.classList.add("is-visible"),u.classList.remove("is-error"),y.classList.remove("is-error"),y.offsetWidth,u.classList.add("is-error"),y.classList.add("is-error"),clearTimeout(l),l=setTimeout(()=>{u.classList.remove("is-error"),y.classList.remove("is-error")},450),t="",a=!1,x()}function B(){v.classList.remove("is-visible"),v.textContent=""}function N(){o=!0,a=!1,B(),x(),u.classList.add("is-unlocked"),g=setTimeout(()=>{r()},820)}function A(n){a||o||t.length>=s||(B(),t+=n,x(),t.length===s&&(a=!0,i=setTimeout(()=>{t===e?N():w()},170)))}function M(){a||o||t.length===0||(B(),t=t.slice(0,-1),x())}function P(){a||o||(B(),t="",x())}function F(n){const d=n.target.closest("button[data-action]");if(!d)return;const E=d.dataset.action;E==="backspace"?M():E==="clear"?P():A(E)}function $(n){o||(n.key>="0"&&n.key<="9"?(n.preventDefault(),A(n.key)):n.key==="Backspace"?(n.preventDefault(),M()):(n.key==="Escape"||n.key==="Delete")&&(n.preventDefault(),P()))}return C.addEventListener("click",F),window.addEventListener("keydown",$),x(),h.append(b,u,y,v,C),c.appendChild(h),{element:c,destroy:()=>{clearTimeout(i),clearTimeout(g),clearTimeout(l),C.removeEventListener("click",F),window.removeEventListener("keydown",$)}}}function ge(r,e){return`
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="7" r="5.2" fill="${r}"/>
      <circle cx="24.5" cy="13.2" r="5.2" fill="${r}"/>
      <circle cx="21.2" cy="23" r="5.2" fill="${r}"/>
      <circle cx="10.8" cy="23" r="5.2" fill="${r}"/>
      <circle cx="7.5" cy="13.2" r="5.2" fill="${r}"/>
      <circle cx="16" cy="16" r="4.6" fill="${e}"/>
    </svg>
  `}function he(r){return`
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="${r}" d="M12 20.5s-7.2-4.4-9.2-8.7C1.4 8.7 3.2 5.2 6.6 4.7c2-.3 4 .7 5.4 2.4 1.4-1.7 3.4-2.7 5.4-2.4 3.4.5 5.2 4 3.8 7.1-2 4.3-9.2 8.7-9.2 8.7z"/>
    </svg>
  `}function Be({onContinue:r}){const e=document.createElement("section");e.className="page-stage",e.setAttribute("aria-label","Picture frame memory");const s=document.createElement("div");s.className="frame-stage";const t=document.createElement("div");t.className="picture-frame-wrap";const a=document.createElement("div");a.className="frame-corner-badge frame-corner-badge--tl",a.innerHTML=ge("#d8b4fe","#fde68a");const o=document.createElement("div");o.className="frame-corner-badge frame-corner-badge--tr",o.innerHTML=he("#e11d48");const i=document.createElement("div");i.className="frame-corner-badge frame-corner-badge--bl",i.innerHTML=he("#fb7185");const g=document.createElement("div");g.className="frame-corner-badge frame-corner-badge--br",g.innerHTML=ge("#ffb3cc","#fef08a");const l=document.createElement("div");l.className="picture-frame-inner";const c=document.createElement("img");c.className="picture-frame-img",c.src=p.images.framePhoto,c.alt=p.images.framePhotoAlt,c.decoding="async",l.appendChild(c),t.append(a,o,i,g,l);const h=document.createElement("button");h.type="button",h.className="btn btn-primary apology-cta-btn",h.textContent=p.framePage.buttonText;let b=!1;function u(){b||(b=!0,r())}h.addEventListener("click",u);const y=new Image;y.src=p.images.revealTopPhoto;const L=new Image;return L.src=p.images.revealBottomPhoto,s.append(t,h),e.appendChild(s),{element:e,destroy:()=>{h.removeEventListener("click",u)}}}const Y=48,X=36,ye=Y*X,D=18;function Te(r,e,s,t){const a=e.naturalWidth/e.naturalHeight,o=s/t;let i=0,g=0,l=e.naturalWidth,c=e.naturalHeight;a>o?(l=e.naturalHeight*o,i=(e.naturalWidth-l)*.5):(c=e.naturalWidth/o,g=(e.naturalHeight-c)*.5),r.drawImage(e,i,g,l,c,0,0,s,t)}function ee(r,e,s,t,a,o,i,g=1){const l=Math.min(Math.hypot(o,i),32),c=l>.5?Math.atan2(i,o):0,h=1+l*.008,b=1/Math.sqrt(h),u=new Array(D);let y=0;for(let x=0;x<D;x++){const w=x/D*Math.PI*2,B=1+.15*Math.sin(3*w+a)+.09*Math.cos(5*w-a*1.3)+.06*Math.sin(2*w+a*.7),N=t*B;N>y&&(y=N);const A=Math.cos(w)*N,M=Math.sin(w)*N,P=Math.cos(-c),F=Math.sin(-c),$=(A*P-M*F)*h,n=(A*F+M*P)*b,d=Math.cos(c),E=Math.sin(c);u[x]={x:e+($*d-n*E),y:s+($*E+n*d)}}const L=r.createRadialGradient(e,s,y*.2,e,s,y*1.06);L.addColorStop(0,`rgba(0, 0, 0, ${g})`),L.addColorStop(.68,`rgba(0, 0, 0, ${.92*g})`),L.addColorStop(1,"rgba(0, 0, 0, 0)"),r.save(),r.globalCompositeOperation="destination-out",r.fillStyle=L,r.beginPath();const v=u[D-1],C=u[0];r.moveTo((v.x+C.x)*.5,(v.y+C.y)*.5);for(let x=0;x<D;x++){const w=u[x],B=u[(x+1)%D],N=(w.x+B.x)*.5,A=(w.y+B.y)*.5;r.quadraticCurveTo(w.x,w.y,N,A)}r.closePath(),r.fill(),r.restore()}function Ne({onForgive:r,onNotForgive:e}){const s=p.revealPage.revealThreshold,t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=document.createElement("section");a.className="page-stage",a.setAttribute("aria-label","Uncover our memory");const o=document.createElement("div");o.className="reveal-stage";const i=document.createElement("p");i.className="reveal-hint",i.textContent=p.revealPage.brushHint;const g=document.createElement("div");g.className="reveal-frame";const l=document.createElement("div");l.className="reveal-viewport";const c=document.createElement("img");c.className="reveal-bottom-img",c.src=p.images.revealBottomPhoto,c.alt=p.images.revealBottomPhotoAlt,c.decoding="async",c.style.opacity="0";const h=document.createElement("canvas");h.className="reveal-top-canvas";const b=document.createElement("div");b.className="liquid-cursor-indicator",b.setAttribute("aria-hidden","true"),b.innerHTML=`
    <svg viewBox="0 0 64 64">
      <path
        d="M32 6 C46 5 57 17 57 31 C57 46 44 58 30 57 C16 56 6 45 7 31 C8 17 18 7 32 6 Z"
        fill="rgba(255, 245, 192, 0.22)"
        stroke="rgba(255, 253, 247, 0.85)"
        stroke-width="2"
      />
    </svg>
  `,l.append(c,h,b),g.appendChild(l);const u=document.createElement("div");u.className="reveal-apology-area";const y=document.createElement("p");y.className="reveal-apology-line",y.textContent=p.revealPage.apologyText;const L=document.createElement("div");L.className="reveal-actions";const v=document.createElement("button");v.type="button",v.className="btn btn-primary",v.textContent=p.revealPage.forgiveButtonText;const C=document.createElement("button");C.type="button",C.className="btn btn-soft",C.textContent=p.revealPage.notForgiveButtonText,L.append(v,C),u.append(y,L),o.append(i,g,u),a.appendChild(o);const x=new Uint8Array(ye);let w=0,B=!1,N=!1,A=!1,M=620,P=465,F=1,$=.4,n=null,d=null,E=null,z=[];const W=h.getContext("2d"),U=new Image;U.decoding="async",U.onload=()=>{M=l.clientWidth||620,P=l.clientHeight||465,F=Math.min(window.devicePixelRatio||1,1.5),h.width=Math.round(M*F),h.height=Math.round(P*F),W.setTransform(F,0,0,F,0,0),Te(W,U,M,P),c.style.opacity="1",A=!0},U.src=p.images.revealTopPhoto;function J(k,m,f){const T=k/M,H=m/P,I=f*.85/M,R=f*.85/P,V=Math.max(0,Math.floor((T-I)*Y)),G=Math.min(Y-1,Math.floor((T+I)*Y)),S=Math.max(0,Math.floor((H-R)*X)),Z=Math.min(X-1,Math.floor((H+R)*X));for(let O=S;O<=Z;O++){const ue=((O+.5)/X-H)/R;for(let j=V;j<=G;j++){const me=O*Y+j;if(x[me]===1)continue;const pe=((j+.5)/Y-T)/I;pe*pe+ue*ue<=1&&(x[me]=1,w++)}}!N&&w/ye>=s&&(N=!0,i.classList.add("is-faded"),u.classList.add("is-revealed"))}function ke(k,m){if(!A)return;B||(B=!0,i.classList.add("is-faded"));const f=Math.max(38,M*.068);if(!n){$+=.35,ee(W,k,m,f,$,0,0,1),J(k,m,f),n={x:k,y:m};return}const T=k-n.x,H=m-n.y,I=Math.hypot(T,H);if(I<2)return;const V=Math.min(Math.ceil(I/11),18);for(let G=1;G<=V;G++){const S=G/V,Z=n.x+T*S,O=n.y+H*S;$+=.22,ee(W,Z,O,f,$,T,H,1),J(Z,O,f)}if(!t&&z.length<10&&Math.random()<.32){const G=Math.random()*Math.PI*2,S=f*(.62+Math.random()*.32);z.push({x:k+Math.cos(G)*S,y:m+Math.sin(G)*S,r:10+Math.random()*10,maxR:18+Math.random()*14,phase:$+Math.random()*3,life:0})}n={x:k,y:m}}function ae(){if(E=null,d&&(ke(d.x,d.y),d=null),z.length>0&&A){const k=[];for(let m=0;m<z.length;m++){const f=z[m];f.life+=.14;const T=f.r+(f.maxR-f.r)*Math.min(f.life,1);ee(W,f.x,f.y,T,f.phase+f.life,0,0,.55),J(f.x,f.y,T*.75),f.life<1&&k.push(f)}z=k}(d||z.length>0)&&(E=requestAnimationFrame(ae))}function ne(){E===null&&(E=requestAnimationFrame(ae))}function se(k,m){const f=l.getBoundingClientRect(),T=M/(f.width||M),H=P/(f.height||P),I=k-f.left,R=m-f.top;return{cssX:I,cssY:R,x:I*T,y:R*H}}function ie(k){const m=se(k.clientX,k.clientY);n=null,b.style.transform=`translate3d(${m.cssX}px, ${m.cssY}px, 0)`,b.classList.add("is-visible"),d={x:m.x,y:m.y},ne()}function le(k){const m=se(k.clientX,k.clientY);b.style.transform=`translate3d(${m.cssX}px, ${m.cssY}px, 0)`,b.classList.add("is-visible"),d={x:m.x,y:m.y},ne()}function ce(){n=null,b.classList.remove("is-visible")}function de(){r()}function fe(){e()}return l.addEventListener("pointerenter",ie),l.addEventListener("pointermove",le),l.addEventListener("pointerleave",ce),v.addEventListener("click",de),C.addEventListener("click",fe),{element:a,destroy:()=>{E!==null&&cancelAnimationFrame(E),l.removeEventListener("pointerenter",ie),l.removeEventListener("pointermove",le),l.removeEventListener("pointerleave",ce),v.removeEventListener("click",de),C.removeEventListener("click",fe)}}}function te(r){return`
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="${r}" d="M12 20.5s-7.2-4.4-9.2-8.7C1.4 8.7 3.2 5.2 6.6 4.7c2-.3 4 .7 5.4 2.4 1.4-1.7 3.4-2.7 5.4-2.4 3.4.5 5.2 4 3.8 7.1-2 4.3-9.2 8.7-9.2 8.7z"/>
    </svg>
  `}function Ae({onForgive:r}){const e=document.createElement("div");e.className="please-modal-backdrop",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby","please-modal-title"),e.setAttribute("aria-hidden","true");const s=document.createElement("div");s.className="please-modal-card";const t=document.createElement("div");t.className="please-modal-hearts",t.innerHTML=te("#f43f5e")+te("#e11d48")+te("#fb7185");const a=document.createElement("p");a.id="please-modal-title",a.className="please-modal-message",a.textContent=p.pleaseModal.message;const o=document.createElement("div");o.className="please-modal-actions";const i=document.createElement("button");i.type="button",i.className="btn btn-primary",i.textContent=p.pleaseModal.forgiveButtonText;const g=document.createElement("button");g.type="button",g.className="btn btn-soft",g.textContent=p.pleaseModal.notForgiveButtonText,o.append(i,g),s.append(t,a,o),e.appendChild(s);let l=!1,c=null;function h(){s.classList.remove("is-repleading"),s.offsetWidth,s.classList.add("is-repleading"),clearTimeout(c),c=setTimeout(()=>{s.classList.remove("is-repleading")},480)}function b(){if(l){h();return}l=!0,e.setAttribute("aria-hidden","false"),e.classList.add("is-open"),i.focus()}function u(){l&&(l=!1,e.setAttribute("aria-hidden","true"),e.classList.remove("is-open"))}function y(C){C.target===e&&h()}function L(){u(),r()}function v(){h()}return e.addEventListener("click",y),i.addEventListener("click",L),g.addEventListener("click",v),{element:e,open:b,close:u,destroy:()=>{clearTimeout(c),e.removeEventListener("click",y),i.removeEventListener("click",L),g.removeEventListener("click",v),e.remove()}}}function Fe(){const r=document.createElement("section");r.className="page-stage",r.setAttribute("aria-label","Final apology message");const e=document.createElement("article");e.className="outro-card";const s=document.createElement("div");s.className="outro-heart-wrap",s.innerHTML=`
    <svg viewBox="0 0 180 165" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id="outroHeartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ff6b8b" />
          <stop offset="55%" stop-color="#e11d48" />
          <stop offset="100%" stop-color="#be123c" />
        </linearGradient>
      </defs>
      <!-- Soft pastel glow aura -->
      <circle cx="90" cy="84" r="68" fill="#fff5c0" opacity="0.65" />
      <circle cx="90" cy="84" r="54" fill="#ffd6e4" opacity="0.55" />

      <!-- Cute central red heart -->
      <path
        d="M90 144 C90 144 26 102 22 60 C19 32 42 16 65 20 C79 22 86 33 90 42 C94 33 101 22 115 20 C138 16 161 32 158 60 C154 102 90 144 90 144 Z"
        fill="url(#outroHeartGrad)"
      />
      <!-- Shine -->
      <ellipse cx="52" cy="44" rx="14" ry="7.5" transform="rotate(-24 52 44)" fill="rgba(255,255,255,0.32)" />

      <!-- Sweet happy face -->
      <path d="M64 68 Q69 62 74 68" fill="none" stroke="#432c52" stroke-width="3" stroke-linecap="round" />
      <path d="M106 68 Q111 62 116 68" fill="none" stroke="#432c52" stroke-width="3" stroke-linecap="round" />
      <ellipse cx="58" cy="77" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.85" />
      <ellipse cx="122" cy="77" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.85" />
      <path d="M82 77 Q90 85 98 77" fill="none" stroke="#432c52" stroke-width="2.8" stroke-linecap="round" />

      <!-- Tiny lavender & yellow blossoms flanking the heart -->
      <g transform="translate(24, 108)">
        <circle cx="0" cy="-6" r="4.2" fill="#d8b4fe" />
        <circle cx="5.7" cy="-1.8" r="4.2" fill="#d8b4fe" />
        <circle cx="3.5" cy="4.8" r="4.2" fill="#d8b4fe" />
        <circle cx="-3.5" cy="4.8" r="4.2" fill="#d8b4fe" />
        <circle cx="-5.7" cy="-1.8" r="4.2" fill="#d8b4fe" />
        <circle cx="0" cy="0" r="3.5" fill="#fde68a" />
      </g>
      <g transform="translate(154, 106)">
        <circle cx="0" cy="-6" r="4.2" fill="#fde68a" />
        <circle cx="5.7" cy="-1.8" r="4.2" fill="#fde68a" />
        <circle cx="3.5" cy="4.8" r="4.2" fill="#fde68a" />
        <circle cx="-3.5" cy="4.8" r="4.2" fill="#fde68a" />
        <circle cx="-5.7" cy="-1.8" r="4.2" fill="#fde68a" />
        <circle cx="0" cy="0" r="3.5" fill="#fda4af" />
      </g>
      <!-- Tiny sparkles -->
      <path fill="#fffdf7" stroke="#c4b5fd" stroke-width="1" d="M32 32l1.8 5.2L39 39l-5.2 1.8L32 46l-1.8-5.2L25 39l5.2-1.8z" />
      <path fill="#fffdf7" stroke="#fde68a" stroke-width="1" d="M148 30l1.6 4.4L154 36l-4.4 1.6L148 42l-1.6-4.4L142 36l4.4-1.6z" />
    </svg>
  `;const t=document.createElement("h1");t.className="outro-heading",t.textContent=p.outroPage.heading;const a=document.createElement("div");a.className="outro-letter-box";const o=document.createElement("p");o.className="outro-message",o.textContent=p.outroPage.message;const i=document.createElement("p");return i.className="outro-signature",i.textContent=p.outroPage.signature,a.append(o,i),e.append(s,t,a),r.appendChild(e),{element:r,destroy:()=>{}}}const $e=document.getElementById("app"),He=Le();document.body.prepend(He.element);let be="lock",q=!1,Q=!1,re=null,ve=null;const xe=Ae({onForgive:()=>{Q=!0,K("outro")}});document.body.appendChild(xe.element);function _(r){switch(r){case"lock":return Pe({onUnlock:()=>{q=!0,K("frame")}});case"frame":return q?Be({onContinue:()=>{K("reveal")}}):_("lock");case"reveal":return q?Ne({onForgive:()=>{Q=!0,K("outro")},onNotForgive:()=>{xe.open()}}):_("lock");case"outro":return!q||!Q?_("lock"):Fe();default:return _("lock")}}function oe(r){be=r;const e=_(r);re=e,$e.appendChild(e.element),requestAnimationFrame(()=>{requestAnimationFrame(()=>{e.element.classList.add("is-active")})})}function K(r){if(r!==be&&!((r==="frame"||r==="reveal")&&!q)&&!(r==="outro"&&(!q||!Q)))if(clearTimeout(ve),re){const e=re;e.element.classList.remove("is-active"),e.element.classList.add("is-leaving"),ve=setTimeout(()=>{e.destroy(),e.element.remove(),oe(r)},340)}else oe(r)}oe("lock");
