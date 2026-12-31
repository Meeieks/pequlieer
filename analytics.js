(function(){
  "use strict";
  function track(eventName, params){
    var payload=Object.assign({page_location:window.location.href,page_title:document.title},params||{});
    if(typeof window.gtag==="function") window.gtag("event",eventName,payload);
    else if(Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({event:eventName},payload));
  }
  window.pequlieerTrack=track;
  document.addEventListener("click",function(event){
    var link=event.target.closest && event.target.closest("a[href]");
    if(!link) return;
    var href=link.getAttribute("href")||"";
    if(href.indexOf("wa.me/")!==-1) track("whatsapp_click",{link_url:link.href});
    else if(href.indexOf("request.html")!==-1) track("enquiry_form_open",{link_url:link.href});
  });
})();