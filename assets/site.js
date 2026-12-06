const P={
"/":{title:"Welcome to WaffleScript!",sub:"A place to make games, animations, stories, and friends.",icon:"🏡",kind:"home"},
"/about":{title:"About WaffleScript",sub:"A creative playground built around making things and sharing ideas.",icon:"🧇",kind:"about"},
"/explore":{title:"Explore projects",sub:"Find something fun, get inspired, and see what the community is making.",icon:"🔎",kind:"projects"},
"/my-stuff":{title:"My Stuff",sub:"Your projects, studios, favorites, and things you are working on.",icon:"📁",kind:"empty"},
"/profile":{title:"Your profile",sub:"A little corner of WaffleScript that is all yours.",icon:"👤",kind:"profile"},
"/create":{title:"Create something!",sub:"Jump into the editor and bring an idea to life.",icon:"🧱",kind:"create"},
"/studios":{title:"Studios",sub:"Collections of projects made around a shared idea.",icon:"🏠",kind:"studios"},
"/ideas":{title:"Project ideas",sub:"A little inspiration for your next creation.",icon:"💡",kind:"ideas"},
"/discuss":{title:"Discussion boards",sub:"Talk about projects, ask questions, and meet other creators.",icon:"💬",kind:"community"},
"/messages":{title:"Messages",sub:"Your conversations will live here when accounts are connected.",icon:"✉️",kind:"private"},
"/notifications":{title:"What's new",sub:"Activity and updates from around the community.",icon:"🔔",kind:"private"},
"/search":{title:"Search WaffleScript",sub:"Find projects, studios, and creators.",icon:"🔎",kind:"search"},
"/guidelines":{title:"Community guidelines",sub:"Help keep WaffleScript friendly, safe, and creative.",icon:"📜",kind:"guidelines"},
"/faq":{title:"Frequently asked questions",sub:"Quick answers about WaffleScript.",icon:"❔",kind:"faq"},
"/privacy":{title:"Privacy",sub:"How WaffleScript should handle your information.",icon:"🔒",kind:"policy"},
"/terms":{title:"Terms of use",sub:"The ground rules for using WaffleScript.",icon:"📝",kind:"policy"},
"/credits":{title:"Credits",sub:"A thank-you to the tools, people, and projects that help make this possible.",icon:"🌟",kind:"credits"},
"/news":{title:"WaffleScript news",sub:"Updates from the kitchen!",icon:"📰",kind:"news"},
"/changelog":{title:"Changelog",sub:"A little history of what is changing.",icon:"🛠️",kind:"news"},
"/help":{title:"Help center",sub:"Need a hand? Start here.",icon:"🛟",kind:"help"},
"/contact":{title:"Contact us",sub:"Questions, suggestions, or feedback are welcome.",icon:"📮",kind:"contact"},
"/settings":{title:"Settings",sub:"Your preferences and account options.",icon:"⚙️",kind:"private"},
"/login":{title:"Welcome back!",sub:"Sign-in will be available when the account system is ready.",icon:"👋",kind:"auth"},
"/signup":{title:"Join WaffleScript",sub:"Make an account and join the creative community.",icon:"🎉",kind:"auth"},
"/forgot-password":{title:"Reset your password",sub:"Password recovery will be available with account support.",icon:"🔑",kind:"auth"},
"/favorites":{title:"Favorites",sub:"Projects you have saved for later.",icon:"⭐",kind:"empty"},
"/following":{title:"Following",sub:"Creators and studios you keep up with.",icon:"👀",kind:"empty"},
"/downloads":{title:"Downloads",sub:"Find WaffleScript resources and desktop options.",icon:"⬇️",kind:"downloads"},
"/report":{title:"Report a problem",sub:"Help us keep the community welcoming.",icon:"🚩",kind:"contact"},
"/project":{title:"Project",sub:"A project page preview.",icon:"🎮",kind:"project"},
"/studio":{title:"Studio",sub:"A studio page preview.",icon:"🏡",kind:"studio"},
"/tutorials":{title:"Tutorials",sub:"Learn block coding one small step at a time.",icon:"📚",kind:"ideas"},
"/block-reference":{title:"Block reference",sub:"A guide to the blocks and what they do.",icon:"🧱",kind:"help"},
"/extensions":{title:"Extensions",sub:"Explore extra tools and features for projects.",icon:"🧰",kind:"downloads"},
"/assets":{title:"Sprite and sound library",sub:"Find things to use as inspiration for your creations.",icon:"🎭",kind:"downloads"},
"/contests":{title:"Community contests",sub:"Friendly creative challenges and themes.",icon:"🏆",kind:"news"},
"/events":{title:"Events",sub:"Community happenings and special activities.",icon:"🎈",kind:"news"},
"/roadmap":{title:"Development roadmap",sub:"A look at what is planned for WaffleScript.",icon:"🗺️",kind:"news"},
"/accessibility":{title:"Accessibility",sub:"Making WaffleScript easier for everyone to use.",icon:"♿",kind:"guidelines"},
"/safety":{title:"Safety center",sub:"Tips for staying safe in a creative community.",icon:"🛡️",kind:"guidelines"},
"/developers":{title:"Developer corner",sub:"Notes and resources for people building WaffleScript.",icon:"🛠️",kind:"credits"},
"/parents":{title:"Parents and guardians",sub:"An overview of the project and community plans.",icon:"👪",kind:"faq"},
"/teachers":{title:"For educators",sub:"Ideas for using block-based creativity in learning.",icon:"🍎",kind:"faq"},
"/community":{title:"Community",sub:"Meet creators and find your place in WaffleScript.",icon:"🌻",kind:"community"},
"/activity":{title:"Community activity",sub:"A stream of things happening around WaffleScript.",icon:"✨",kind:"private"},
"/remix":{title:"Remix a project",sub:"Learn from a project and make it your own.",icon:"🔁",kind:"create"},
"/featured":{title:"Featured creations",sub:"A showcase of fun projects from the community.",icon:"🌟",kind:"projects"},
"/leaderboard":{title:"Community leaderboard",sub:"Celebrate creators and community milestones.",icon:"🏅",kind:"private"},
"/suggestions":{title:"Suggestions",sub:"Ideas for making WaffleScript better.",icon:"💡",kind:"contact"},
"/moderation":{title:"Moderation",sub:"How reports and community safety should work.",icon:"🛡️",kind:"guidelines"},
"/updates":{title:"Updates",sub:"The latest notes from the WaffleScript kitchen.",icon:"📣",kind:"news"},
"/pages":{title:"All WaffleScript pages",sub:"A map of the whole WaffleScript community site.",icon:"🗺️",kind:"pages"}
};
const path=location.pathname.replace(/\/+$/,"")||"/";const page=P[path]||P["/"];const link=(p,t)=>'<a href="'+p+'">'+t+'</a>';
const nav=[["/","Home"],["/explore","Explore"],["/studios","Studios"],["/ideas","Ideas"],["/discuss","Discuss"],["/about","About"]];
const side=[["/create","🧱","Create"],["/explore","🔎","Explore projects"],["/studios","🏠","Studios"],["/my-stuff","📁","My Stuff"],["/favorites","⭐","Favorites"],["/following","👀","Following"],["/messages","✉️","Messages"],["/notifications","🔔","Notifications"],["/profile","👤","Profile"]];
function cards(){return [['🍳','Waffle Kitchen','Make a silly cooking game','green'],['🚀','Space Hop','A tiny adventure through space',''],['🐸','Frog Jam','Help a frog find its way home','pink'],['🎹','Little Music Box','Make a tune with colorful notes','purple'],['🐱','Cat Parade','A parade of very important cats','green'],['🏁','Turbo Track','A speedy little racing game','']].map((x,i)=>'<article class="project"><a href="/project/demo-'+(i+1)+'"><div class="thumb '+x[3]+'"><span class="tag">Community pick</span>'+x[0]+'</div></a><div class="project-info"><h3>'+x[1]+'</h3><p>'+x[2]+'</p><div class="byline"><span class="avatar">'+['🧇','🐝','🌻'][i%3]+'</span> by <a href="/profile/creator'+(i+1)+'">waffle_creator'+(i+1)+'</a> · ♡ '+(12+i*7)+'</div></div></article>').join('')}
function home(){return '<section class="hero"><div><div class="eyebrow">A creative playground</div><h1>Imagine it.<br>Build it.<br>Share it.</h1><p>WaffleScript is a place to make games, animations, stories, and all kinds of wonderfully weird projects. There is always room for one more idea!</p><a class="btn dark" href="/editor">🧱 Start creating</a> <a class="btn" href="/explore">Explore projects</a></div><div class="hero-art"><span class="block-deco one">🟨</span><img class="waffie" data-waffie alt="Waffie, the WaffleScript mascot"><span class="block-deco two">🧩</span></div></section><div class="mini-banner">🍯 WaffleScript is still under heavy development and is currently being coded by two people. <a href="https://coff.ee/vixon" target="_blank" rel="noopener">Support development</a>.</div><div class="section-title"><h2>🍪 Projects to check out</h2><a href="/explore">See everything →</a></div><div class="grid">'+cards()+'</div><div class="section-title"><h2>Find your people</h2><a href="/studios">Browse studios →</a></div><div class="feature-row"><div class="feature"><span class="emoji">🎨</span><div><h3>Share your creations</h3><p>Show the community what you have been making.</p></div></div><div class="feature"><span class="emoji">🤝</span><div><h3>Make things together</h3><p>Find a theme, start a studio, and collaborate.</p></div></div></div>'}
function content(){switch(page.kind){
case"pages":return '<div class="panel"><h2>Make and explore</h2><p>'+link("/create","Create")+' · '+link("/editor","Editor")+' · '+link("/explore","Explore")+' · '+link("/featured","Featured")+' · '+link("/ideas","Ideas")+' · '+link("/tutorials","Tutorials")+' · '+link("/block-reference","Block reference")+' · '+link("/extensions","Extensions")+' · '+link("/assets","Sprite and sound library")+'</p><h2>Community</h2><p>'+link("/community","Community")+' · '+link("/studios","Studios")+' · '+link("/discuss","Discuss")+' · '+link("/contests","Contests")+' · '+link("/events","Events")+' · '+link("/activity","Activity")+' · '+link("/leaderboard","Leaderboard")+' · '+link("/messages","Messages")+' · '+link("/notifications","Notifications")+'</p><h2>Your account</h2><p>'+link("/profile","Profile")+' · '+link("/my-stuff","My Stuff")+' · '+link("/favorites","Favorites")+' · '+link("/following","Following")+' · '+link("/settings","Settings")+' · '+link("/login","Log in")+' · '+link("/signup","Sign up")+' · '+link("/forgot-password","Password help")+'</p><h2>WaffleScript</h2><p>'+link("/about","About")+' · '+link("/news","News")+' · '+link("/updates","Updates")+' · '+link("/changelog","Changelog")+' · '+link("/roadmap","Roadmap")+' · '+link("/developers","Developers")+' · '+link("/downloads","Downloads")+' · '+link("/credits","Credits")+'</p><h2>Help and safety</h2><p>'+link("/help","Help center")+' · '+link("/faq","FAQ")+' · '+link("/guidelines","Guidelines")+' · '+link("/safety","Safety")+' · '+link("/moderation","Moderation")+' · '+link("/accessibility","Accessibility")+' · '+link("/parents","Parents")+' · '+link("/teachers","Teachers")+' · '+link("/contact","Contact")+' · '+link("/suggestions","Suggestions")+' · '+link("/report","Report a problem")+' · '+link("/privacy","Privacy")+' · '+link("/terms","Terms")+'</p></div>';
case"home":return home();
case"projects":return '<div class="tabs"><a class="tab active" href="/explore">Featured</a><a class="tab" href="/explore?sort=popular">Popular</a><a class="tab" href="/explore?sort=recent">Recently shared</a><a class="tab" href="/explore?tag=games">Games</a><a class="tab" href="/explore?tag=animations">Animations</a></div><div class="searchbar"><input id="projectSearch" placeholder="Search projects..."><button class="btn small" onclick="filterProjects()">Search</button></div><div class="section-title"><h2>Featured projects</h2><span class="muted">A sample showcase</span></div><div class="grid" id="projectGrid">'+cards()+'</div><p class="muted">These are example showcase cards. Real community projects will appear here once project publishing is connected.</p>';
case"about":return '<div class="panel"><div class="two-col"><div><h2>What is WaffleScript?</h2><p>WaffleScript is a Scratch-style creative coding project. It is being built to make block-based programming feel welcoming, playful, and powerful.</p><h2>Why waffles?</h2><p>Because making things should be fun. Waffie is here to remind you to experiment, share ideas, and make something delightfully strange.</p><a class="btn" href="/editor">Try the editor</a></div><div class="empty"><img class="waffie" data-waffie alt="Waffie mascot"><h3>Waffie says hi!</h3><p>Your friendly waffle-powered coding companion.</p></div></div><div class="notice"><strong>Still cooking!</strong> WaffleScript is under heavy development and is currently being coded by two people. <a href="https://coff.ee/vixon" target="_blank" rel="noopener">Support development</a>.</div></div>';
case"create":return '<div class="feature-row"><div class="feature"><span class="emoji">🧩</span><div><h3>Open the editor</h3><p>Build with blocks and bring your project to life.</p><a href="/editor">Open WaffleScript Editor →</a></div></div><div class="feature"><span class="emoji">💡</span><div><h3>Need an idea?</h3><p>Pick a prompt and start experimenting.</p><a href="/ideas">Browse project ideas →</a></div></div></div><div class="notice">Project saving and publishing will be connected here when the community backend is ready.</div>';
case"empty":return '<div class="empty"><div class="big">'+page.icon+'</div><h2>Nothing here just yet!</h2><p>This page is ready for your projects and saved items. Once WaffleScript accounts and cloud storage are connected, your stuff will show up here.</p><a class="btn" href="/explore">Find something to make</a></div>';
case"profile":return '<div class="panel"><div class="feature"><div class="avatar" style="width:72px;height:72px;font-size:38px">🧇</div><div><h2 style="margin:0">Waffle creator</h2><p class="muted">New around here · Making things one block at a time</p><a class="btn small" href="/settings">Edit profile</a></div></div><div class="statrow" style="margin-top:17px"><div class="stat"><b>0</b><small>Projects</small></div><div class="stat"><b>0</b><small>Followers</small></div><div class="stat"><b>0</b><small>Following</small></div></div><h2>About me</h2><p class="muted">This is a preview profile. Real profiles will be tied to WaffleScript accounts.</p></div>';
case"studios":return '<div class="feature-row"><div class="feature"><span class="emoji">🎮</span><div><h3>Game makers</h3><p>Games, prototypes, and experiments.</p></div></div><div class="feature"><span class="emoji">🎨</span><div><h3>Art corner</h3><p>Drawings, animations, and visual ideas.</p></div></div><div class="feature"><span class="emoji">🎵</span><div><h3>Music makers</h3><p>Loops, sound effects, and songs.</p></div></div><div class="feature"><span class="emoji">🧪</span><div><h3>Experiment lab</h3><p>Try something nobody has tried yet.</p></div></div></div><div class="notice">Studios are currently examples. Creating and joining studios will need account and project services.</div>';
case"ideas":return '<div class="grid">'+[['🐾','Make a pet simulator','Create a pet, give it needs, and build a tiny world.'],['🪄','Animate a magic trick','Use costumes, timing, and sound to surprise someone.'],['🏎️','Build a one-button racer','Make a game that is easy to learn and hard to master.'],['🌱','Grow a garden','Try variables, timers, and interactive sprites.'],['🎹','Make a music toy','Turn keyboard presses into notes and rhythms.'],['🧩','Invent a puzzle','Teach the rules through play.']].map(x=>'<div class="panel"><div style="font-size:36px">'+x[0]+'</div><h3>'+x[1]+'</h3><p class="muted">'+x[2]+'</p><a href="/editor">Make this →</a></div>').join('')+'</div>';
case"community":return '<div class="notice">The discussion area is being prepared. Be kind, stay curious, and share helpful feedback.</div><div class="feature-row"><div class="feature"><span class="emoji">💬</span><div><h3>Project feedback</h3><p>Share what you are building and ask for suggestions.</p></div></div><div class="feature"><span class="emoji">🧰</span><div><h3>Help with coding</h3><p>Ask questions about blocks, sprites, and scripts.</p></div></div></div><div class="empty"><div class="big">🗣️</div><h2>No discussions yet</h2><p>Community posting will become available when accounts and moderation tools are connected.</p></div>';
case"private":return '<div class="empty"><div class="big">'+page.icon+'</div><h2>This feature is still cooking</h2><p>This page is part of the WaffleScript community layout. It will become interactive when account services are ready. No messages or account data are being stored here yet.</p><a class="btn" href="/explore">Explore instead</a></div>';
case"search":return '<div class="panel"><form class="searchbar" action="/explore"><input name="q" placeholder="Try searching for a game, animation, or creator"><button class="btn">Search</button></form><p class="muted">Search will include projects, studios, and creators after publishing is connected.</p></div>';
case"guidelines":return '<div class="panel"><h2>Be kind</h2><p>Treat other creators with respect. Criticism should be helpful, not hurtful.</p><h2>Keep it safe</h2><p>Do not share private information, passwords, or personal contact details.</p><h2>Share responsibly</h2><p>Only upload work you made or have permission to use. Credit other creators.</p><h2>Make room for everyone</h2><p>WaffleScript is for experimenting, learning, and having fun. Help newcomers feel welcome.</p></div>';
case"faq":return '<div class="panel"><h3>Is WaffleScript free?</h3><p>WaffleScript is being developed as a free creative tool and community.</p><h3>Can I use Scratch projects?</h3><p>Compatibility depends on the editor features currently implemented.</p><h3>Can I share projects?</h3><p>The community pages are being built. Project hosting and accounts are not connected yet.</p><h3>Who makes WaffleScript?</h3><p>It is currently being developed by two people.</p></div>';
case"policy":return '<div class="panel"><div class="notice"><strong>Draft information:</strong> This is a placeholder page, not a published legal agreement. A complete policy must be written before collecting account information.</div><h2>Our approach</h2><p>WaffleScript should collect as little personal information as possible, explain what is collected, and provide clear ways to manage it.</p><h2>Before launch</h2><p>Privacy and terms documents need review and must accurately describe the actual services, storage, cookies, moderation, and user rights.</p></div>';
case"credits":return '<div class="panel"><h2>Made with care</h2><p>WaffleScript builds on the spirit of block-based creative coding and the open-source community.</p><p>Special thanks to everyone testing, suggesting ideas, making projects, and helping development along.</p><p>Waffie is the WaffleScript mascot.</p></div>';
case"news":return '<div class="panel"><div class="notice"><strong>Development update</strong><p>WaffleScript is still under heavy development. The website is growing alongside the editor.</p></div><h2>What is being worked on?</h2><ul><li>More community pages and navigation</li><li>Editor improvements</li><li>Future account and project features</li></ul><a href="/changelog">View the changelog →</a></div>';
case"help":return '<div class="feature-row"><div class="feature"><span class="emoji">🧱</span><div><h3>Using the editor</h3><p>Open the editor and experiment with blocks.</p><a href="/editor">Open editor →</a></div></div><div class="feature"><span class="emoji">❔</span><div><h3>Common questions</h3><p>Find quick answers.</p><a href="/faq">Read FAQ →</a></div></div></div>';
case"contact":return '<div class="panel formbox"><h2>Send feedback</h2><p class="muted">This demo form does not send or store messages yet.</p><label>Your email (optional)</label><input class="field" type="email" placeholder="you@example.com"><label>What is this about?</label><select class="field"><option>General feedback</option><option>Bug report</option><option>Safety concern</option><option>Feature idea</option></select><label>Message</label><textarea class="field" rows="5" placeholder="Tell us what is on your mind..."></textarea><p><button class="btn" type="button" onclick="alert(&quot;Thanks! The contact form is a preview and is not connected yet.&quot;)">Send feedback</button></p></div>';
case"auth":return '<div class="panel formbox"><div class="notice"><strong>Accounts are not connected yet.</strong> This is a preview of the sign-in experience. Do not enter a real password.</div><label>Username</label><input class="field" placeholder="Your username"><label>Password</label><input class="field" type="password" placeholder="Password"><p><button class="btn" type="button" onclick="alert(&quot;Account sign-in is not available yet.&quot;)">Continue</button></p><p class="muted">'+link("/signup","Create an account")+' · '+link("/forgot-password","Forgot password?")+'</p></div>';
case"downloads":return '<div class="panel"><h2>WaffleScript resources</h2><p>Use the web editor to get started. Desktop builds and downloads will be listed here if and when they are published.</p><a class="btn" href="/editor">Open web editor</a></div>';
case"project":return '<div class="panel"><div class="thumb" style="border:0;border-radius:9px;font-size:80px">🎮</div><h2>Example project page</h2><p class="muted">This is a layout preview. The real project player, remixing, comments, and creator data will be connected later.</p><a class="btn" href="/editor">Open editor</a> <a class="btn soft" href="/explore">Back to Explore</a></div>';
case"studio":return '<div class="panel"><div class="thumb green" style="border:0;border-radius:9px;font-size:70px">🏡</div><h2>Example studio</h2><p class="muted">A place to collect projects around a theme. Joining, curating, and inviting collaborators will need community services.</p><a class="btn" href="/studios">Browse studios</a></div>';
default:return '<div class="empty"><div class="big">'+page.icon+'</div><h2>Coming soon</h2><p>This part of WaffleScript is still being built.</p><a class="btn" href="/">Go home</a></div>';
}}
const app=document.getElementById("app");const title=page.title+" | WaffleScript";document.title=title;
app.innerHTML='<header class="topbar"><nav class="nav"><a class="brand" href="/"><span class="brand-mark">🧇</span> WaffleScript</a><div class="navlinks">'+nav.map(n=>'<a href="'+n[0]+'" class="'+(path===n[0]?'active':'')+'">'+n[1]+'</a>').join('')+'<a class="make" href="/create">＋ Create</a><a href="/login">Log in</a></div></nav></header><div class="wrap"><div class="crumb">WaffleScript　›　'+page.title+'</div>'+(page.kind==="home"?"":'<div class="pagehead"><div><h1>'+page.icon+' '+page.title+'</h1><p>'+page.sub+'</p></div>'+(path==="/explore"?'<a class="btn" href="/create">＋ Make a project</a>':'')+'</div>')+(page.kind==="home"?"":'<div class="layout"><aside class="sidebar"><div class="side-title">Your creative space</div>'+side.map(s=>'<a class="side-link '+(path===s[0]?'active':'')+'" href="'+s[0]+'"><span>'+s[1]+'</span>'+s[2]+'</a>').join('')+'<div class="side-note">🍯 Keep creating. Every great project starts with an idea.</div></aside><main>'+content()+'</main></div>')+(page.kind==="home"?'<main>'+content()+'</main>':'')+'</div><footer class="footer"><div class="footer-inner"><div><b>🧇 WaffleScript</b><div>Make something fun.</div></div><div class="footer-links">'+link("/about","About")+link("/guidelines","Guidelines")+link("/help","Help")+link("/privacy","Privacy")+link("/terms","Terms")+link("/contact","Contact")+link("/changelog","Changelog")+link("/pages","All pages")+'</div><div>Still cooking with two developers. <a href="https://coff.ee/vixon" target="_blank" rel="noopener">Support us</a>.</div></div></footer>';
const routeId=new URLSearchParams(location.search).get("id");if(routeId&&path==="/profile"){const profileName=document.querySelector(".feature h2");if(profileName)profileName.textContent=routeId;document.title=routeId+" | WaffleScript";}
function filterProjects(){const q=(document.getElementById("projectSearch")?.value||"").toLowerCase();document.querySelectorAll("#projectGrid .project").forEach(el=>el.style.display=el.innerText.toLowerCase().includes(q)?"":"none")}


// A single outline glides between navigation and tab choices.
(function(){
  const groups=[...document.querySelectorAll('.navlinks,.tabs')];
  groups.forEach(group=>{
    const choices=[...group.querySelectorAll(':scope > a, :scope > .tab')];
    if(!choices.length)return;
    const outline=document.createElement('span');
    outline.className='button-glide-outline';
    group.appendChild(outline);
    const moveTo=el=>{
      if(!el){outline.style.opacity='0';return;}
      const a=el.getBoundingClientRect(),b=group.getBoundingClientRect();
      outline.style.width=a.width+'px';outline.style.height=a.height+'px';
      outline.style.transform='translate3d('+(a.left-b.left+group.scrollLeft)+'px,'+(a.top-b.top+group.scrollTop)+'px,0)';
      outline.style.opacity='1';
    };
    const selected=()=>choices.find(el=>el.classList.contains('active'))||null;
    choices.forEach(el=>{
      el.addEventListener('pointerenter',()=>moveTo(el));
      el.addEventListener('focus',()=>moveTo(el));
      el.addEventListener('click',()=>moveTo(el));
    });
    group.addEventListener('pointerleave',()=>moveTo(selected()));
    group.addEventListener('focusout',e=>{if(!group.contains(e.relatedTarget))moveTo(selected());});
    window.addEventListener('resize',()=>moveTo(selected()));
    moveTo(selected());
  });
})();


// Keep the entire site text-only: remove emoji from current and dynamically added UI text.
(function removeSiteEmoji(){
  const emojiPattern = /(?:\\p{Extended_Pictographic}(?:\\uFE0F|\\uFE0E)?(?:\\u200D\\p{Extended_Pictographic}(?:\\uFE0F|\\uFE0E)?)*)|(?:\\p{Regional_Indicator}{2})|(?:[#*0-9]\\uFE0F?\\u20E3)/gu;
  const clean = value => value.replace(emojiPattern, "");
  const visit = node => {
    if (node.nodeType === Node.TEXT_NODE) {
      const next = clean(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
    } else if (node.nodeType === Node.ELEMENT_NODE && !["SCRIPT","STYLE"].includes(node.tagName)) {
      for (const child of [...node.childNodes]) visit(child);
    }
  };
  visit(document.body);
  document.title = clean(document.title);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "characterData") visit(record.target);
      for (const node of record.addedNodes) visit(node);
    }
  }).observe(document.body, {subtree:true, childList:true, characterData:true});
})();
