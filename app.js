let gold=0,energy=5500;
const g=document.getElementById("gold"),e=document.getElementById("energyFill"),o=document.getElementById("orb");

function render(){g.textContent=gold;e.style.width=(energy/5500*100)+"%";}
render();

function tap(){
 if(energy<=0)return;
 energy--;
 gold++;
 render();
 haptic();
}

o.onclick=tap;
setInterval(()=>{energy=Math.min(5500,energy+1);render()},1000);