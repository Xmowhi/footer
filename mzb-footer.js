// ۱. سیستم ثبت Service Worker و مدیریت نصب PWA
if('serviceWorker'in navigator){navigator.serviceWorker.register('/sw.js')}
let deferredPrompt;
const toast=document.getElementById('pwaToast'),toastInstallBtn=document.getElementById('pwaInstallBtn'),toastText=document.getElementById('pwaText'),footerBox=document.getElementById('footerInstallBox'),footerBtn=document.getElementById('footerInstallBtn');
const isIos=/iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;initPwaLogic(!0)});
function handleInstallClick(){if(deferredPrompt){deferredPrompt.prompt();deferredPrompt.userChoice.then(e=>{if(e.outcome==='accepted'){dismissSmart(!1);footerBox.style.display='none'}deferredPrompt=null})}else if(isIos){alert('📌 راهنمای نصب در آیفون:\n\n۱. دکمه Share (پایین وسط) را بزنید.\n۲. گزینه "Add to Home Screen" را انتخاب کنید.')}else{alert('📌 راهنمای نصب:\n\nاز منوی مرورگر (⋮) گزینه "Install App" یا "افزودن به صفحه اصلی" را انتخاب کنید.')}}
function initPwaLogic(e){if(window.matchMedia('(display-mode: standalone)').matches){footerBox.style.display='none';return}footerBox.style.display='block';footerBtn.onclick=handleInstallClick;checkSmartToast(e)}
function checkSmartToast(e){if(e){toastText.innerHTML='دسترسی سریع، آسان و خریدی لذت بخش!'}else if(isIos){toastText.innerHTML='نسخه مخصوص آیفون (Web App)'}toastInstallBtn.onclick=handleInstallClick;const t=localStorage.getItem('mzb_dismiss_date');const n=parseInt(localStorage.getItem('mzb_dismiss_count')||'0');if(t){const o=new Date().getTime();const i=(o-parseInt(t))/(1e3*60*60*24);let a=0;if(n===1)a=3;if(n===2)a=7;if(n>=3)a=30;if(i<a)return}setTimeout(()=>toast.classList.add('show'),3e3)}
function dismissSmart(e=!0){toast.classList.remove('show');if(e){const t=parseInt(localStorage.getItem('mzb_dismiss_count')||'0');localStorage.setItem('mzb_dismiss_count',t+1);localStorage.setItem('mzb_dismiss_date',new Date().getTime().toString())}}
window.addEventListener('load',()=>{setTimeout(()=>{if(footerBox.style.display!=='block'){initPwaLogic(!1)}},3e3)});

// ۲. منوهای آکاردئونی فوتر
function toggleMzAcc(e){const t=e.parentElement;const n=t.classList.contains('active');document.querySelectorAll('.mz-acc-item').forEach(e=>{if(e!==t)e.classList.remove('active')});if(!n){t.classList.add('active')}else{t.classList.remove('active')}}

// ۳. فرم خبرنامه و جلوگیری از تایپ حروف غیر عددی
document.addEventListener("DOMContentLoaded",function(){
    const e=document.getElementById('contactInput');
    if(e){
        e.addEventListener('input',function(t){
            var n=t.target.value.replace(/\D/g,'');
            if(n.length>0&&!n.startsWith('0')){n='0'+n}
            if(n.length>11){n=n.slice(0,11)}
            t.target.value=n
        })
    }
    const t=document.getElementById('newsletterForm');
    if(t){
        t.addEventListener('submit',function(n){
            n.preventDefault();
            var o=e.value;
            if(o.length<11||!o.startsWith('09')){alert('لطفا شماره موبایل معتبر وارد کنید');return}
            var i=document.getElementById('submitBtn');
            var a=i.innerText;
            var r="'"+o;
            i.innerHTML='<div class="loading-spinner"></div>';
            i.disabled=!0;
            var s="https://script.google.com/macros/s/AKfycbwJvFMkDmlXiyqmACQj4tEaoW7qqWfc7ynm3aDYNlDsYDGDjhRd8Ng4TIE-3LUVNWOI/exec";
            fetch(s,{method:'POST',body:JSON.stringify({contact:r}),mode:'no-cors',headers:{'Content-Type':'application/json'}}).then(()=>{
                alert('عضویت موفقیت آمیز بود!');
                i.innerText='✔';
                e.value='';
                setTimeout(()=>{i.disabled=!1;i.innerText=a},3e3)
            }).catch(()=>{alert('خطا در ارتباط');i.disabled=!1;i.innerText=a})
        })
    }
});

// ۴. مدیریت ارتفاع هدر هنگام اسکرول
window.addEventListener('scroll',()=>{const e=document.getElementById('mzb-top-sticky');const t=e&&e.classList.contains('visible')?e.offsetHeight:0;document.documentElement.style.setProperty('--sticky-header-height',t+'px')},{passive:!0});

// ۵. آمارگیر آمارفا
(function(e){"use strict";var t=function(){var t=e.createElement("div");t.id="amarfa-stats-14676",t.style.display="none",e.body.appendChild(t);var n=e.createElement("script");n.type="text/javascript",n.async=!0,n.src="//amarfa.ir/stats/14676.js",e.head.appendChild(n)};"loading"===e.readyState?e.addEventListener("DOMContentLoaded",t):t()})(document);