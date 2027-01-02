(() => {
  const cfg=window.ANISI_CONFIG||{}; let added=false;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  async function call(action, file){
    const sb=window.ANISI?.sb;if(!sb)throw Error('Supabase client পাওয়া যায়নি');
    const {data:{session}}=await sb.auth.getSession();if(!session?.access_token)throw Error('Admin session পাওয়া যায়নি; আবার লগইন করুন');
    let body,headers={Authorization:`Bearer ${session.access_token}`};
    if(file){body=new FormData();body.append('action','upload');body.append('file',file);}else {headers['Content-Type']='application/json';body=JSON.stringify({action});}
    const r=await fetch(cfg.GOOGLE_DRIVE_FUNCTION,{method:'POST',headers,body});const d=await r.json().catch(()=>({}));if(!r.ok||d.error)throw Error(d.error||`Drive request failed (${r.status})`);return d;
  }
  function install(){const root=document.querySelector('#adminApp'),side=root?.querySelector('.admin-sidebar');if(!side||added)return;added=true;
    const b=document.createElement('button');b.textContent='Google Drive';b.dataset.driveAdmin='1';side.insertBefore(b,side.querySelector('#logoutBtn'));
    b.onclick=()=>{side.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');const c=root.querySelector('#adminContent');c.innerHTML=`<h2>Google Drive Library</h2><p>আপনার সংযুক্ত Google Drive-এ ফাইল আপলোড করুন।</p><div class="drive-panel"><button class="btn primary" id="driveConnect">Connect / Reconnect Google Drive</button><button class="btn primary" id="driveList">Refresh Drive files</button><form id="driveUpload" class="admin-form"><label class="span2">ফাইল নির্বাচন করুন<input type="file" name="file" required></label><button class="btn primary span2">Upload to Drive</button></form><p id="driveStatus" role="status"></p><div id="driveResult"></div><small>Drive-এ আপলোড করা ফাইলের নাম, ID ও লিংক এখানে দেখানো হবে।</small></div>`;
      const status=c.querySelector('#driveStatus'),result=c.querySelector('#driveResult');
      c.querySelector('#driveConnect').onclick=async()=>{try{status.textContent='Google authorization প্রস্তুত হচ্ছে…';const d=await call('connect');if(d.url)location.href=d.url;else status.textContent='Authorization URL পাওয়া যায়নি';}catch(e){status.textContent=e.message}};
      c.querySelector('#driveList').onclick=async()=>{try{status.textContent='Loading Drive files…';const d=await call('list');const files=d.files||[];result.innerHTML=files.length?files.map(x=>`<p><b>${esc(x.name)}</b> <a href="${esc(x.webViewLink||'#')}" target="_blank" rel="noopener">Open</a><br><small>${esc(x.mimeType||'')} · ${esc(x.id)}</small></p>`).join(''):'<p>No files returned.</p>';status.textContent=`${files.length} file(s) loaded`;}catch(e){status.textContent=e.message}};
      c.querySelector('#driveUpload').onsubmit=async e=>{e.preventDefault();const file=e.target.elements.file.files[0];if(!file)return;try{status.textContent='Uploading…';const d=await call('upload',file);status.textContent='Upload complete';result.innerHTML=`<p><b>${esc(d.name||file.name)}</b><br><a href="${esc(d.webViewLink||'#')}" target="_blank" rel="noopener">Open in Google Drive</a><br><small>File ID: ${esc(d.id||'')}</small></p>`;}catch(err){status.textContent=err.message}};
    };
  }
  const mo=new MutationObserver(install);mo.observe(document.documentElement,{childList:true,subtree:true});install();
})();