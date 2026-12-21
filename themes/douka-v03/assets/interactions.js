/* douka: lightweight, same-origin interactions */
(function () {
  'use strict';
  var key = 'douka-color-mode';
  function systemMode() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  function remembered() {
    try { var stored=window.localStorage.getItem(key); return stored === 'light' || stored === 'dark' ? stored : null; }
    catch (err) { return null; }
  }
  var choice = remembered();
  var mode = choice || systemMode();
  document.documentElement.setAttribute('data-theme', mode);
  function refreshButton() {
    var button=document.querySelector('.theme-toggle');
    if (!button) return;
    var toDark=mode === 'light';
    var label=toDark ? 'ダークモードに切り替える' : 'ライトモードに切り替える';
    button.setAttribute('aria-label',label);
    button.setAttribute('title',label);
    var icon=button.querySelector('span');
    if (icon) icon.textContent=toDark ? '☾' : '☀';
  }
  function scrollSetup() {
    var rail=document.querySelector('.reading-rail');
    var topButton=document.querySelector('.back-to-top');
    if (!rail || !topButton) return;
    var marks=rail.querySelectorAll('.rail-mark');
    function update() {
      var limit=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
      var position=Math.max(0,window.scrollY || 0);
      var share=limit ? Math.min(1,position/limit) : 0;
      var index=Math.min(4,Math.floor(share*5));
      rail.hidden=limit < 160;
      rail.setAttribute('aria-valuenow',String(Math.round(share*100)));
      for (var i=0;i<marks.length;i++) marks[i].classList.toggle('is-active',i===index);
      topButton.hidden=position < 220;
    }
    topButton.addEventListener('click',function () {
      var reduce=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({top:0,behavior:reduce?'instant':'smooth'});
    });
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    update();
  }
  function ready() {
    refreshButton();
    var button=document.querySelector('.theme-toggle');
    if (button) button.addEventListener('click',function () {
      mode=mode==='light'?'dark':'light';
      document.documentElement.setAttribute('data-theme',mode);
      try { window.localStorage.setItem(key,mode); } catch (err) { /* private mode */ }
      refreshButton();
    });
    scrollSetup();
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',ready);
  else ready();
  if (window.matchMedia) {
    var preference=window.matchMedia('(prefers-color-scheme: dark)');
    if (preference.addEventListener) preference.addEventListener('change',function() {
      if (!remembered()) { mode=systemMode(); document.documentElement.setAttribute('data-theme',mode); refreshButton(); }
    });
  }
})();
