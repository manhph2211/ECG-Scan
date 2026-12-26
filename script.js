"use strict";
const dialog=document.getElementById("lightbox"), image=document.getElementById("lightbox-image");
document.querySelectorAll("[data-image]").forEach(button=>button.addEventListener("click",()=>{
  image.src=button.dataset.image;
  image.alt=button.querySelector("img").alt;
  if(typeof dialog.showModal==="function")dialog.showModal();
  else dialog.setAttribute("open","");
}));
document.getElementById("close-lightbox").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close()});
document.querySelectorAll("[data-copy]").forEach(button=>button.addEventListener("click",async()=>{
  const text=document.getElementById(button.dataset.copy).textContent;
  const status=document.getElementById("copy-status");
  try{
    if(navigator.clipboard && window.isSecureContext)await navigator.clipboard.writeText(text);
    else{const el=document.createElement("textarea");el.value=text;el.style.position="fixed";el.style.opacity="0";document.body.append(el);el.select();if(!document.execCommand("copy"))throw new Error("copy unavailable");el.remove()}
    button.textContent="Copied!";status.textContent="Copied to clipboard.";
  }catch{button.textContent="Select to copy";status.textContent="Copy failed. Select the code and copy manually."}
  setTimeout(()=>button.textContent="Copy",2000);
}));
