(() => {
  'use strict';
  const one = (sel, root = document) => root.querySelector(sel);
  const many = (sel, root = document) => [...root.querySelectorAll(sel)];
  const header = one('header');
  const menu = one('.mobile-menu');
  const cover = one('.cover');
  const nav = many('nav a').filter(a=>a.hash && a.pathname===location.pathname).map(link => [link,document.getElementById(link.hash.slice(1))]).filter(([,target])=>target);
  function setMenu(open) {
    header.classList.toggle('menu',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  menu.addEventListener('click',() => setMenu(!header.classList.contains('menu')));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  header.addEventListener('focusout',e => {
    if(e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
  });
  document.addEventListener('keydown',e => {
    if (e.key === 'Escape' && header.classList.contains('menu')) {
      setMenu(false);
      menu.focus();
    }
  });
  const desktop = matchMedia('(min-width:761px)');
  desktop.addEventListener('change',() => setMenu(false));
  const update = () => {
    if (!cover || cover.hidden) {
      header.classList.add('solid');
      return;
    }
    header.classList.toggle('solid', cover.getBoundingClientRect().bottom <= 82);
    const latest = nav.filter(([,el]) => el.getBoundingClientRect().top <= 115).pop();
    for(const [link] of nav) {
      if(latest && latest[0]===link) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  };
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  window.addEventListener('pageshow',update);
  update();
  one('#year').textContent = new Date().getFullYear();
  const languages = one('.profile-languages');
  if (languages) {
    const buttons = many('button', languages);
    const translations = many('#about-title [lang], .profile-copy, #about .line-link [lang]');
    for (const button of buttons) {
      button.addEventListener('click', () => {
        for (const item of translations) item.hidden = item.lang !== button.lang;
        for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
      });
    }
    languages.hidden = false;
  }
  const slides = many('.still');
  let current = 0;
  function changeCover(step) {
    current = (current+step+slides.length)%slides.length;
    slides.forEach((slide,i) => {
      slide.classList.toggle('is-shown', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    one('#page').textContent = String(current+1).padStart(2,'0');
    one('.track').style.setProperty('--portion',(current+1)/slides.length);
    one('#cover-status').textContent = (current+1)+' of '+slides.length+'. '+one('img',slides[current]).alt;
  }
  function controls(root, callback) {
    one('.prev',root).addEventListener('click',() => callback(-1));
    one('.next',root).addEventListener('click',() => callback(1));
    root.addEventListener('keydown', e => {
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();
        callback(e.key==='ArrowRight'?1:-1);
      }
    });
    let start;
    root.addEventListener('touchstart', e => {start=e.touches.length===1 ? e.touches[0] : null;},{passive:true});
    root.addEventListener('touchend', e => {
      if(!start || !e.changedTouches.length)return;
      const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.7)callback(dx<0?1:-1);
    },{passive:true});
    root.addEventListener('touchcancel',() => {start=null;},{passive:true});
  }
  if (cover) controls(cover,changeCover);
  const albums=[
    {title:'Johns Hopkins University · 2026',photos:[
      ['hopkins','Graduation day on campus','Qianxu in graduation robes on the Johns Hopkins University sign.'],
      ['commencement','The commencement ceremony','Qianxu in her cap and gown in an auditorium.'],
      ['library','By the library shelves','Qianxu in a rose-colored dress holding a book in the library.'],
      ['carey','A Hopkins bear and a graduation stole','Qianxu seated beside a teddy bear, with a Johns Hopkins stole across her lap.']
    ]},
    {title:'Xi’an Jiaotong-Liverpool University · 2025',photos:[
      ['suzhou','International Business School Suzhou','Qianxu standing in front of the business school sign.'],
      ['ceremony','Graduation in Suzhou','Qianxu in her cap and gown holding a bouquet at the graduation ceremony.']
    ]},
    {title:'HRM Core · XJTLU',photos:[
      ['hrm-team','学长学姐说 · May 13, 2024','Qianxu with the team in front of the event backdrop at XJTLU.'],
      ['hrm-host','Hosting the conversation','Qianxu speaking to students from the stage.'],
      ['hrm-campus','What comes after choosing a major?','A campus display announces the HRM Core discussion for first-year students.'],
      ['hrm-poster','Event program and speakers · Scroll to read the full poster','The HRM Core poster names Qianxu Chen as founder and host, and Dr. Bin Ding as program director.'],
      ['hrm-ding','With Dr. Bin Ding · 丁玢老师','Qianxu Chen and Dr. Bin Ding standing together.']
    ]},
    {title:'Chinese Academy of Management · 2024',photos:[
      ['cam-group','19th annual conference · Taicang, Suzhou','Qianxu and four other attendees in front of the conference sign.'],
      ['cam-passes','Guest passes and XJTLU materials','Blue guest badges and program booklets at the conference.']
    ]},
    {title:'Film Society',photos:[
      ['film-festival','14th XJTLU Student Film Festival · 焕然','Qianxu in a gold dress beside the signature wall at the film festival.'],
      ['film-awards','Time to Dance · Awards ceremony · March 11, 2023','Film Society members and festival participants on stage for a group photo.'],
      ['film-soundcheck','盛放 · The night we met · April 16, 2023','The pink and yellow program for the Film Society stage show at FB155.']
    ]},
    {title:"PACA",photos:[
      ["paca", "In conversation · Baltimore", "Qianxu laughing in conversation outdoors, holding a Johns Hopkins Carey Business School folder."]
    ]},
    {title:"Modern Chinese design · 新中式",photos:[
      ["design-maple", "Pale blue under the maples", "Qianxu in a pale blue qipao beneath sunlit maple branches."],
      ["design-blue", "A floral brooch", "A close portrait with a blue floral brooch at the collar."],
      ["design-crane", "A crane in gold", "Qianxu in a red qipao with a gold crane beside the water."],
      ["design-spring", "A landscape in thread", "Qianxu beneath cherry blossoms in a qipao embroidered with a landscape."],
      ["design-ink", "Ink flowers", "A grey floral dress with a bow on one shoulder, worn outdoors between rows of white chairs."],
      ["design-hydrangea", "Watercolor blues", "A pale pink qipao with blue flowers beside a piano."],
      ["design-pink", "Pink blossoms", "A pale pink qipao with dimensional flowers by the collar."],
      ["design-ivory", "Ivory in sunlight", "Qianxu wearing a long ivory qipao on a tree-lined path."],
      ["design-jacket", "Red knots", "A patterned jacket with a standing collar and red knotted fastenings."],
      ["design-yellow", "Yellow by lantern light", "Qianxu wearing a pale yellow qipao beneath red lanterns."],
      ["suzhou", "My graduation dress · Suzhou", "Qianxu in the lavender dress she designed for her undergraduate graduation at XJTLU."]
    ]},
    {title:'Portraits',photos:[
      ['studio','In the studio','A studio portrait of Qianxu in a pale yellow dress.'],
      ['lawn','On the lawn','Qianxu in a wooden chair, with the sun shining through the trees above her.'],
      ['bamboo','Among the bamboo','Qianxu wearing a pale blue qipao in a bamboo grove.']
    ]}
  ];
  const viewer=one('#viewer'), full=one('#full');
  let album,index;
  function showPhoto(delta){
    index=(index+delta+album.photos.length)%album.photos.length;
    const [key,caption,alt]=album.photos[index];
    viewer.classList.toggle('single',album.photos.length===1);
    viewer.classList.toggle('poster',key==='hrm-poster');
    const stage=one('#photo-stage');
    stage.scrollTop=0;
    if(key==='hrm-poster')stage.setAttribute('tabindex','0');
    else stage.removeAttribute('tabindex');
    full.alt=alt;
    full.src=''+key+'.jpg';
    one('figcaption').textContent=caption;
    one('#position').textContent=(index+1)+' / '+album.photos.length;
  }
  many('[data-photo]').forEach(btn=>btn.addEventListener('click',()=>{
    album=btn.closest('#design') ? albums.find(a=>a.title.startsWith('Modern Chinese design')) :
      albums.find(a=>a.photos.some(([k])=>k===btn.dataset.photo));
    index=album.photos.findIndex(([k])=>k===btn.dataset.photo);
    one('#album-title').textContent=album.title;
    showPhoto(0);
    viewer.showModal();
  }));
  controls(viewer,showPhoto);
  one('.close').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
})();
