(() => {
  'use strict';
  const one = (sel, root = document) => root.querySelector(sel);
  const many = (sel, root = document) => [...root.querySelectorAll(sel)];
  let isZh = false;
  const header = one('header');
  const menu = one('.mobile-menu');
  const toggle = one('#language-switch');
  const cover = one('.cover');
  const nav = many('nav a').filter(a=>a.hash && a.pathname===location.pathname).map(link => [link,document.getElementById(link.hash.slice(1))]).filter(([,target])=>target);
  function setMenu(open) {
    header.classList.toggle('menu',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',isZh ? (open?'关闭菜单':'打开菜单') : (open?'Close menu':'Open menu'));
  }
  menu.addEventListener('click',() => setMenu(!header.classList.contains('menu')));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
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
    one('#cover-status').textContent = (isZh ? '第 '+(current+1)+' 张，共 '+slides.length+' 张。' : (current+1)+' of '+slides.length+'. ')+one('img',slides[current]).alt;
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
    {title:'Johns Hopkins University · 2026',zhTitle:'约翰斯·霍普金斯大学 · 2026',photos:[
      ['hopkins','Graduation day on campus','Qianxu in graduation robes on the Johns Hopkins University sign.', "毕业日的校园", "芊旭身穿学位服，坐在约翰斯·霍普金斯大学的校名标牌上。"],
      ['commencement','The commencement ceremony','Qianxu in her cap and gown in an auditorium.', "毕业典礼", "礼堂里的芊旭戴着学位帽，身穿学位服。"],
      ['library','By the library shelves','Qianxu in a rose-colored dress holding a book in the library.', "图书馆的书架旁", "芊旭身穿玫瑰色连衣裙，手捧一本书站在图书馆里。"],
      ['carey','A Hopkins bear and a graduation stole','Qianxu seated beside a teddy bear, with a Johns Hopkins stole across her lap.', "霍普金斯小熊与毕业绶带", "芊旭坐在泰迪熊旁，膝上搭着约翰斯·霍普金斯大学的毕业绶带。"]
    ]},
    {title:'Xi’an Jiaotong-Liverpool University · 2025',zhTitle:'西交利物浦大学 · 2025',photos:[
      ['suzhou','International Business School Suzhou','Qianxu standing in front of the business school sign.', "西浦国际商学院", "芊旭站在西浦国际商学院的标牌前。"],
      ['ceremony','Graduation in Suzhou','Qianxu in her cap and gown holding a bouquet at the graduation ceremony.', "在苏州毕业", "毕业典礼上，芊旭头戴学位帽，身穿学位服，怀抱鲜花。"]
    ]},
    {title:'HRM Core · XJTLU',zhTitle:'HRM Core · 西交利物浦大学',photos:[
      ['hrm-team','学长学姐说 · May 13, 2024','Qianxu with the team in front of the event backdrop at XJTLU.', "学长学姐说 · 2024 年 5 月 13 日", "芊旭与团队在西交利物浦大学的活动背景板前合影。"],
      ['hrm-host','Hosting the conversation','Qianxu speaking to students from the stage.', "主持分享会", "芊旭在台上拿着话筒与同学们交流。"],
      ['hrm-campus','What comes after choosing a major?','A campus display announces the HRM Core discussion for first-year students.', "选完专业后，该干点啥？", "校园大屏上展示着 HRM Core 面向大一新生的分享会海报。"],
      ['hrm-poster','Event program and speakers · Scroll to read the full poster','The HRM Core poster names Qianxu Chen as founder and host, and Dr. Bin Ding as program director.', "活动流程与嘉宾介绍 · 上下滑动查看完整海报", "海报介绍了 HRM Core 创始人兼活动主持人陈芊旭和项目负责人丁玢老师。"],
      ['hrm-ding','With Dr. Bin Ding · 丁玢老师','Qianxu Chen and Dr. Bin Ding standing together.', "与丁玢老师合影", "陈芊旭和丁玢老师并肩站在一起。"]
    ]},
    {title:'Chinese Academy of Management · 2024',zhTitle:'中国管理学年会 · 2024',photos:[
      ['cam-group','19th annual conference · Taicang, Suzhou','Qianxu and four other attendees in front of the conference sign.', "第十九届中国管理学年会 · 苏州太仓", "芊旭与另外四位参会者在年会背景板前合影。"],
      ['cam-passes','Guest passes and XJTLU materials','Blue guest badges and program booklets at the conference.', "参会证与西浦的项目手册", "年会现场的蓝色参会证和西交利物浦大学的项目介绍手册。"]
    ]},
    {title:'Film Society',zhTitle:'电影社',photos:[
      ['film-festival','14th XJTLU Student Film Festival · 焕然','Qianxu in a gold dress beside the signature wall at the film festival.', "第十四届西浦大电影节 · 焕然", "芊旭身穿金色礼裙，站在电影节签名墙前。"],
      ['film-awards','Time to Dance · Awards ceremony · March 11, 2023','Film Society members and festival participants on stage for a group photo.', "时舞小电影节颁奖典礼 · 2023 年 3 月 11 日", "电影社成员与电影节参与者在舞台上合影。"],
      ['film-soundcheck','盛放 · The night we met · April 16, 2023','The pink and yellow program for the Film Society stage show at FB155.', "《盛放》· 我们初遇的那晚 · 2023 年 4 月 16 日", "电影社在 FB155 举办舞台剧专场的粉黄配色节目单。"]
    ]},
    {title:"PACA",zhTitle:'PACA',photos:[
      ["paca", "In conversation · Baltimore", "Qianxu laughing in conversation outdoors, holding a Johns Hopkins Carey Business School folder.", "交谈间 · 巴尔的摩", "芊旭手持约翰斯·霍普金斯大学凯瑞商学院的文件夹，在户外与人谈笑。"]
    ]},
    {title:"Modern Chinese design · 新中式",zhTitle:'新中式服饰设计',photos:[
      ["design-maple", "Pale blue under the maples", "Qianxu in a pale blue qipao beneath sunlit maple branches.", "枫树下的天青色", "阳光穿过枫树枝叶，芊旭身穿天青色旗袍站在树下。"],
      ["design-blue", "A floral brooch", "A close portrait with a blue floral brooch at the collar.", "花朵胸针", "芊旭的近照，旗袍领口别着一枚蓝色花朵胸针。"],
      ["design-crane", "A crane in gold", "Qianxu in a red qipao with a gold crane beside the water.", "金鹤", "芊旭身穿饰有金鹤图案的红色旗袍，站在水边。"],
      ["design-spring", "A landscape in thread", "Qianxu beneath cherry blossoms in a qipao embroidered with a landscape.", "针线里的山水", "芊旭身穿绣有山水图案的旗袍，站在樱花树下。"],
      ["design-ink", "Ink flowers", "A grey floral dress with a bow on one shoulder, worn outdoors between rows of white chairs.", "水墨花影", "芊旭站在户外两排白椅之间，灰色印花裙的一侧肩头系着蝴蝶结。"],
      ["design-hydrangea", "Watercolor blues", "A pale pink qipao with blue flowers beside a piano.", "水彩蓝花", "芊旭身穿点缀蓝色花朵的浅粉色旗袍，站在钢琴旁。"],
      ["design-pink", "Pink blossoms", "A pale pink qipao with dimensional flowers by the collar.", "粉色繁花", "浅粉色旗袍的领口缀着立体花朵。"],
      ["design-ivory", "Ivory in sunlight", "Qianxu wearing a long ivory qipao on a tree-lined path.", "阳光下的象牙白", "芊旭身穿象牙白长旗袍，站在林荫道上。"],
      ["design-jacket", "Red knots", "A patterned jacket with a standing collar and red knotted fastenings.", "红色盘扣", "一件带有花纹的立领外套，衣襟上缀着红色盘扣。"],
      ["design-yellow", "Yellow by lantern light", "Qianxu wearing a pale yellow qipao beneath red lanterns.", "灯笼下的浅黄", "芊旭身穿浅黄色旗袍，站在红灯笼下。"],
      ["suzhou", "My graduation dress · Suzhou", "Qianxu in the lavender dress she designed for her undergraduate graduation at XJTLU.", "我的毕业礼裙 · 苏州", "芊旭穿着自己为西交利物浦大学本科毕业典礼设计的淡紫色礼裙。"]
    ]},
    {title:'Portraits',zhTitle:'个人写真',photos:[
      ['studio','In the studio','A studio portrait of Qianxu in a pale yellow dress.', "影棚肖像", "芊旭身穿浅黄色连衣裙拍摄的影棚肖像。"],
      ['lawn','On the lawn','Qianxu in a wooden chair, with the sun shining through the trees above her.', "草坪上", "芊旭坐在木椅上，阳光从头顶的枝叶间洒下。"],
      ['bamboo','Among the bamboo','Qianxu wearing a pale blue qipao in a bamboo grove.', "竹林间", "芊旭身穿浅蓝色旗袍，站在竹林中。"]
    ]}
  ];
  const viewer=one('#viewer'), full=one('#full');
  let album,index;
  function showPhoto(delta){
    index=(index+delta+album.photos.length)%album.photos.length;
    const [key,caption,alt,zhCaption,zhAlt]=album.photos[index];
    one('#album-title').textContent=isZh ? album.zhTitle : album.title;
    viewer.classList.toggle('single',album.photos.length===1);
    viewer.classList.toggle('poster',key==='hrm-poster');
    const stage=one('#photo-stage');
    stage.scrollTop=0;
    if(key==='hrm-poster')stage.setAttribute('tabindex','0');
    else stage.removeAttribute('tabindex');
    full.alt=isZh ? zhAlt : alt;
    full.src=''+key+'.jpg';
    one('figcaption').textContent=isZh ? zhCaption : caption;
    one('#position').textContent=(index+1)+' / '+album.photos.length;
  }
  many('[data-photo]').forEach(btn=>btn.addEventListener('click',()=>{
    album=btn.closest('#design') ? albums.find(a=>a.title.startsWith('Modern Chinese design')) :
      albums.find(a=>a.photos.some(([k])=>k===btn.dataset.photo));
    index=album.photos.findIndex(([k])=>k===btn.dataset.photo);
    showPhoto(0);
    viewer.showModal();
  }));
  controls(viewer,showPhoto);
  one('.close').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});

  // Cache the English strings once so switching keeps links, listeners and open details intact.
  const languageKey = 'qianxu-language';
  const texts = many('[data-zh]').map(el => [el, el.textContent, el.getAttribute('data-zh')]);
  const labels = [];
  for (const [suffix, attr] of Object.entries({label:'aria-label', alt:'alt', title:'title', role:'aria-roledescription'})) {
    const source = 'data-zh-' + suffix;
    for (const el of many('['+source+']')) labels.push([el, attr, el.getAttribute(attr), el.getAttribute(source)]);
  }
  const biography = many('#about-title [lang], .profile-copy, #about .line-link [lang]');
  const sections = many('main > section, .story, .soundcheck, #design, footer');
  function setLanguage(chinese) {
    if (chinese === isZh) return;
    // Keep the current story in view when text above it changes height.
    const anchor = sections.filter(el => !el.hidden && el.getBoundingClientRect().top <= 110 && el.getBoundingClientRect().bottom > 110).pop();
    const top = anchor?.getBoundingClientRect().top;
    isZh = chinese;
    const lang = isZh ? 'zh-Hans' : 'en';
    document.documentElement.lang = lang;
    for (const [el, en, zh] of texts) el.textContent = isZh ? zh : en;
    for (const [el, attr, en, zh] of labels) el.setAttribute(attr, isZh ? zh : en);
    for (const el of biography) el.hidden = el.lang !== lang;
    const stories = document.body.classList.contains('beyond-page');
    one('.skip').textContent = isZh ? (stories ? '跳到工作之外' : '跳到个人简介') : (stories ? 'Skip to Beyond work' : 'Skip to profile');
    toggle.lang = isZh ? 'en' : 'zh-Hans';
    toggle.title = isZh ? 'Switch to English' : '切换到中文';
    one('span',toggle).textContent = isZh ? 'English' : '中文';
    setMenu(header.classList.contains('menu'));
    if (cover) one('#cover-status').textContent = '';
    if (viewer.open) showPhoto(0);
    if (anchor) {
      const shift = anchor.getBoundingClientRect().top - top;
      if (shift) window.scrollBy({top:shift,behavior:'instant'});
    }
    update();
  }
  function restoreLanguage() {
    try {
      const saved = localStorage.getItem(languageKey);
      if (saved === 'zh-Hans' || saved === 'en') setLanguage(saved === 'zh-Hans');
    } catch { /* Storage is optional in private browsing. */ }
  }
  toggle.addEventListener('click', () => {
    setLanguage(!isZh);
    try { localStorage.setItem(languageKey,document.documentElement.lang); } catch { /* Keep the in-page choice. */ }
  });
  restoreLanguage();
  toggle.hidden = false;
  window.addEventListener('pageshow', restoreLanguage);
  window.addEventListener('storage', e => { if (e.key === languageKey) restoreLanguage(); });
})();
