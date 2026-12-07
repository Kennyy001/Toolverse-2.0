import React, { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowDownUp, ArrowRight, ArrowUpRight, BarChart3, BookOpen, Calculator,
  Check, ChevronDown, Clock3, Code2, Command, Copy, FileImage, FileText, Filter,
  Grid2X2, Heart, History, Home, Image, Keyboard, LayoutDashboard, Link2, Lock,
  Menu, Moon, QrCode, Search, Settings, ShieldCheck, Sparkles, Star, Sun, Type,
  WandSparkles, X, Zap
} from "lucide-react";

const toolData = [
  {id:"word-counter",name:"Word Counter",category:"Text",desc:"Count words, characters, sentences and reading time.",icon:Type,tag:"Popular"},
  {id:"case-converter",name:"Case Converter",category:"Text",desc:"Convert text to upper, lower, title or sentence case.",icon:ArrowDownUp},
  {id:"remove-duplicates",name:"Remove Duplicate Lines",category:"Text",desc:"Clean a list by removing repeated lines.",icon:Filter},
  {id:"text-reverser",name:"Text Reverser",category:"Text",desc:"Reverse text or the order of words.",icon:ArrowDownUp},
  {id:"json-formatter",name:"JSON Formatter",category:"Developer",desc:"Validate, format and minify JSON data.",icon:Code2,tag:"Popular"},
  {id:"base64",name:"Base64 Encoder / Decoder",category:"Developer",desc:"Encode text to Base64 or decode it back.",icon:Code2},
  {id:"url-encoder",name:"URL Encoder / Decoder",category:"Developer",desc:"Safely encode or decode URL components.",icon:Link2},
  {id:"uuid",name:"UUID Generator",category:"Developer",desc:"Generate random UUID identifiers.",icon:Command},
  {id:"password",name:"Password Generator",category:"Generator",desc:"Create strong random passwords.",icon:Lock,tag:"Popular"},
  {id:"qr",name:"QR Code Generator",category:"Generator",desc:"Create a QR code for a URL or text.",icon:QrCode},
  {id:"random-number",name:"Random Number",category:"Generator",desc:"Generate a random number in your chosen range.",icon:Zap},
  {id:"percentage",name:"Percentage Calculator",category:"Calculators",desc:"Calculate percentages and percentage changes.",icon:Calculator},
  {id:"discount",name:"Discount Calculator",category:"Calculators",desc:"Calculate sale price and total savings.",icon:Calculator},
  {id:"emi",name:"EMI Calculator",category:"Calculators",desc:"Estimate monthly loan payments and interest.",icon:BarChart3},
  {id:"age",name:"Age Calculator",category:"Calculators",desc:"Calculate age from your date of birth.",icon:Clock3},
  {id:"image-compress",name:"Image Compressor",category:"Images",desc:"Compress an image in your browser.",icon:FileImage},
  {id:"image-resize",name:"Image Resizer",category:"Images",desc:"Resize an image and download the result.",icon:Image},
  {id:"color",name:"Color Converter",category:"Design",desc:"Convert HEX colors to RGB and vice versa.",icon:WandSparkles},
  {id:"unit",name:"Unit Converter",category:"Calculators",desc:"Convert common length, weight and temperature units.",icon:ArrowDownUp},
  {id:"lorem",name:"Lorem Ipsum Generator",category:"Text",desc:"Generate placeholder text for designs.",icon:FileText}
];
const categories = ["All Tools","Text","Developer","Generator","Calculators","Images","Design"];
const iconMap = { "All Tools":Grid2X2, Text:Type, Developer:Code2, Generator:Sparkles, Calculators:Calculator, Images:Image, Design:WandSparkles };
const readStore = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };

function App(){
  const [page,setPage] = useState("Overview");
  const [category,setCategory] = useState("All Tools");
  const [query,setQuery] = useState("");
  const [activeTool,setActiveTool] = useState(null);
  const [favorites,setFavorites] = useState(()=>readStore("tv-favorites",[]));
  const [history,setHistory] = useState(()=>readStore("tv-history",[]));
  const [theme,setTheme] = useState(()=>readStore("tv-theme","dark"));
  const [mobileOpen,setMobileOpen] = useState(false);
  const [toast,setToast] = useState("");
  const [showAll,setShowAll] = useState(false);
  useEffect(()=>localStorage.setItem("tv-favorites",JSON.stringify(favorites)),[favorites]);
  useEffect(()=>localStorage.setItem("tv-history",JSON.stringify(history)),[history]);
  useEffect(()=>localStorage.setItem("tv-theme",JSON.stringify(theme)),[theme]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(""),2400);return()=>clearTimeout(t)},[toast]);
  const filtered = useMemo(()=>toolData.filter(t=>(category==="All Tools"||t.category===category)&&`${t.name} ${t.desc} ${t.category}`.toLowerCase().includes(query.toLowerCase())),[category,query]);
  const openTool = t => {setActiveTool(t);setHistory(h=>[t.id,...h.filter(x=>x!==t.id)].slice(0,8));setPage("All Tools");};
  const toggleFav = id => setFavorites(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id]);
  const go = p => {setPage(p);setActiveTool(null);setMobileOpen(false);if(p==="All Tools")setCategory("All Tools");};
  const nav = [
    {label:"WORKSPACE",items:[["Overview",LayoutDashboard],["All Tools",Grid2X2],["Favorites",Heart],["History",History]]},
    {label:"COMMUNITY",items:[["About Developer",Sparkles],["Support Toolverse",Heart]]},
    {label:"PREFERENCES",items:[["Settings",Settings]]}
  ];
  const toolList = page==="Favorites" ? toolData.filter(t=>favorites.includes(t.id)) : page==="History" ? history.map(id=>toolData.find(t=>t.id===id)).filter(Boolean) : filtered;
  const title = activeTool ? activeTool.name : page;
  return <div className={`app ${theme}`}>
    <aside className={`sidebar ${mobileOpen?"open":""}`}>
      <div className="brand"><div className="brand-mark"><Sparkles size={21}/></div><div><b>Toolverse</b><span>YOUR DIGITAL TOOLKIT</span></div><button className="icon-btn close-mobile" onClick={()=>setMobileOpen(false)}><X/></button></div>
      <button className="workspace-switch"><div className="workspace-avatar">T</div><div><b>Personal workspace</b><small>Free access</small></div><ChevronDown size={15}/></button>
      {nav.map(group=><div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(([label,Icon])=><button key={label} className={`nav-item ${page===label&&!activeTool?"selected":""}`} onClick={()=>go(label)}><Icon size={17}/><span>{label}</span>{label==="Favorites"&&favorites.length>0&&<em>{favorites.length}</em>}</button>)}</div>)}
      <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon"><Zap size={16}/></div><b>Tools for every task</b><p>Fast, simple and free utilities — right in your browser.</p><span className="free-pill">100% FREE CORE TOOLS</span></div><div className="profile-row"><div className="profile-avatar">G</div><div><b>Guest user</b><small>Local workspace</small></div><button className="icon-btn" onClick={()=>go("Settings")}><Settings size={16}/></button></div></div>
    </aside>
    {mobileOpen&&<div className="scrim" onClick={()=>setMobileOpen(false)}/>}
    <main className="main">
      <header className="topbar"><button className="icon-btn menu-btn" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="breadcrumbs">Workspace <span>/</span> <b>{title}</b></div><div className="top-actions"><div className="global-search"><Search size={16}/><input value={query} onChange={e=>{setQuery(e.target.value);if(page!=="All Tools")setPage("All Tools");setActiveTool(null)}} placeholder="Search tools..."/><kbd>⌘ K</kbd></div><button className="icon-btn" title="Toggle theme" onClick={()=>setTheme(t=>t==="dark"?"light":"dark")}>{theme==="dark"?<Sun size={18}/>:<Moon size={18}/>}</button><div className="top-avatar">G</div></div></header>
      <div className="content">
        {activeTool ? <ToolView tool={activeTool} onBack={()=>setActiveTool(null)} onToast={setToast}/> :
          page==="Overview" ? <Overview query={query} setQuery={setQuery} openTool={openTool} favorites={favorites} history={history} go={go} toggleFav={toggleFav}/> :
          page==="Settings" ? <SettingsView theme={theme} setTheme={setTheme} onToast={setToast}/> :
          page==="About Developer" ? <DeveloperPage/> :
          page==="Support Toolverse" ? <SupportPage/> :
          <ToolLibrary page={page} category={category} setCategory={setCategory} query={query} setQuery={setQuery} tools={toolList} openTool={openTool} favorites={favorites} toggleFav={toggleFav}/>}
      </div>
      <footer className="footer"><span>© 2026 Toolverse</span><span>Made for everyday productivity <span className="heart">♥</span></span><span>Free core tools · Privacy-first</span></footer>
    </main>
    {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
  </div>
}

function Overview({query,setQuery,openTool,favorites,history,go,toggleFav}){
  const popular=toolData.filter(t=>t.tag==="Popular");
  const recent=history.map(id=>toolData.find(t=>t.id===id)).filter(Boolean).slice(0,4);
  return <><section className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> YOUR PRODUCTIVITY SPACE</div><h1>Good to see you <span className="gradient-text">again.</span></h1><p className="muted">A universe of useful tools, all in one place. What are we working on today?</p></div><div className="date-chip"><Sparkles size={15}/> Your workspace, simplified</div></section>
    <section className="hero-panel"><div className="hero-glow"/><div className="hero-copy"><div className="hero-tag"><Zap size={13}/> THE TOOLVERSE EXPERIENCE</div><h2>Less busywork.<br/><span>More brilliant work.</span></h2><p>Discover simple, powerful utilities designed to make your everyday digital tasks easier.</p><button className="primary-btn" onClick={()=>go("All Tools")}>Explore all tools <ArrowRight size={16}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orb-core"><Sparkles size={39}/></div><div className="float-icon f1"><FileText/></div><div className="float-icon f2"><Code2/></div><div className="float-icon f3"><QrCode/></div><div className="float-icon f4"><Calculator/></div></div></section>
    <div className="stats-grid"><Stat icon={Grid2X2} label="Available tools" value={toolData.length} note="Ready to use"/><Stat icon={Heart} label="Your favorites" value={favorites.length} note="Saved for later"/><Stat icon={Activity} label="Recently used" value={history.length} note="On this device"/><Stat icon={ShieldCheck} label="Privacy first" value="100%" note="Browser-based tools"/></div>
    <section className="section-block"><div className="section-heading"><div><div className="eyebrow">GET STARTED</div><h3>Explore categories</h3></div><button className="text-btn" onClick={()=>go("All Tools")}>View all tools <ArrowUpRight size={15}/></button></div><div className="category-grid">{categories.slice(1).map((c,i)=>{const I=iconMap[c];return <button className="category-card" key={c} onClick={()=>{go("All Tools");}}><div className={`category-icon ci-${i}`}><I size={20}/></div><div><b>{c}</b><small>{toolData.filter(t=>t.category===c).length} tools</small></div><ArrowUpRight size={15} className="cat-arrow"/></button>})}</div></section>
    <section className="section-block"><div className="section-heading"><div><div className="eyebrow">MOST USED</div><h3>Popular tools</h3></div><button className="text-btn" onClick={()=>go("All Tools")}>Browse library <ArrowRight size={15}/></button></div><div className="tool-grid">{popular.map(t=><ToolCard key={t.id} tool={t} onOpen={openTool} favorite={favorites.includes(t.id)} onFavorite={toggleFav}/>)}</div></section>
    {recent.length>0&&<section className="section-block"><div className="section-heading"><div><div className="eyebrow">PICK UP WHERE YOU LEFT OFF</div><h3>Recently used</h3></div><button className="text-btn" onClick={()=>go("History")}>See history <ArrowRight size={15}/></button></div><div className="tool-grid">{recent.map(t=><ToolCard key={t.id} tool={t} onOpen={openTool} favorite={favorites.includes(t.id)} onFavorite={toggleFav}/>)}</div></section>}
  </>
}
function Stat({icon:Icon,label,value,note}){return <div className="stat-card"><div className="stat-top"><span>{label}</span><div className="stat-icon"><Icon size={17}/></div></div><div className="stat-value">{value}</div><div className="stat-note"><span className="tiny-dot"/> {note}</div></div>}
function ToolCard({tool,onOpen,favorite,onFavorite}){const I=tool.icon;return <div className="tool-card"><button className="tool-card-main" onClick={()=>onOpen(tool)}><div className="tool-icon"><I size={19}/></div><div className="tool-card-title">{tool.name}{tool.tag&&<span className="popular-label">{tool.tag}</span>}</div><p>{tool.desc}</p></button><div className="tool-card-foot"><span>{tool.category}</span><button className={`favorite-btn ${favorite?"favorited":""}`} onClick={()=>onFavorite(tool.id)} title="Toggle favorite"><Heart size={16} fill={favorite?"currentColor":"none"}/></button></div></div>}
function ToolLibrary({page,category,setCategory,query,setQuery,tools,openTool,favorites,toggleFav}){return <><div className="page-heading"><div><div className="eyebrow">TOOLVERSE LIBRARY</div><h1>{page==="Favorites"?"Your favorites":page==="History"?"Recently used":"Explore all tools"}</h1><p className="muted">{page==="Favorites"?"Your personal collection of go-to tools.":page==="History"?"Tools you've opened recently on this device.":"Find the right tool for any task, all in one place."}</p></div><div className="result-count">{tools.length} {tools.length===1?"tool":"tools"}</div></div>
  {page==="All Tools"&&<div className="library-controls"><div className="library-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name, category or keyword..."/></div><div className="filter-chips">{categories.map(c=><button key={c} className={`filter-chip ${category===c?"active":""}`} onClick={()=>setCategory(c)}>{c}</button>)}</div></div>}
  {tools.length?<div className="tool-grid library-grid">{tools.map(t=><ToolCard key={t.id} tool={t} onOpen={openTool} favorite={favorites.includes(t.id)} onFavorite={toggleFav}/>)}</div>:<div className="empty-state"><div className="empty-icon"><Search/></div><h3>Nothing here just yet</h3><p>Try another search or save a tool to your favorites.</p></div>}</>}

function DeveloperPage(){
  const [photoFailed,setPhotoFailed]=useState(false);
  return <><div className="page-heading"><div><div className="eyebrow">THE PERSON BEHIND THE PROJECT</div><h1>About the Developer</h1><p className="muted">Meet the creator of Toolverse.</p></div><span className="result-count">Independent project</span></div>
    <section className="developer-card"><div className="developer-photo-wrap">{!photoFailed?<img src="/developer-photo.png" alt="Samrat Mahapatra" onError={()=>setPhotoFailed(true)}/>:<div className="developer-initials">SM</div>}</div><div className="developer-copy"><div className="hero-tag"><Sparkles size={13}/> DEVELOPER PROFILE</div><h2>Samrat <span className="gradient-text">Mahapatra</span></h2><p>Hi, I’m Samrat Mahapatra, the developer behind Toolverse. I created Toolverse with one simple goal: to bring useful, easy-to-use online tools together in one place.</p><p>I believe powerful tools should be simple, fast, and accessible to everyone. This independent project is driven by my interest in technology, creativity, and making everyday digital tasks easier.</p><div className="developer-tags"><span>Technology</span><span>Creativity</span><span>Building for everyone</span></div></div></section>
    <div className="notice"><ShieldCheck size={18}/><div><b>Built with a simple mission</b><p>Make everyday digital tasks easier with practical tools that are accessible to everyone. Toolverse keeps its essential tools free to use.</p></div></div></>
}

function SupportPage(){
  const [qrFailed,setQrFailed]=useState(false);
  return <><div className="page-heading"><div><div className="eyebrow">COMMUNITY SUPPORT</div><h1>Support Toolverse</h1><p className="muted">Help this independent project grow and stay accessible.</p></div><span className="result-count">100% voluntary</span></div>
    <section className="support-hero"><div className="support-glow"/><div className="support-copy"><div className="hero-tag"><Heart size={13}/> THANK YOU FOR BEING HERE</div><h2>Enjoying <span className="gradient-text">Toolverse?</span></h2><p>Toolverse is built to make useful online tools accessible to everyone. If it has helped you, you can support its continued development with a voluntary contribution.</p><div className="support-points"><span><Check size={15}/> No subscription</span><span><Check size={15}/> No locked essential tools</span><span><Check size={15}/> Every contribution is optional</span></div></div><div className="support-heart"><Heart size={58}/><span>THANK YOU</span></div></section>
    <div className="support-grid"><article className="support-option"><div className="support-option-icon"><CoffeeIcon/></div><h3>Buy me a coffee</h3><p>Send a small thank-you to support the time and effort behind Toolverse.</p><span className="support-label">ONE-TIME SUPPORT</span></article><article className="support-option"><div className="support-option-icon"><Heart size={22}/></div><h3>Make a donation</h3><p>Contribute any amount you feel comfortable with. There is no fixed amount or obligation.</p><span className="support-label">YOUR CHOICE</span></article></div>
    <section className="upi-panel"><div className="upi-copy"><div className="eyebrow">PHONEPE · UPI</div><h2>Scan &amp; Pay</h2><p>Open your UPI app, scan the QR code, and enter the amount you choose. Please verify the recipient name in your payment app before confirming.</p><div className="upi-note"><ShieldCheck size={16}/> Payments are processed by your UPI app. Toolverse does not collect or store payment details.</div></div><div className="upi-qr">{!qrFailed?<img src="/support-qr.png" alt="Toolverse donation UPI QR code" onError={()=>setQrFailed(true)}/>:<div className="qr-placeholder"><QrCode size={44}/><b>UPI QR code goes here</b><small>Add your PhonePe QR image as <code>public/support-qr.png</code></small></div>}<span>Scan with PhonePe or any UPI app</span></div></section>
    <p className="support-thanks">Thank you for supporting independent projects. Your support is appreciated. <Heart size={14}/></p>
  </>
}
function CoffeeIcon(){return <span className="coffee-emoji">☕</span>}

function SettingsView({theme,setTheme,onToast}){return <><div className="page-heading"><div><div className="eyebrow">PREFERENCES</div><h1>Settings</h1><p className="muted">Make Toolverse feel like your own workspace.</p></div></div><div className="settings-panel"><div className="settings-row"><div className="settings-symbol"><Moon/></div><div className="settings-copy"><b>Appearance</b><p>Choose the look that works best for you.</p></div><select value={theme} onChange={e=>setTheme(e.target.value)}><option value="dark">Dark mode</option><option value="light">Light mode</option></select></div><div className="settings-row"><div className="settings-symbol"><Heart/></div><div className="settings-copy"><b>Favorites</b><p>Your saved tools are stored locally in this browser.</p></div><span className="settings-value">Local storage</span></div><div className="settings-row"><div className="settings-symbol"><History/></div><div className="settings-copy"><b>Recent activity</b><p>Your recent tool history stays on this device.</p></div><span className="settings-value">Local storage</span></div><div className="settings-row"><div className="settings-symbol"><ShieldCheck/></div><div className="settings-copy"><b>Privacy</b><p>Core tools run in your browser. Your input is not uploaded by this demo.</p></div><span className="status-pill">On-device</span></div><div className="settings-row"><div className="settings-symbol"><Activity/></div><div className="settings-copy"><b>Clear local data</b><p>Remove saved favorites and recent activity from this browser.</p></div><button className="secondary-btn danger-btn" onClick={()=>{localStorage.removeItem("tv-favorites");localStorage.removeItem("tv-history");onToast("Local data cleared. Refresh to update the dashboard.");}}>Clear data</button></div></div><div className="notice"><ShieldCheck size={18}/><div><b>Privacy by design</b><p>This starter build does not include accounts, cloud sync or a server-side admin panel. Those require a backend integration before they can be securely enabled.</p></div></div></>}
function ToolView({tool,onBack,onToast}){const [input,setInput]=useState("");const [output,setOutput]=useState("");const [mode,setMode]=useState("upper");const [extra,setExtra]=useState({});const [file,setFile]=useState(null);const [downloadUrl,setDownloadUrl]=useState("");const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [resultLabel,setResultLabel]=useState("Result");const [qrUrl,setQrUrl]=useState("");
  useEffect(()=>{setInput("");setOutput("");setExtra({});setFile(null);setError("");setDownloadUrl("");setQrUrl("");},[tool.id]);
  const copy=async text=>{try{await navigator.clipboard.writeText(text);onToast("Copied to clipboard");}catch{onToast("Clipboard unavailable in this browser");}};
  const process=()=>{
    setError("");setOutput("");setResultLabel("Result");
    try{
      let out="";
      switch(tool.id){
        case "word-counter": {const words=input.trim()?input.trim().split(/\s+/).length:0;const chars=input.length;const sentences=(input.match(/[.!?]+/g)||[]).length;out=`Words: ${words}\nCharacters: ${chars}\nCharacters (no spaces): ${input.replace(/\s/g,"").length}\nSentences: ${sentences}\nEstimated reading time: ${Math.max(1,Math.ceil(words/200))} min`;break;}
        case "case-converter": out=({upper:input.toUpperCase(),lower:input.toLowerCase(),title:input.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()),sentence:input.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g,c=>c.toUpperCase())})[mode];break;
        case "remove-duplicates": out=[...new Set(input.split(/\r?\n/).map(x=>x.trim()).filter(Boolean))].join("\n");break;
        case "text-reverser": out=mode==="words"?input.split(/\s+/).reverse().join(" "):[...input].reverse().join("");break;
        case "json-formatter": {const obj=JSON.parse(input);out=mode==="minify"?JSON.stringify(obj):JSON.stringify(obj,null,2);break;}
        case "base64": out=mode==="decode"?decodeURIComponent(escape(atob(input.trim()))):btoa(unescape(encodeURIComponent(input)));break;
        case "url-encoder": out=mode==="decode"?decodeURIComponent(input):encodeURIComponent(input);break;
        case "uuid": out=Array.from({length:Math.min(50,Math.max(1,Number(extra.count)||1))},()=>crypto.randomUUID()).join("\n");break;
        case "password": {const chars=(extra.lowercase===false?"":"abcdefghijklmnopqrstuvwxyz")+(extra.uppercase===false?"":"ABCDEFGHIJKLMNOPQRSTUVWXYZ")+(extra.numbers===false?"":"0123456789")+(extra.symbols===false?"":"!@#$%^&*()-_=+");const arr=new Uint32Array(1);const len=Math.min(128,Math.max(6,Number(extra.length)||16));out=Array.from({length:len},()=>{crypto.getRandomValues(arr);return chars[arr[0]%chars.length]}).join("");break;}
        case "random-number": {const min=Number(extra.min??1),max=Number(extra.max??100);if(max<min)throw Error("Maximum must be greater than or equal to minimum.");out=String(Math.floor(Math.random()*(max-min+1))+min);break;}
        case "percentage": {const a=Number(extra.a??0),b=Number(extra.b??0);out=`${b}% of ${a} = ${(a*b/100).toLocaleString()}\n${a} is what % of ${b}? ${b===0?"Undefined":(a/b*100).toFixed(2)+"%"}`;break;}
        case "discount": {const p=Number(extra.price??0),d=Number(extra.discount??0);out=`Final price: ${(p*(1-d/100)).toFixed(2)}\nYou save: ${(p*d/100).toFixed(2)}`;break;}
        case "emi": {const p=Number(extra.principal??0),r=Number(extra.rate??0)/1200,n=Number(extra.months??0);const emi=r===0?p/n:p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);out=`Monthly EMI: ${Number.isFinite(emi)?emi.toFixed(2):"—"}\nTotal payment: ${(emi*n).toFixed(2)}\nTotal interest: ${(emi*n-p).toFixed(2)}`;break;}
        case "age": {const d=new Date(extra.dob);if(!extra.dob||isNaN(d))throw Error("Choose a valid date of birth.");const now=new Date();let years=now.getFullYear()-d.getFullYear(),months=now.getMonth()-d.getMonth(),days=now.getDate()-d.getDate();if(days<0){months--;days+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(months<0){years--;months+=12}out=`Age: ${years} years, ${months} months and ${days} days`;break;}
        case "color": {let hex=(input.trim().startsWith("#")?input.trim().slice(1):input.trim());if(!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(hex))throw Error("Enter a valid 3- or 6-digit HEX color.");if(hex.length===3)hex=hex.split("").map(c=>c+c).join("");const n=parseInt(hex,16);out=`HEX: #${hex.toUpperCase()}\nRGB: ${n>>16}, ${(n>>8)&255}, ${n&255}`;break;}
        case "unit": {const v=Number(extra.value??0),u=extra.unit||"km";const conv={km:v*1000,m:v,cm:v/100,kg:v*1000,g:v,celsius:(v*9/5)+32};out=u==="celsius"?`${v} °C = ${conv.celsius.toFixed(2)} °F`:(u==="km"?`${v} km = ${conv.km} m`:u==="m"?`${v} m = ${conv.m/1000} km`:u==="cm"?`${v} cm = ${conv.cm} m`:u==="kg"?`${v} kg = ${conv.kg} g`:`${v} g = ${conv.g/1000} kg`);break;}
        case "lorem": {const n=Math.min(20,Math.max(1,Number(extra.paragraphs)||2));const para="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo at arcu posuere posuere. Donec sed sapien non erat luctus consequat. Sed euismod, neque vitae facilisis aliquet, nisl erat consequat sem, vitae consequat mi magna in erat.";out=Array.from({length:n},()=>para).join("\n\n");break;}
        case "qr": {const value=input.trim();if(!value)throw Error("Enter text or a URL first.");setQrUrl(`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(value)}`);setOutput("QR code generated below. This tool uses an external QR image service.");return;}
        case "image-compress": case "image-resize": throw Error("Choose an image file below to use this image tool.");
        default: throw Error("This tool is not available yet.");
      }
      setOutput(out);
    }catch(e){setError(e.message||"Something went wrong.");}
  };
  const fileProcess=async()=>{
    if(!file){setError("Choose an image first.");return;}setBusy(true);setError("");
    try{const img=new Image();const src=URL.createObjectURL(file);img.onload=()=>{const canvas=document.createElement("canvas");let w=img.width,h=img.height;if(tool.id==="image-resize"){const maxW=Number(extra.width)||800,maxH=Number(extra.height)||800;const scale=Math.min(maxW/w,maxH/h,1);w=Math.round(w*scale);h=Math.round(h*scale)}canvas.width=w;canvas.height=h;canvas.getContext("2d").drawImage(img,0,0,w,h);canvas.toBlob(blob=>{const url=URL.createObjectURL(blob);setDownloadUrl(url);setOutput(`Done! Output dimensions: ${w} × ${h}px. File size: ${(blob.size/1024).toFixed(1)} KB.`);setBusy(false);URL.revokeObjectURL(src)}, "image/jpeg",tool.id==="image-compress"?Math.min(.95,Math.max(.2,Number(extra.quality)||.75)):.92)};img.onerror=()=>{setError("Could not read this image.");setBusy(false)};img.src=src;}catch{setError("Image processing failed.");setBusy(false)}
  };
  const I=tool.icon;const needsFile=["image-compress","image-resize"].includes(tool.id);const needsText=["word-counter","case-converter","remove-duplicates","text-reverser","json-formatter","base64","url-encoder","color","lorem","qr"].includes(tool.id);
  return <><button className="back-link" onClick={onBack}>← Back to tools</button><div className="tool-page-head"><div className="tool-icon large"><I size={24}/></div><div><div className="eyebrow">{tool.category.toUpperCase()} TOOL</div><h1>{tool.name}</h1><p className="muted">{tool.desc}</p></div></div><div className="workspace-card"><div className="workspace-card-top"><div><b>Tool workspace</b><p>Process your content instantly in your browser.</p></div><span className="local-badge"><ShieldCheck size={13}/> Local processing</span></div>
    {needsText&&<div className="field-group"><label>{tool.id==="color"?"HEX color":tool.id==="qr"?"Text or URL":"Input"}</label><textarea value={input} onChange={e=>setInput(e.target.value)} placeholder={tool.id==="json-formatter"?'Paste JSON, e.g. {"name":"Toolverse"}':tool.id==="qr"?"https://example.com":tool.id==="color"?"#7C5CFC":"Type or paste here..."} rows={tool.id==="json-formatter"||tool.id==="word-counter"?8:5}/></div>}
    {tool.id==="case-converter"&&<div className="field-group"><label>Conversion</label><select value={mode} onChange={e=>setMode(e.target.value)}><option value="upper">UPPERCASE</option><option value="lower">lowercase</option><option value="title">Title Case</option><option value="sentence">Sentence case</option></select></div>}
    {tool.id==="text-reverser"&&<div className="field-group"><label>Reverse by</label><select value={mode} onChange={e=>setMode(e.target.value)}><option value="chars">Characters</option><option value="words">Words</option></select></div>}
    {tool.id==="json-formatter"&&<div className="field-group"><label>Output format</label><select value={mode} onChange={e=>setMode(e.target.value)}><option value="pretty">Pretty print</option><option value="minify">Minify</option></select></div>}
    {(tool.id==="base64"||tool.id==="url-encoder")&&<div className="field-group"><label>Action</label><select value={mode} onChange={e=>setMode(e.target.value)}><option value="encode">Encode</option><option value="decode">Decode</option></select></div>}
    {tool.id==="uuid"&&<NumberField label="Number of UUIDs" value={extra.count??1} onChange={v=>setExtra({...extra,count:v})}/>}
    {tool.id==="password"&&<><NumberField label="Password length" value={extra.length??16} onChange={v=>setExtra({...extra,length:v})}/><div className="check-row">{["lowercase","uppercase","numbers","symbols"].map(k=><label key={k}><input type="checkbox" checked={extra[k]!==false} onChange={e=>setExtra({...extra,[k]:e.target.checked})}/>{k}</label>)}</div></>}
    {tool.id==="random-number"&&<div className="two-fields"><NumberField label="Minimum" value={extra.min??1} onChange={v=>setExtra({...extra,min:v})}/><NumberField label="Maximum" value={extra.max??100} onChange={v=>setExtra({...extra,max:v})}/></div>}
    {tool.id==="percentage"&&<div className="two-fields"><NumberField label="Number" value={extra.a??100} onChange={v=>setExtra({...extra,a:v})}/><NumberField label="Percentage" value={extra.b??10} onChange={v=>setExtra({...extra,b:v})}/></div>}
    {tool.id==="discount"&&<div className="two-fields"><NumberField label="Original price" value={extra.price??1000} onChange={v=>setExtra({...extra,price:v})}/><NumberField label="Discount (%)" value={extra.discount??10} onChange={v=>setExtra({...extra,discount:v})}/></div>}
    {tool.id==="emi"&&<div className="three-fields"><NumberField label="Loan amount" value={extra.principal??100000} onChange={v=>setExtra({...extra,principal:v})}/><NumberField label="Annual interest (%)" value={extra.rate??10} onChange={v=>setExtra({...extra,rate:v})}/><NumberField label="Months" value={extra.months??12} onChange={v=>setExtra({...extra,months:v})}/></div>}
    {tool.id==="age"&&<div className="field-group"><label>Date of birth</label><input type="date" value={extra.dob||""} onChange={e=>setExtra({...extra,dob:e.target.value})}/></div>}
    {tool.id==="unit"&&<div className="two-fields"><NumberField label="Value" value={extra.value??1} onChange={v=>setExtra({...extra,value:v})}/><div className="field-group"><label>Unit</label><select value={extra.unit||"km"} onChange={e=>setExtra({...extra,unit:e.target.value})}><option value="km">Kilometres → metres</option><option value="m">Metres → kilometres</option><option value="cm">Centimetres → metres</option><option value="kg">Kilograms → grams</option><option value="g">Grams → kilograms</option><option value="celsius">Celsius → Fahrenheit</option></select></div></div>}
    {tool.id==="lorem"&&<NumberField label="Paragraphs (1–20)" value={extra.paragraphs??2} onChange={v=>setExtra({...extra,paragraphs:v})}/>}
    {needsFile&&<><div className="field-group"><label>Choose image</label><input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)}/></div>{tool.id==="image-resize"?<div className="two-fields"><NumberField label="Max width (px)" value={extra.width??800} onChange={v=>setExtra({...extra,width:v})}/><NumberField label="Max height (px)" value={extra.height??800} onChange={v=>setExtra({...extra,height:v})}/></div>:<NumberField label="JPEG quality (0.2–0.95)" value={extra.quality??.75} onChange={v=>setExtra({...extra,quality:v})}/>}</>}
    {error&&<div className="error-msg">{error}</div>}
    <div className="tool-actions"><button className="primary-btn" onClick={needsFile?fileProcess:process} disabled={busy}>{busy?"Processing...":"Run tool"} <ArrowRight size={16}/></button><button className="secondary-btn" onClick={()=>{setInput("");setOutput("");setError("");setQrUrl("");setDownloadUrl("");}}>Reset</button></div>
    {(output||qrUrl||downloadUrl)&&<div className="output-panel"><div className="output-head"><b>{resultLabel}</b>{output&&<button className="text-btn" onClick={()=>copy(output)}><Copy size={14}/> Copy</button>}</div>{qrUrl&&<img className="qr-output" src={qrUrl} alt="Generated QR code"/>}{output&&<pre>{output}</pre>}{downloadUrl&&<a className="download-link" href={downloadUrl} download={`${tool.id}-output.jpg`}>Download processed image <ArrowDownUp size={14}/></a>}</div>}
    <div className="privacy-note"><Lock size={14}/> Your input stays in this browser for the core tools in this starter build.</div>
  </div></>}
function NumberField({label,value,onChange}){return <div className="field-group"><label>{label}</label><input type="number" value={value} onChange={e=>onChange(e.target.value)}/></div>}

export default App;