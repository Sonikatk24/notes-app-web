const KEY='notes-app';function load(f){try{return JSON.parse(localStorage.getItem(KEY))??f}catch{return f}}function save(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}}
t.value=load('');function r(){let s=t.value.trim();out.textContent=(s?s.split(/\s+/).length:0)+' words, '+t.value.length+' characters';save(t.value)}t.oninput=r;r()
