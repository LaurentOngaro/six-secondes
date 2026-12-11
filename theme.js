// Sélecteur de thème
const sel=document.getElementById('theme');
sel.value=document.documentElement.dataset.theme||'classique';
sel.addEventListener('change',()=>{document.documentElement.dataset.theme=sel.value;try{localStorage.setItem('six-theme',sel.value)}catch(e){}});

