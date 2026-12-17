const DB_URL="https://my-premium-website-96117-default-rtdb.firebaseio.com/";
const UPI="YOUR_UPI_ID@okicici",MY_WA="919876543210",MY_EMAIL="luxoracart@gmail.com";
wa_lnk.href=`https://wa.me{MY_WA}`;em_lnk.href=`mailto:${MY_EMAIL}`;
localStorage.removeItem('lcards');localStorage.removeItem('lqr');
let cart=[],adm=location.search.includes('admin');
const api=()=>DB_URL.replace(/\/$/,'')+'/luxora.json';

document.querySelector('#home h2').onclick=e=>{if(e.detail===3){adm=!adm;location.href=adm?'?admin=1':location.pathname}};
function tilt(e,el){let r=el.getBoundingClientRect(),t=e.touches?e.touches[0]:e,x=(t.clientX-r.left)/r.width-.5,y=(t.clientY-r.top)/r.height-.5;el.style.transform=`rotateX(${-y*14}deg) rotateY(${x*14}deg) scale(1.02)`}
function compress(file,cb){let r=new FileReader();r.onload=e=>{let img=new Image();img.onload=()=>{let c=document.createElement('canvas'),m=600,w=img.width,h=img.height;if(w>m){h=h*(m/w);w=m}c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);cb(c.toDataURL('image/jpeg',0.75))};img.src=e.target.result};r.readAsDataURL(file)}

function save(){
  let d=[...grid.children].map(c=>c.dataset.l?{i:c.querySelector('img').src,n:c.querySelector('.nm').value,c:c.querySelector('select').value,a:c.querySelector('input[type=number]').value}:null).filter(Boolean);
  fetch(api(),{method:'PUT',body:JSON.stringify({cards:d})})
    .then(r=>{if(!r.ok)throw new Error('Rules Error');if(adm)console.log('Online Synced')})
    .catch(()=>alert('Online sync failed! Check Firebase Rules'))
}

function lock(c,now){if(c.dataset.l)return;let u=c.querySelector('.up'),run=()=>{c.dataset.l=1;u.onclick=null;u.style.cursor='default';u.style.border='none';c.querySelectorAll('input,select').forEach(x=>x.disabled=1);if(!now)save()};if(now)return run();clearTimeout(c._t);if(u.querySelector('img').src&&c.querySelector('.nm').value.trim()&&c.querySelector('select').value&&+c.querySelector('input[type=number]').value>0)c._t=setTimeout(run,1000)}
function edCard(b){if(!adm)return;let c=b.closest('.card'),u=c.querySelector('.up');delete c.dataset.l;u.onclick=()=>u.lastElementChild.click();u.style.cursor='pointer';u.style.border='2px dashed #1a1a5e66';c.querySelectorAll('input,select').forEach(x=>x.disabled=0);save()}
function sel(c){if(!adm)return;[...grid.children].forEach(x=>x!==c&&x.classList.remove('sel'));c.classList.add('sel')}
function rmCard(b){if(!adm)return;b.closest('.card').remove();save()}
function addCard(d){if(!adm&&!d)return;grid.insertAdjacentHTML('beforeend',`<div class="card" onclick="sel(this)" onmousemove="tilt(event,this)" ontouchstart="tilt(event,this)" ontouchmove="tilt(event,this)" onmouseleave="this.style.transform=''" ontouchend="this.style.transform=''"><button class="ed" onclick="event.stopPropagation();edCard(this)">Edit</button><button class="rm" onclick="event.stopPropagation();rmCard(this)">Remove</button><div class="up" onclick="this.lastElementChild.click()"><span>+</span><span>Upload</span><img><input type="file" accept="image/*" hidden onchange="let f=this.files[0];if(f)compress(f,res=>{let i=this.previousElementSibling;i.src=res;i.style.display='block';lock(this.closest('.card'))})"></div><input class="nm" placeholder="Product Name..." oninput="lock(this.closest('.card'))"><div class="row"><select style="width:45%" onchange="upd(this)"><option value="₹">₹ INR</option><option value="$">$ USD</option><option value="£">£ GBP</option><option value="€">€ EUR</option><option value="AED ">AED</option></select><input type="number" placeholder="Price" oninput="upd(this)"></div><div class="row"><div class="price" onclick="buy(this,1)">Buy ₹ 0</div><button class="add" onclick="buy(this,0)">+ Cart</button></div></div>`);if(d){let c=grid.lastElementChild,i=c.querySelector('img');i.src=d.i;i.style.display='block';c.querySelector('.nm').value=d.n;c.querySelector('select').value=d.c;c.querySelector('input[type=number]').value=d.a;upd(c.querySelector('select'));lock(c,1)}}
function render(list){grid.innerHTML='';(list||[]).filter(d=>d&&d.i&&d.n&&+d.a>0).forEach(d=>addCard(d))}
grid.innerHTML='';

fetch(api()+'?t='+Date.now())
  .then(r=>{if(!r.ok)throw new Error('Read Rules Error');return r.json()})
  .then(d=>{let c=(d&&d.cards)||[];render(c)})
  .catch(err=>console.error('Firebase Read Failed:', err));

function upd(el){let c=el.closest('.card');c.querySelector('.price').textContent=`Buy ${c.querySelector('select').value} ${(+c.querySelector('input[type=number]').value||0).toLocaleString()}`;lock(c)}
function buy(el,now){let c=el.closest('.card'),n=c.querySelector('.nm').value||'Product',cur=c.querySelector('select').value,a=+c.querySelector('input[type=number]').value||0;if(!a)return alert('Enter price');now?pay(n,a,`${cur} ${a.toLocaleString()}`):(cart.push({n,c:cur,a}),cbar.textContent=`🛒 Cart (${cart.length}) | ${cart[0].c} ${cart.reduce((s,x)=>s+x.a,0).toLocaleString()}`)}

function pay(n,a,txt){
  pn.textContent=n;
  pa.textContent=txt;
  let q=`pa=${UPI}&pn=LuxoraCart&am=${a}&cu=INR&tn=${encodeURIComponent(n)}`;
  gpay_lnk.href=`tez://upi/pay?${q}`;
  ppay_lnk.href=`phonepe://pay?${q}`;
  ptm_lnk.href=`paytmmp://pay?${q}`;
  [gpay_lnk,ppay_lnk,ptm_lnk].forEach(el=>{
    el.onclick=e=>{
      if(!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)){
        e.preventDefault();
        alert('Payment ke liye mobile se open karein (GPay/PhonePe/Paytm sirf phone par khulte hain).');
      }
    };
  });
  mod.style.display='flex';
}
