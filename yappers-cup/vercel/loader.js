const BASE = 'https://cdn.jsdelivr.net/gh/DanielShinners/daniel-training@e0b40ea8e9df7900513451aaefcef1343734df15/yappers-cup/';
const isIndex = !/\/terms(\.html)?$/.test(location.pathname);
const page = isIndex ? fetch(BASE + 'index.html').then(r => r.text()) : null;
if (isIndex) for (const f of ['hero-run.webp','wordmark-cream.webp','shield-mudguts.webp','shield-pissants.webp']) { const l=document.createElement('link'); l.rel='preload'; l.as='image'; l.href=BASE+'assets/'+f; document.head.appendChild(l); }
import(BASE + 'js/app.js').then(m => m.boot(BASE, page));
