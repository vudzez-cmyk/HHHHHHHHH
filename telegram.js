document.addEventListener("DOMContentLoaded",()=>{
let p=0,el=document.getElementById("loadPercent");
const t=setInterval(()=>{
 p+=4;
 if(p>=100){p=100;clearInterval(t);
 document.getElementById("loader").style.display="none";
 const app=document.getElementById("app");
 app.classList.remove("hidden");
 setTimeout(()=>app.classList.add("show"),50);
 }
 el.textContent=p;
},80);
});
function haptic(){if(window.Telegram?.WebApp?.HapticFeedback){Telegram.WebApp.HapticFeedback.impactOccurred("light")}}