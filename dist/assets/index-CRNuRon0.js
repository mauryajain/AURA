(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(n){if(n.ep)return;n.ep=!0;const o=i(n);fetch(n.href,o)}})();const se={id:"brushing-teeth",title:"Brush Teeth",icon:"🪥",steps:[{id:1,emoji:"💧",label:"Wet your toothbrush",voiceText:"First, put your toothbrush under the water to get it wet."},{id:2,emoji:"🟢",label:"Put toothpaste on the brush",voiceText:"Now squeeze a small amount of toothpaste onto your brush."},{id:3,emoji:"😁",label:"Brush the front teeth",voiceText:"Brush the front of your teeth gently. Up and down, up and down."},{id:4,emoji:"🦷",label:"Brush the back teeth",voiceText:"Now brush the back teeth on both sides. Nice and gentle."},{id:5,emoji:"👅",label:"Brush your tongue",voiceText:"Gently brush your tongue. This keeps your breath fresh!"},{id:6,emoji:"🚿",label:"Rinse and smile!",voiceText:"Rinse your mouth with water and give yourself a big smile! Great job!"}]},ae={id:"pack-bag",title:"Pack Bag",icon:"🎒",steps:[{id:1,emoji:"📚",label:"Put in your books",voiceText:"Put your school books into your bag."},{id:2,emoji:"📝",label:"Add your pencil case",voiceText:"Make sure your pencil case is in the bag."},{id:3,emoji:"🥤",label:"Pack your water bottle",voiceText:"Put your water bottle in the side pocket."},{id:4,emoji:"🍎",label:"Add your snack",voiceText:"Put your snack box in the bag."},{id:5,emoji:"✅",label:"Zip it up!",voiceText:"Zip your bag closed. You are all set!"}]},ce={id:"eat-meal",title:"Eat Meal",icon:"🍽️",steps:[{id:1,emoji:"🪑",label:"Sit at the table",voiceText:"Find your seat at the table and sit down."},{id:2,emoji:"🍴",label:"Pick up your spoon or fork",voiceText:"Hold your spoon or fork in your hand."},{id:3,emoji:"🥄",label:"Take small bites",voiceText:"Take small bites and chew slowly."},{id:4,emoji:"🥤",label:"Drink some water",voiceText:"Take a sip of water between bites."},{id:5,emoji:"🧽",label:"Wipe your mouth",voiceText:"Use a napkin to wipe your mouth. Well done!"}]},re={id:"bedtime",title:"Bedtime",icon:"🛌",steps:[{id:1,emoji:"👕",label:"Put on your pajamas",voiceText:"Change into your comfortable pajamas."},{id:2,emoji:"🪥",label:"Brush your teeth",voiceText:"Go brush your teeth before bed."},{id:3,emoji:"📖",label:"Read a story",voiceText:"Pick a story to read or listen to."},{id:4,emoji:"🧸",label:"Get your teddy",voiceText:"Find your favorite stuffed animal."},{id:5,emoji:"💤",label:"Close your eyes",voiceText:"Lay down, close your eyes, and drift to sleep. Goodnight!"}]},I=[se,ae,ce,re],F=["linear-gradient(135deg, #EDE7F6, #D1C4E9)","linear-gradient(135deg, #E0F7FA, #B2EBF2)","linear-gradient(135deg, #FFF3E0, #FFE0B2)","linear-gradient(135deg, #FCE4EC, #F8BBD0)","linear-gradient(135deg, #E8F5E9, #C8E6C9)"];function D(e){const t=[...I.map(s=>({type:"routine",id:s.id,icon:s.icon,label:s.title})),{type:"counting",id:"counting",icon:"🔢",label:"Counting"}];let i=null;e.innerHTML=`
    <div class="screen">
      <div class="home-header">
        <div class="home-logo">🌈</div>
        <h1 class="home-title">AURA</h1>
        <p class="home-subtitle">What would you like to do?</p>
      </div>
      <div class="activity-list" id="activity-list">
        ${t.map((s,r)=>`
          <button class="activity-card" data-type="${s.type}" data-id="${s.id}" id="card-${s.id}">
            <div class="activity-card-icon" style="background: ${F[r%F.length]}">${s.icon}</div>
            <span class="activity-card-label">${s.label}</span>
          </button>
        `).join("")}
      </div>
      <div class="home-settings-area">
        <button class="settings-btn" id="settings-btn" aria-label="Parent settings">⚙️</button>
      </div>
    </div>
  `,e.querySelectorAll(".activity-card").forEach(s=>{s.addEventListener("click",()=>{const r=s.dataset.type,x=s.dataset.id;r==="routine"?c("routine",{routineId:x}):r==="counting"&&c("counting")})});const a=document.getElementById("settings-btn");a&&(a.addEventListener("mousedown",n),a.addEventListener("touchstart",n,{passive:!0}),a.addEventListener("mouseup",o),a.addEventListener("mouseleave",o),a.addEventListener("touchend",o),a.addEventListener("touchcancel",o));function n(){i=setTimeout(()=>{c("parent")},800)}function o(){i&&clearTimeout(i)}}const le=5,de=1500,ue=15e3,me=3,pe=4,ge=6e3;let g=[],v=[],f=0,h=null,u=0;const ve=3;let B=null,m=!1,k=1;function U(e){e==="low"?k=.5:e==="high"?k=1.5:k=1}function fe(e){B=e}function T(e){u+=e*k,u>=ve&&B&&(u=0,B())}function J(e,t){const i=Date.now()-t;for(;e.length>0&&e[0]<i;)e.shift()}function M(){if(!m)return;V();const e=Date.now();g.push(e),J(g,de),g.length>=le&&(T(1.5),g=[])}function he(){if(!m)return;V();const e=Date.now();v.push(e),J(v,ge),v.length>=pe&&(T(1.5),v=[])}function be(){m&&(f++,f>=me&&(T(2),f=0))}function ye(){f=0,u=Math.max(0,u-.5)}function Ee(){m&&(T(1),A())}function V(){h&&clearTimeout(h),A()}function A(){m&&(h=setTimeout(Ee,ue))}function Y(){m=!0,u=0,f=0,g=[],v=[],A()}function ke(){m=!1,h&&clearTimeout(h),h=null}function we(){u=0,f=0,g=[],v=[]}let l=0,p=null;function Ie(e,t={}){const i=t.routineId||"brushing-teeth";p=I.find(a=>a.id===i)||I[0],l=0,Q(e)}function Q(e){const t=p.steps[l],i=p.steps.length;e.innerHTML=`
    <div class="screen">
      <div class="progress-dots" id="progress-dots">
        ${p.steps.map((o,s)=>`
          <div class="progress-dot ${s<l?"done":""} ${s===l?"active":""}"></div>
        `).join("")}
      </div>

      <div class="step-display">
        <div class="step-illustration" id="step-illust">${t.emoji}</div>
        <p class="step-label">${t.label}</p>
        <button class="voice-btn" id="voice-btn" aria-label="Hear instruction">🔊</button>
      </div>

      <button class="action-btn" id="done-btn">
        ${l<i-1?"Done ✓":"Finish! 🌟"}
      </button>

      <button class="back-link" id="routine-back" style="
        background: none; color: var(--color-text-muted); font-size: var(--font-size-sm);
        font-weight: var(--font-weight-semi); margin-top: var(--space-sm); min-height: 44px;
      ">← Back home</button>
    </div>
  `,document.getElementById("done-btn").addEventListener("click",()=>{M(),l<i-1?(l++,Q(e)):c("complete",{title:p.title,icon:p.icon})}),document.getElementById("voice-btn").addEventListener("click",()=>{Te(t.voiceText)}),document.getElementById("routine-back").addEventListener("click",()=>{c("home")})}function Te(e){if("speechSynthesis"in window){window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.rate=.85,t.pitch=1.1,t.volume=.8,window.speechSynthesis.speak(t)}}const O=5,K=10,z=["🍎","🌟","🐱","🌸","🐟","🦋","🎈","🍊","🐶","🌻"];let E=0,H=0,S=!1;function xe(e){E=0,Z(e)}function Se(){const e=Math.floor(Math.random()*K)+1,t=z[Math.floor(Math.random()*z.length)],i=Le(e);return{count:e,emoji:t,options:i}}function Le(e){const t=new Set([e]);for(;t.size<3;){let i=e+(Math.random()<.5?1:-1)*(Math.floor(Math.random()*3)+1);i=Math.max(1,Math.min(K+2,i)),t.add(i)}return Be([...t])}function Be(e){for(let t=e.length-1;t>0;t--){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}function Z(e){S=!1;const t=Se();H=t.count,e.innerHTML=`
    <div class="screen">
      <div class="progress-dots">
        ${Array.from({length:O},(i,a)=>`
          <div class="progress-dot ${a<E?"done":""} ${a===E?"active":""}"></div>
        `).join("")}
      </div>

      <p class="question-text">How many ${t.emoji} do you see?</p>

      <div class="counting-objects" id="counting-objects">
        ${Array.from({length:t.count},()=>`
          <span class="counting-object">${t.emoji}</span>
        `).join("")}
      </div>

      <div class="answer-grid" id="answer-grid">
        ${t.options.map(i=>`
          <button class="answer-btn" data-value="${i}" id="ans-${i}">${i}</button>
        `).join("")}
      </div>

      <button class="back-link" id="counting-back" style="
        background: none; color: var(--color-text-muted); font-size: var(--font-size-sm);
        font-weight: var(--font-weight-semi); margin-top: var(--space-sm); min-height: 44px;
      ">← Back home</button>
    </div>
  `,e.querySelectorAll(".answer-btn").forEach(i=>{i.addEventListener("click",()=>{if(S)return;M(),parseInt(i.dataset.value)===H?(S=!0,i.classList.add("correct"),ye(),setTimeout(()=>{E++,E<O?Z(e):c("complete",{title:"Counting Practice",icon:"🔢"})},900)):(i.classList.add("wrong"),be(),setTimeout(()=>i.classList.remove("wrong"),500))})}),document.getElementById("counting-back").addEventListener("click",()=>{c("home")})}let w=null;const X=[["#E8E4F0","#D1ECE5","#EDE7F6"],["#D1ECE5","#F0E6F0","#E0F0E8"],["#F0E6F0","#E8F0FA","#F4ECE0"],["#E8F0FA","#E8E4F0","#D1ECE5"]];let $=0;function $e(e){const t=document.getElementById("safe-btn");t&&t.classList.add("hidden"),e.innerHTML=`
    <div class="safe-screen" id="safe-screen">
      <div class="safe-breath-circle"></div>
      <button class="safe-back-btn" id="safe-back" style="opacity: 0;">Go back</button>
    </div>
  `,R(),w=setInterval(()=>{$=($+1)%X.length,R()},5e3),setTimeout(()=>{const i=document.getElementById("safe-back");i&&(i.style.opacity="1")},5e3),document.getElementById("safe-back").addEventListener("click",()=>{ee(),c("home")})}function R(){const e=document.getElementById("safe-screen");if(!e)return;const t=X[$];e.style.background=`linear-gradient(135deg, ${t.join(", ")})`,e.style.transition="background 4s ease-in-out"}function Pe(){ee()}function ee(){w&&clearInterval(w),w=null;const e=document.getElementById("safe-btn");e&&e.classList.remove("hidden")}const _=["🌸","🌻","🌷","🌺","🌼","🌹","🪻","💐","🌿","🍀","⭐","✨","💫","🦋","🌈"];function je(e,t={}){const i=t.title||"Activity",a=t.icon||"⭐";Ce(),Me(i);const n=te();e.innerHTML=`
    <div class="completion-screen">
      <div class="completion-star">${a==="🔢"?"🌟":"⭐"}</div>
      <p class="completion-message">Great job! 🎉</p>
      <p style="font-size: var(--font-size-md); color: var(--color-text-light); font-weight: var(--font-weight-semi);">
        You finished <strong>${i}</strong>!
      </p>

      ${n.length>0?`
        <div>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted); margin-bottom: var(--space-sm); font-weight: var(--font-weight-semi);">
            Your garden is growing! 🌱
          </p>
          <div class="completion-garden">
            ${n.map((o,s)=>`
              <span class="garden-item" style="animation-delay: ${s*.08}s">${o}</span>
            `).join("")}
          </div>
        </div>
      `:""}

      <button class="action-btn success" id="go-home-btn" style="opacity: 0; transition: opacity 0.5s ease-out;">
        Go Home 🏠
      </button>
    </div>
  `,setTimeout(()=>{const o=document.getElementById("go-home-btn");o&&(o.style.opacity="1")},2e3),document.getElementById("go-home-btn").addEventListener("click",()=>{c("home")})}function Ce(){const e=te(),t=_[e.length%_.length];e.push(t),localStorage.setItem("aura-garden",JSON.stringify(e))}function te(){try{return JSON.parse(localStorage.getItem("aura-garden")||"[]")}catch{return[]}}function Me(e){try{const t=JSON.parse(localStorage.getItem("aura-completions")||"[]");t.push({title:e,date:new Date().toISOString().split("T")[0],time:Date.now()}),localStorage.setItem("aura-completions",JSON.stringify(t))}catch{}}let N=!1;const Ae="1234";function Ne(e){N?ne(e):Fe(e)}function Fe(e){let t="",i="";function a(){e.innerHTML=`
      <div class="screen">
        <div class="pin-container">
          <p class="pin-title">Parent Access 🔒</p>
          <div class="pin-dots">
            ${[0,1,2,3].map(n=>`
              <div class="pin-dot ${n<t.length?"filled":""}"></div>
            `).join("")}
          </div>
          ${i?`<p class="pin-error">${i}</p>`:""}
          <div class="pin-pad" id="pin-pad">
            ${[1,2,3,4,5,6,7,8,9].map(n=>`
              <button class="pin-key" data-key="${n}">${n}</button>
            `).join("")}
            <button class="pin-key" style="visibility: hidden;"></button>
            <button class="pin-key" data-key="0">0</button>
            <button class="pin-key delete" data-key="del">⌫</button>
          </div>
          <button class="back-link" id="pin-back" style="
            background: none; color: var(--color-text-muted); font-size: var(--font-size-sm);
            font-weight: var(--font-weight-semi); margin-top: var(--space-md); min-height: 44px;
          ">← Back home</button>
        </div>
      </div>
    `,e.querySelectorAll(".pin-key").forEach(n=>{n.addEventListener("click",()=>{const o=n.dataset.key;if(o==="del")t=t.slice(0,-1),i="",a();else if(t.length<4&&(t+=o,i="",a(),t.length===4)){const s=Oe();t===s?(N=!0,ne(e)):(i="Incorrect PIN. Try again.",t="",a())}})}),document.getElementById("pin-back").addEventListener("click",()=>{c("home")})}a()}function ne(e){const t=d();e.innerHTML=`
    <div class="parent-panel">
      <div class="parent-header">
        <h2>⚙️ Parent Settings</h2>
        <button class="parent-back-btn" id="parent-back">Back to Child View</button>
      </div>

      <!-- Routines Section -->
      <div class="parent-section">
        <h3>📋 Routines</h3>
        ${I.map(n=>`
          <div class="parent-row">
            <label>${n.icon} ${n.title}</label>
            <label class="toggle">
              <input type="checkbox" data-routine="${n.id}" class="routine-toggle" ${t.disabledRoutines.includes(n.id)?"":"checked"} />
              <span class="toggle-slider"></span>
            </label>
          </div>
        `).join("")}
      </div>

      <!-- Academics Section -->
      <div class="parent-section">
        <h3>📚 Academic Modules</h3>
        <div class="parent-row">
          <label>🔢 Counting Practice</label>
          <label class="toggle">
            <input type="checkbox" id="counting-toggle" ${t.countingEnabled?"checked":""} />
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="parent-row">
          <label>Max number (1–10)</label>
          <div style="display: flex; align-items: center; gap: var(--space-sm);">
            <input type="range" class="range-slider" id="max-count" min="3" max="10" value="${t.maxCount}" />
            <span id="max-count-val" style="font-weight: bold; min-width: 24px; text-align: center;">${t.maxCount}</span>
          </div>
        </div>
      </div>

      <!-- Sensory Preferences -->
      <div class="parent-section">
        <h3>🌈 Sensory Preferences</h3>
        <div class="parent-row">
          <label>🔊 Sound enabled</label>
          <label class="toggle">
            <input type="checkbox" id="sound-toggle" ${t.soundEnabled?"checked":""} />
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="parent-row">
          <label>🎯 Calm Mode sensitivity</label>
          <select id="calm-sensitivity" style="
            padding: var(--space-sm) var(--space-md);
            border-radius: var(--radius-md);
            border: 2px solid var(--color-bg-alt);
            font-size: var(--font-size-base);
            font-family: inherit;
            background: var(--color-surface);
            color: var(--color-text);
          ">
            <option value="low" ${t.calmSensitivity==="low"?"selected":""}>Low</option>
            <option value="medium" ${t.calmSensitivity==="medium"?"selected":""}>Medium</option>
            <option value="high" ${t.calmSensitivity==="high"?"selected":""}>High</option>
          </select>
        </div>
      </div>

      <!-- Progress -->
      <div class="parent-section">
        <h3>📊 Progress</h3>
        <div id="progress-area"></div>
      </div>

      <!-- Change PIN -->
      <div class="parent-section">
        <h3>🔐 Change PIN</h3>
        <div class="parent-row">
          <label>New 4-digit PIN</label>
          <input type="password" id="new-pin" maxlength="4" pattern="[0-9]{4}" style="
            width: 80px; padding: var(--space-sm); border-radius: var(--radius-md);
            border: 2px solid var(--color-bg-alt); font-size: var(--font-size-md);
            text-align: center; font-family: inherit; background: var(--color-surface); color: var(--color-text);
          " />
        </div>
        <button id="save-pin-btn" style="
          margin-top: var(--space-sm); padding: var(--space-sm) var(--space-lg);
          border-radius: var(--radius-md); background: var(--color-lavender);
          color: #fff; font-size: var(--font-size-sm); font-weight: var(--font-weight-bold);
          min-height: 40px; border: none; cursor: pointer;
        ">Save PIN</button>
        <p id="pin-msg" style="font-size: var(--font-size-xs); color: var(--color-text-muted); margin-top: var(--space-xs);"></p>
      </div>
    </div>
  `,De(),document.getElementById("parent-back").addEventListener("click",()=>{N=!1,c("home")}),e.querySelectorAll(".routine-toggle").forEach(n=>{n.addEventListener("change",()=>{const o=n.dataset.routine,s=d();n.checked?s.disabledRoutines=s.disabledRoutines.filter(r=>r!==o):s.disabledRoutines.includes(o)||s.disabledRoutines.push(o),y(s)})}),document.getElementById("counting-toggle").addEventListener("change",n=>{const o=d();o.countingEnabled=n.target.checked,y(o)});const i=document.getElementById("max-count"),a=document.getElementById("max-count-val");i.addEventListener("input",()=>{a.textContent=i.value;const n=d();n.maxCount=parseInt(i.value),y(n)}),document.getElementById("sound-toggle").addEventListener("change",n=>{const o=d();o.soundEnabled=n.target.checked,y(o)}),document.getElementById("calm-sensitivity").addEventListener("change",n=>{const o=d();o.calmSensitivity=n.target.value,y(o),U(n.target.value)}),document.getElementById("save-pin-btn").addEventListener("click",()=>{const n=document.getElementById("new-pin"),o=document.getElementById("pin-msg");n.value.length===4&&/^\d{4}$/.test(n.value)?(localStorage.setItem("aura-pin",n.value),o.textContent="PIN updated! ✓",o.style.color="var(--color-success)",n.value=""):(o.textContent="Please enter exactly 4 digits.",o.style.color="var(--color-wrong)")})}function De(){const e=document.getElementById("progress-area");if(e)try{const t=JSON.parse(localStorage.getItem("aura-completions")||"[]");if(t.length===0){e.innerHTML='<p style="color: var(--color-text-muted); font-size: var(--font-size-sm);">No activities completed yet.</p>';return}const i=new Date,a=[];for(let n=27;n>=0;n--){const o=new Date(i);o.setDate(o.getDate()-n);const s=o.toISOString().split("T")[0],r=t.filter(x=>x.date===s).length;a.push({date:s,count:r})}e.innerHTML=`
      <p style="font-size: var(--font-size-xs); color: var(--color-text-muted); margin-bottom: var(--space-sm);">
        Last 28 days — ${t.length} total completions
      </p>
      <div class="heatmap">
        ${a.map(n=>{let o="";return n.count>=3?o="level-3":n.count>=2?o="level-2":n.count>=1&&(o="level-1"),`<div class="heatmap-cell ${o}" title="${n.date}: ${n.count} activities"></div>`}).join("")}
      </div>
    `}catch{e.innerHTML='<p style="color: var(--color-text-muted); font-size: var(--font-size-sm);">Unable to load progress.</p>'}}function d(){try{return JSON.parse(localStorage.getItem("aura-prefs")||"null")||G()}catch{return G()}}function G(){return{disabledRoutines:[],countingEnabled:!0,maxCount:10,soundEnabled:!0,calmSensitivity:"medium"}}function y(e){localStorage.setItem("aura-prefs",JSON.stringify(e))}function Oe(){return localStorage.getItem("aura-pin")||Ae}function ze(){return d()}let P=!1,L=null;const He=3e4,ie=()=>document.getElementById("calm-overlay"),j=()=>document.body;function Re(){if(P)return;P=!0;const e=ie();e&&(e.classList.remove("hidden"),e.setAttribute("aria-hidden","false")),j().classList.add("calm"),ke()}function W(e=!1){P=!1;const t=ie();t&&(t.classList.add("hidden"),t.setAttribute("aria-hidden","true")),e?(j().classList.remove("calm"),c("safe")):(L&&clearTimeout(L),L=setTimeout(()=>{j().classList.remove("calm")},He)),we(),Y()}function _e(){const e=document.getElementById("calm-continue"),t=document.getElementById("calm-break");e&&e.addEventListener("click",()=>W(!1)),t&&t.addEventListener("click",()=>W(!0))}let b="home",C={};const Ge=()=>document.getElementById("app");function c(e,t={}){b==="safe"&&Pe(),b=e,C=t,history.replaceState(null,"",`#${e}`),he(),oe()}function oe(){const e=Ge();if(!e)return;const t=document.getElementById("safe-btn"),i=["home","routine","counting","complete"].includes(b);switch(t&&t.classList.toggle("hidden",!i||b==="complete"),b){case"home":D(e);break;case"routine":Ie(e,C);break;case"counting":xe(e);break;case"safe":$e(e);break;case"complete":je(e,C);break;case"parent":Ne(e);break;default:D(e)}}function q(){_e(),fe(()=>{Re()});const e=ze();U(e.calmSensitivity),Y(),document.body.addEventListener("click",()=>{M()},{passive:!0});const t=document.getElementById("safe-btn");t&&t.addEventListener("click",a=>{a.stopPropagation(),c("safe")}),b=location.hash.replace("#","")||"home",oe()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",q):q();
