const BASE = 'https://cdn.jsdelivr.net/gh/DanielShinners/daniel-training@16784cdda34b5d0923c3c816c7c5195ad35d3957/yappers-cup/';
const isIndex = !/\/terms(\.html)?$/.test(location.pathname);
const page = isIndex ? fetch(BASE + 'index.html').then(r => r.text()) : null;
if (isIndex) for (const f of ['hero-run.webp','wordmark-cream.webp','shield-mudguts.webp','shield-pissants.webp']) { const l=document.createElement('link'); l.rel='preload'; l.as='image'; l.href=BASE+'assets/'+f; document.head.appendChild(l); }
import(BASE + 'js/app.js').then(m => m.boot(BASE, page));
