// Header, footer, barra laterale e pager sono generati qui, una volta sola
const argomenti=[["spid-cie.html","SPID e CIE"],["social.html","Identità e social network"],["privacy.html","Privacy e dati personali"],["furto-identita.html","Furto di identità digitale"],["reputazione.html","Reputazione e impronta digitale"],["sicurezza.html","Sicurezza dell'identità digitale"]];
const corrente=location.pathname.split("/").pop()||"index.html";
const inArg=argomenti.some(a=>a[0]===corrente);
const link=(u,t,cls="")=>`<a href="${u}" class="${cls}${u===corrente?" on":""}"${u===corrente?' aria-current="page"':""}>${t}</a>`;
const h=document.getElementById("site-header");
if(h){
  h.innerHTML=`<div class="strip">Educazione Civica e TPSIT · Classe 4Bi</div>
  <header class="top"><div class="bar"><a class="logo" href="index.html">Chi sei <span>online?</span></a>
  <button id="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Navigazione principale">${link("index.html","Home")}
  <div class="dd"><button class="dd-btn${inArg?" on":""}" id="dd-btn" aria-expanded="false" aria-controls="dd-menu">Argomenti ▾</button>
  <div class="dd-menu" id="dd-menu">${argomenti.map(a=>link(a[0],a[1])).join("")}</div></div>
  ${link("quiz.html","Quiz")}${link("fonti.html","Fonti")}</nav></div></header>`;
  const b=document.getElementById("menu-btn"),n=document.getElementById("nav"),d=h.querySelector(".dd"),db=document.getElementById("dd-btn");
  b.onclick=()=>{const o=n.classList.toggle("open");b.setAttribute("aria-expanded",o);};
  db.onclick=e=>{e.stopPropagation();const o=d.classList.toggle("open");db.setAttribute("aria-expanded",o);};
  const chiudi=()=>{d.classList.remove("open");db.setAttribute("aria-expanded",false);};
  document.addEventListener("click",chiudi);
  document.addEventListener("keydown",e=>{if(e.key==="Escape")chiudi();});
}
const f=document.getElementById("site-footer");
if(f)f.innerHTML=`<footer><div class="foot"><div><strong>Chi sei online?</strong><p>Progetto scolastico sull'identità digitale. Questo sito non raccoglie dati personali.</p></div><div><strong>Argomenti</strong>${argomenti.map(a=>`<a href="${a[0]}">${a[1]}</a>`).join("")}</div></div></footer>`;
const s=document.getElementById("side");
if(s)s.innerHTML=`<strong>Argomenti</strong>${argomenti.map(a=>link(a[0],a[1])).join("")}`;
const pg=document.getElementById("pager");
if(pg){
  const i=argomenti.findIndex(a=>a[0]===corrente);
  pg.innerHTML=(i>0?`<a href="${argomenti[i-1][0]}"><small>Precedente</small>${argomenti[i-1][1]}</a>`:"<span></span>")+
    (i<argomenti.length-1?`<a href="${argomenti[i+1][0]}"><small>Successivo</small>${argomenti[i+1][1]}</a>`:`<a href="quiz.html"><small>Ora tocca a te</small>Fai il quiz</a>`);
}

// Scenario
const scen=document.getElementById("scenario");
if(scen){
  const out=document.getElementById("scen-out");
  scen.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
    out.innerHTML=b.dataset.r==="si"
      ?'<span class="ok">Scelta giusta.</span> Chi truffa usa la fretta per farti sbagliare. Controllare dall\'app ufficiale è la mossa sicura.'
      :'<span class="ko">Attenzione.</span> Il link può portare a una pagina falsa che copia la tua password. Meglio non cliccare e non rispondere.';
  }));
}

// Quiz
const domande=[
 {t:"Quale password è più sicura?",o:["ciao1234","Il mio gatto dorme 14 ore al giorno!","La stessa per tutti gli account"],c:1,s:"Una frase lunga è difficile da indovinare. Ogni account deve avere la sua."},
 {t:"A cosa serve la verifica in due passaggi?",o:["A chiedere un secondo controllo oltre alla password","A cancellare i vecchi messaggi","A rendere l'app più veloce"],c:0,s:"Se qualcuno scopre la tua password, gli manca ancora il secondo codice."},
 {t:"Un amico ti chiede la password \"solo per un minuto\". Cosa fai?",o:["Gliela do, è un amico","Rifiuto: la password è personale","Gliela do e poi la cambio"],c:1,s:"Le credenziali non si prestano. Se succede un guaio, è il tuo account a pagare."},
 {t:"Che cos'è il phishing?",o:["Un virus che rompe il computer","Un messaggio falso per rubarti i dati","Un gioco online"],c:1,s:"Il messaggio finge di arrivare da un servizio vero (banca, social, ente pubblico)."},
 {t:"A che cosa servono SPID e CIE?",o:["A dimostrare chi sei per usare servizi online della pubblica amministrazione","A guadagnare follower","A scaricare giochi gratis"],c:0,s:"Sono strumenti ufficiali di identificazione online. Non servono per i social."},
 {t:"Un'app torcia chiede accesso a contatti e posizione. Che cosa fai?",o:["Accetto tutto, è gratis","Rifiuto: non servono per una torcia","Accetto e poi la cancello"],c:1,s:"Concedi solo i permessi che servono davvero al servizio."},
 {t:"Hai cancellato una foto dal profilo. È sparita per sempre?",o:["Sì, sempre","No, qualcuno potrebbe averla già salvata","Sì, se la cancelli di notte"],c:1,s:"Screenshot e copie restano. Per questo si pensa prima di pubblicare."}
];
const quiz=document.getElementById("quiz");
if(quiz){
  let i=0,punti=0;
  const mostra=()=>{
    if(i>=domande.length){
      const m=punti>=5?"Ottimo, sai proteggerti bene!":punti>=3?"Buone basi, ripassa i consigli.":"Rileggi la pagina Pro e contro e riprova.";
      quiz.innerHTML=`<h2>Risultato: ${punti} su ${domande.length}</h2><p>${m}</p><button class="btn" id="again">Rifai il quiz</button>`;
      document.getElementById("again").onclick=()=>{i=0;punti=0;mostra();};
      return;
    }
    const d=domande[i];
    quiz.innerHTML=`<div class="prog"><i style="width:${i/domande.length*100}%"></i></div><p>Domanda ${i+1} di ${domande.length}</p><h2>${d.t}</h2><div class="opt"></div>`;
    const box=quiz.querySelector(".opt");
    d.o.forEach((txt,k)=>{
      const b=document.createElement("button");b.textContent=txt;
      b.onclick=()=>{
        const ok=k===d.c;if(ok)punti++;
        box.querySelectorAll("button").forEach(x=>x.disabled=true);
        b.style.borderColor=ok?"var(--ok)":"var(--ko)";
        const p=document.createElement("p");
        p.innerHTML=`<span class="${ok?"ok":"ko"}">${ok?"Esatto!":"Non proprio."}</span> ${d.s}`;
        const n=document.createElement("button");n.className="btn";n.style.width="auto";
        n.textContent=i<domande.length-1?"Avanti":"Vedi il risultato";
        n.onclick=()=>{i++;mostra();};
        quiz.append(p,n);
      };
      box.append(b);
    });
  };
  mostra();
}

// Checklist
const lista=document.getElementById("checklist");
if(lista){
  const voci=["Uso una password diversa per ogni account","Ho attivato la verifica in due passaggi","Il mio profilo social è privato","Non clicco sui link che mettono fretta","Non do mai password o codici a nessuno","So a chi chiedere aiuto se mi rubano l'account"];
  voci.forEach((v,k)=>{const li=document.createElement("li");li.innerHTML=`<label><input type="checkbox"> ${v}</label>`;lista.append(li);});
  const out=document.getElementById("check-out"),bar=document.querySelector(".meter i");
  lista.addEventListener("change",()=>{
    const n=lista.querySelectorAll("input:checked").length;
    bar.style.width=n/voci.length*100+"%";
    out.textContent=`Buone abitudini attive: ${n} su ${voci.length}.`;
  });
}
