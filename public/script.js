const f=document.getElementById('project-form'),pt=document.getElementById('prev-title'),pte=document.getElementById('prev-tech'),ti=document.getElementById('title'),checks=document.querySelectorAll('input[name="tech"]'),gl=document.getElementById('github'),cg=document.getElementById('cgpa'),pl=document.getElementById('project-list');
const upd=()=>{pt.textContent=ti.value;pte.textContent=Array.from(checks).filter(c=>c.checked).map(c=>c.value).join(', ');};
ti.addEventListener('input',upd);
checks.forEach(c=>c.addEventListener('change',upd));
const load=async()=>{const r=await fetch('/api/projects'),d=await r.json();pl.innerHTML='';d.forEach(p=>{const c=document.createElement('div');c.className='card';c.innerHTML=`<h3>${p.title}</h3><p>${p.techStack.join(', ')}</p><a href="${p.githubLink}">Repo</a><p>CGPA: ${p.cgpa}</p>`;pl.appendChild(c);});};
f.addEventListener('submit',async e=>{e.preventDefault();if(!gl.value.startsWith('https://github.com/'))return alert('Invalid URL');const t=Array.from(checks).filter(c=>c.checked).map(c=>c.value);if(!t.length)return alert('Select tech');await fetch('/api/projects',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:ti.value,techStack:t,githubLink:gl.value,cgpa:parseFloat(cg.value)})});f.reset();upd();load();});
load();
