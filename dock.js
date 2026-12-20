/* phone: the bottom menu tucks away while you scroll down so it never sits on top of a card, and comes back when you scroll up, stop near the end, or reach the top */
(function(){
  var mq=matchMedia('(max-width:768px)'),last=scrollY,hid=false,t;
  function bar(){return document.querySelector('nav.tabbar')}
  function set(h){var b=bar();if(!b||h===hid)return;hid=h;b.classList.toggle('dock-away',h)}
  addEventListener('scroll',function(){
    if(!mq.matches){set(false);return}
    var y=scrollY,d=y-last,end=y+innerHeight>=document.documentElement.scrollHeight-80;
    if(y<60||end)set(false);else if(d>6)set(true);else if(d<-6)set(false);
    last=y;
  },{passive:true});
  addEventListener('focusin',function(e){var b=bar();if(b&&b.contains(e.target))set(false)});
})();
