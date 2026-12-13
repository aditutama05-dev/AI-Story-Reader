/* Novelith AI app navigation and layout. Existing app controls/IDs stay intact. */
(()=> {
 const init=()=>{
  const root=document.getElementById("main-content");
  if(!root||document.querySelector(".app-shell"))return;
  const sections={
   library:document.getElementById("library-section"),
   settings:document.querySelector('[aria-labelledby="accessibility-heading"]'),
   import:document.querySelector('[aria-labelledby="import-heading"]'),
   ocr:document.querySelector('[aria-labelledby="comic-heading"]'),
   editor:document.querySelector('[aria-labelledby="editor-heading"]'),
   result:document.querySelector('[aria-labelledby="result-heading"]')
  };
  if(Object.values(sections).some(node=>!node))return;
  const shell=document.createElement("div");shell.className="app-shell";
  const sidebar=document.createElement("aside");sidebar.className="app-sidebar";
  sidebar.innerHTML='<div class="app-brand"><img class="app-brand-logo" src="./novelith-logo.svg" alt="NovelITH AI"></div><nav class="app-nav" aria-label="Navigasi utama"></nav><div class="sidebar-bottom"><div class="theme-switch"><span>☾</span><input type="checkbox" id="themeSwitch" aria-label="Mode gelap" checked></div><span>v1.0.0</span></div>';
  const nav=sidebar.querySelector(".app-nav");
  const workspace=document.createElement("div");workspace.className="workspace";
  const topbar=document.createElement("header");topbar.className="topbar";
  topbar.innerHTML='<div class="topbar-search"><span class="search-symbol">⌕</span><input id="globalSearch" type="search" placeholder="Cari novel, manga, atau komik..." aria-label="Cari cerita"></div><div class="topbar-spacer"></div><span class="topbar-icon" aria-hidden="true">♧</span><div class="avatar" aria-label="Profil">✦</div>';
  const pageRoot=document.createElement("div");pageRoot.className="page-root";
  const addView=(id)=>{const view=document.createElement("section");view.className="app-view";view.id="view-"+id;pageRoot.append(view);return view};
  const home=addView("home");
  const library=addView("library");
  const importing=addView("import");
  const ocr=addView("ocr");
  const reading=addView("reading");
  const settings=addView("settings");
  const hero=document.createElement("section");hero.className="hero-panel";
  hero.innerHTML='<div class="hero-copy"><h1>Selamat Datang di<br>Novelith AI</h1><p>Ubah novel, manga, dan komik menjadi pengalaman membaca dan mendengar yang lebih seru.</p><button type="button" id="heroImport">⇩ &nbsp; Impor Cerita &nbsp; ›</button></div><div class="hero-art" aria-hidden="true">✧</div>';
  home.append(hero);
  const stats=document.createElement("div");stats.className="stats-grid";
  stats.innerHTML='<div class="stat-card"><span class="stat-icon">📖</span><span class="stat-value" id="statStories">0</span><span class="stat-label">Seri</span></div><div class="stat-card"><span class="stat-icon">🔖</span><span class="stat-value" id="statChapters">0</span><span class="stat-label">Chapter</span></div><div class="stat-card"><span class="stat-icon">🎧</span><span class="stat-value" id="statAudio">0</span><span class="stat-label">Narasi Tersimpan</span></div><div class="stat-card"><span class="stat-icon">▦</span><span class="stat-value" id="statArcs">0</span><span class="stat-label">Arc</span></div>';
  home.append(stats);
  const columns=document.createElement("div");columns.className="dashboard-columns";
  const recent=document.createElement("section");recent.className="dashboard-card";recent.innerHTML='<h2>◷ &nbsp; Mulai Membaca</h2><p class="section-intro">Buka cerita dari perpustakaan untuk melanjutkan membaca. Progres akan ditampilkan setelah data progres tersedia.</p><button type="button" class="secondary" id="openLibraryFromHome">Buka Perpustakaan ›</button>';
  const activity=document.createElement("section");activity.className="dashboard-card";activity.innerHTML='<h2>Data Perpustakaan</h2><p class="section-intro">Cerita dan chapter disimpan secara lokal di perangkat ini melalui IndexedDB.</p><button type="button" class="secondary" id="openImportFromHome">Impor Cerita ›</button>';
  columns.append(recent,activity);home.append(columns);
  const navItems=[["home","⌂","Beranda"],["library","▦","Perpustakaan"],["import","⇧","Impor"],["ocr","▧","OCR"],["reading","♫","Narasi"],["tts","♫","TTS"],["settings","⚙","Pengaturan"]];
  const views={home,library,import:importing,ocr,reading,settings};
  navItems.forEach(([id,icon,label])=>{
   const button=document.createElement("button");button.type="button";button.dataset.view=id;button.innerHTML='<span class="nav-icon">'+icon+'</span><span>'+label+'</span>';
   button.addEventListener("click",()=>activate(id));nav.append(button);
  });
  library.append(sections.library);
  importing.append(sections.import);
  ocr.append(sections.ocr);
  reading.append(sections.editor,sections.result);
  settings.append(sections.settings);
  const status=sections.editor.querySelector("#status");
  const statusCard=document.createElement("div");statusCard.className="dashboard-card";statusCard.style.marginTop="14px";
  const statusTitle=document.createElement("h2");statusTitle.textContent="Status layanan";statusCard.append(statusTitle);
  const apiStatus=document.getElementById("apiConnectionStatus");
  if(apiStatus){
   const statusMirror=apiStatus.cloneNode(true);
   statusMirror.removeAttribute("id");
   statusMirror.setAttribute("aria-live","off");
   statusCard.append(statusMirror);
   new MutationObserver(()=>{
    statusMirror.textContent=apiStatus.textContent;
    statusMirror.className=apiStatus.className;
   }).observe(apiStatus,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class"]});
  }
  home.append(statusCard);
  root.replaceChildren();
  root.append(pageRoot);
  workspace.append(topbar,root);shell.append(sidebar,workspace);document.body.insertBefore(shell,document.body.firstChild);
  document.getElementById("heroImport").addEventListener("click",()=>activate("import"));
  document.getElementById("openLibraryFromHome")?.addEventListener("click",()=>activate("library"));
  document.getElementById("openImportFromHome")?.addEventListener("click",()=>activate("import"));
  const search=document.getElementById("globalSearch");
  const searchFeedback=document.createElement("p");
  searchFeedback.id="globalSearchFeedback";
  searchFeedback.className="search-feedback";
  searchFeedback.setAttribute("role","status");
  searchFeedback.setAttribute("aria-live","polite");
  topbar.insertAdjacentElement("afterend",searchFeedback);
  search.addEventListener("keydown",event=>{
   if(event.key==="Escape"&&search.value){
    search.value="";
    search.dispatchEvent(new Event("input",{bubbles:true}));
    search.focus();
   }
  });
  search.addEventListener("input",()=>{
   const q=search.value.trim().toLocaleLowerCase("id");
   const tree=document.getElementById("libraryTree");
   if(!tree)return;
   if(!q){
    tree.querySelectorAll("[data-search-hidden]").forEach(node=>{
     node.hidden=false;
     node.removeAttribute("data-search-hidden");
    });
    searchFeedback.textContent="";
    return;
   }
   activate("library");
   let matchedChapters=0;
   let matchedSeries=0;
   const setVisible=(node,visible)=>{
    node.hidden=!visible;
    if(visible)node.removeAttribute("data-search-hidden");
    else node.setAttribute("data-search-hidden","true");
   };
   tree.querySelectorAll(".library-series").forEach(series=>{
    const seriesTitle=series.querySelector(":scope > summary")?.textContent.toLocaleLowerCase("id")||"";
    const seriesMatch=seriesTitle.includes(q);
    let seriesHasMatch=seriesMatch;
    series.querySelectorAll(".library-arc").forEach(arc=>{
     const arcTitle=arc.querySelector(":scope > summary")?.textContent.toLocaleLowerCase("id")||"";
     const arcMatch=seriesMatch||arcTitle.includes(q);
     let arcHasMatch=arcMatch;
     arc.querySelectorAll(".library-volume").forEach(volume=>{
      const volumeTitle=volume.querySelector(":scope > strong")?.textContent.toLocaleLowerCase("id")||"";
      const volumeMatch=arcMatch||volumeTitle.includes(q);
      let volumeHasMatch=volumeMatch;
      volume.querySelectorAll(".library-chapter").forEach(chapter=>{
       const chapterMatch=volumeMatch||chapter.textContent.toLocaleLowerCase("id").includes(q);
       setVisible(chapter,chapterMatch);
       if(chapterMatch)matchedChapters++;
       volumeHasMatch=volumeHasMatch||chapterMatch;
      });
      setVisible(volume,volumeHasMatch);
      arcHasMatch=arcHasMatch||volumeHasMatch;
     });
     setVisible(arc,arcHasMatch);
     if(arcHasMatch)arc.open=true;
     seriesHasMatch=seriesHasMatch||arcHasMatch;
    });
    setVisible(series,seriesHasMatch);
    if(seriesHasMatch){series.open=true;matchedSeries++;}
   });
   searchFeedback.textContent=matchedChapters
    ? matchedChapters+" chapter ditemukan dalam "+matchedSeries+" seri."
    : "Tidak ada chapter yang cocok. Periksa ejaan atau hapus kata pencarian.";
  });
  const themeSwitch=document.getElementById("themeSwitch");
  let savedTheme="dark";try{savedTheme=localStorage.getItem("novelith-theme")||"dark"}catch(error){}
  themeSwitch.checked=savedTheme!=="light";document.body.classList.toggle("light-mode",savedTheme==="light");
  themeSwitch.addEventListener("change",event=>{const theme=event.target.checked?"dark":"light";document.body.classList.toggle("light-mode",theme==="light");try{localStorage.setItem("novelith-theme",theme)}catch(error){}});
  document.querySelectorAll("#result-heading").forEach(node=>{const mp3=node.querySelector("#mp3-heading");if(mp3)mp3.id="mp3-heading"});
  const ttsButton=nav.querySelector('[data-view="tts"]');
  ttsButton.addEventListener("click",()=>{activate("reading");document.getElementById("mp3-heading")?.scrollIntoView({behavior:"smooth",block:"start"})});
  function activate(id){
   const viewId=id==="tts"?"reading":id;
   Object.entries(views).forEach(([key,view])=>view.classList.toggle("is-active",key===viewId));
   nav.querySelectorAll("button").forEach(button=>{if(button.dataset.view===id)button.setAttribute("aria-current","page");else button.removeAttribute("aria-current")});
   if(id==="tts")ttsButton.setAttribute("aria-current","page");
   window.scrollTo({top:0,behavior:document.body.classList.contains("reduce-motion")?"auto":"smooth"});
   try{sessionStorage.setItem("novelith-active-view",id)}catch(error){}
  }
  window.novelithNavigate=activate;
  const initial=(()=>{try{return sessionStorage.getItem("novelith-active-view")||"home"}catch(error){return"home"}})();
  activate(initial==="tts"?"tts":views[initial]?initial:"home");
  const updateStats=()=>{
   const tree=document.getElementById("libraryTree");if(!tree)return;
   if(search.value.trim())search.dispatchEvent(new Event("input",{bubbles:true}));
   const series=tree.querySelectorAll(".library-series");
   const chapters=tree.querySelectorAll(".library-chapter");
   const arcs=tree.querySelectorAll(".library-arc");
   document.getElementById("statStories").textContent=String(series.length);
   document.getElementById("statChapters").textContent=String(chapters.length);
   document.getElementById("statAudio").textContent=String(Array.from(tree.querySelectorAll(".library-chapter")).filter(row=>Array.from(row.querySelectorAll("button")).some(button=>button.textContent==="Buka narasi"&&!button.disabled)).length);
   document.getElementById("statArcs").textContent=String(arcs.length);
  };
  const observer=new MutationObserver(updateStats);observer.observe(document.getElementById("libraryTree"),{childList:true,subtree:true});
  updateStats();
  const title=document.getElementById("title");
  document.getElementById("go")?.addEventListener("click",()=>{activate("reading")});
  document.getElementById("importUrl")?.addEventListener("click",()=>activate("import"));
  document.getElementById("importFile")?.addEventListener("click",()=>activate("import"));
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();