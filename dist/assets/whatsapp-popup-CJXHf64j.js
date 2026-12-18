import{c as A}from"./main-CLelaHxJ.js";import"./react-vendor-BjXWrvmJ.js";import"./icons-CbY44hEg.js";const b=3,V=5e3,Y=25e3,j=[.3,.65],B=45e3,_="gad-wa-enquiry-shows",D="gad-wa-enquiry-sent",T="gad-wa-enquiry-last",Z=["/appointment","/contact"],U=[["Orthopedic","Orthopaedics / joint and bone care"],["IVF","IVF, fertility and gynaecology"]],C=(t,e)=>{try{const n=sessionStorage.getItem(t);return n===null?e:n}catch{return e}},y=(t,e)=>{try{sessionStorage.setItem(t,String(e))}catch{}},l=()=>Number.parseInt(C(_,"0"),10)||0,g=()=>C(D,"0")==="1",J=()=>Number.parseInt(C(T,"0"),10)||0,X=()=>y(D,"1"),z=()=>{y(_,l()+1),y(T,Date.now())},N=t=>t.replace(/[^\d]/g,"").replace(/^0+/,"");function Q(t){const e={},n=t.name.value.trim(),i=N(t.phone.value),u=t.service.value;return n.length<2?e.name="Please enter your name.":/^[\p{L}\s.'-]+$/u.test(n)||(e.name="Please use letters only."),i?i.length===12&&i.startsWith("91")?/^[6-9]\d{9}$/.test(i.slice(2))||(e.phone="Enter a valid 10-digit mobile number."):/^[6-9]\d{9}$/.test(i)||(e.phone="Enter a valid 10-digit mobile number."):e.phone="Please enter your phone number.",u||(e.service="Please choose a service."),e}function ee(){const t=document.createElement("div");return t.className="wa-popup",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","false"),t.setAttribute("aria-labelledby","wa-popup-title"),t.hidden=!0,t.innerHTML=`
    <div class="wa-popup-card">
      <button class="wa-popup-close" type="button" aria-label="Close enquiry form">&times;</button>
      <div class="wa-popup-head">
        <span class="wa-popup-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.04c-.24.68-1.4 1.3-1.95 1.35-.5.05-1.13.07-1.82-.11-.42-.11-.96-.29-1.65-.59-2.9-1.25-4.8-4.17-4.94-4.37-.15-.2-1.19-1.58-1.19-3.02 0-1.43.75-2.14 1.02-2.43.27-.29.58-.37.78-.37.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38Z"/></svg>
        </span>
        <div>
          <p class="wa-popup-eyebrow">GAD ADVANCED CLINICS</p>
          <h2 id="wa-popup-title">Talk to the clinic on WhatsApp</h2>
        </div>
      </div>
      <p class="wa-popup-copy">Share three quick details and we will continue the conversation on WhatsApp. Please do not include sensitive medical information.</p>
      <form class="wa-popup-form" novalidate>
        <div class="wa-popup-field">
          <label for="wa-name">Your name</label>
          <input id="wa-name" name="name" type="text" autocomplete="name" placeholder="Full name" aria-describedby="wa-name-error" required>
          <small class="wa-popup-error" id="wa-name-error" role="alert"></small>
        </div>
        <div class="wa-popup-field">
          <label for="wa-phone">Phone number</label>
          <input id="wa-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="15" placeholder="10-digit mobile number" aria-describedby="wa-phone-error" required>
          <small class="wa-popup-error" id="wa-phone-error" role="alert"></small>
        </div>
        <div class="wa-popup-field">
          <label for="wa-service">Treatment you are enquiring about</label>
          <select id="wa-service" name="service" aria-describedby="wa-service-error" required>
            <option value="">Choose a service</option>
            ${U.map(([e,n])=>`<option value="${e}">${n}</option>`).join("")}
          </select>
          <small class="wa-popup-error" id="wa-service-error" role="alert"></small>
        </div>
        <button class="wa-popup-submit" type="submit">
          <svg viewBox="0 0 24 24" width="18" height="18" focusable="false" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.04c-.24.68-1.4 1.3-1.95 1.35-.5.05-1.13.07-1.82-.11-.42-.11-.96-.29-1.65-.59-2.9-1.25-4.8-4.17-4.94-4.37-.15-.2-1.19-1.58-1.19-3.02 0-1.43.75-2.14 1.02-2.43.27-.29.58-.37.78-.37.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38Z"/></svg>
          Send enquiry on WhatsApp
        </button>
        <p class="wa-popup-note">Or call <a href="${A.phoneHref}">${A.phone}</a> · Janakpuri and Rajouri Garden</p>
      </form>
      <div class="wa-popup-success" role="status" hidden>
        <strong>WhatsApp is opening.</strong>
        <span>If it did not open, <a class="wa-popup-fallback" href="#" target="_blank" rel="noopener noreferrer">tap here to continue</a>.</span>
      </div>
    </div>`,t}function ae(){if(typeof document>"u")return()=>{};const t=window.location.pathname.replace(/\/$/,"");if(Z.includes(t))return()=>{};if(g()||l()>=b)return()=>{};if(document.querySelector(".wa-popup"))return()=>{};const e=ee();document.body.append(e);const n=e.querySelector(".wa-popup-form"),i=e.querySelector(".wa-popup-success"),u=e.querySelector(".wa-popup-fallback"),I=e.querySelector(".wa-popup-close"),a={name:e.querySelector("#wa-name"),phone:e.querySelector("#wa-phone"),service:e.querySelector("#wa-service")},d={name:e.querySelector("#wa-name-error"),phone:e.querySelector("#wa-phone-error"),service:e.querySelector("#wa-service-error")};let c=0,m=0,w=!1;const k=new Set,x=r=>{Object.keys(a).forEach(o=>{const s=r[o]||"";d[o].textContent=s,a[o].setAttribute("aria-invalid",s?"true":"false"),a[o].classList.toggle("has-error",!!s)})},h=()=>{w=!1,e.classList.remove("is-open"),y(T,Date.now()),window.clearTimeout(m),m=window.setTimeout(()=>{e.hidden=!0},240),P()},S=()=>!w&&!g()&&l()<b&&Date.now()-J()>=Y,E=()=>{w||g()||l()>=b||(window.clearTimeout(c),w=!0,e.hidden=!1,z(),window.requestAnimationFrame(()=>e.classList.add("is-open")))};function P(){window.clearTimeout(c),!(g()||l()>=b)&&(c=window.setTimeout(()=>{S()&&E()},B))}const W=()=>{const r=document.documentElement.scrollHeight-window.innerHeight;return r>120?window.scrollY/r:0};let p=0;const L=()=>{p||(p=window.requestAnimationFrame(()=>{p=0;const r=W(),o=j.find(s=>r>=s&&!k.has(s));o!==void 0&&(k.add(o),S()&&E())}))},$=r=>{r.preventDefault();const o=Q(a);x(o);const s=Object.keys(a).find(K=>o[K]);if(s){a[s].focus();return}const M=a.name.value.trim().replace(/\s+/g," "),f=N(a.phone.value),H=f.length===12&&f.startsWith("91")?f.slice(2):f,R=a.service.value==="IVF"?"IVF / Fertility & Gynaecology":"Orthopaedics",G=`Hello GAD Advanced Clinics, I would like to book a consultation.

Name: ${M}
Phone: +91 ${H}
Treatment: ${R}

Please let me know the available appointment timings.`,O=`https://wa.me/${A.whatsapp}?text=${encodeURIComponent(G)}`;u&&(u.href=O),X(),window.open(O,"_blank","noopener,noreferrer"),n.hidden=!0,i.hidden=!1,m=window.setTimeout(h,6e3)},v=r=>{const o=r.target.name;!o||!d[o]||!d[o].textContent||(d[o].textContent="",r.target.setAttribute("aria-invalid","false"),r.target.classList.remove("has-error"))},F=r=>{r.key==="Escape"&&!e.hidden&&h()};I.addEventListener("click",h),n.addEventListener("submit",$),n.addEventListener("input",v),n.addEventListener("change",v),document.addEventListener("keydown",F),window.addEventListener("scroll",L,{passive:!0});const q=()=>{l()===0?c=window.setTimeout(()=>{S()&&E()},V):P(),L()};return document.readyState==="complete"?q():window.addEventListener("load",q,{once:!0}),()=>{window.clearTimeout(c),window.clearTimeout(m),p&&window.cancelAnimationFrame(p),window.removeEventListener("load",q),window.removeEventListener("scroll",L),I.removeEventListener("click",h),n.removeEventListener("submit",$),n.removeEventListener("input",v),n.removeEventListener("change",v),document.removeEventListener("keydown",F),e.remove()}}export{ae as initWhatsAppPopup};
