const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0px)";

}

});

});

document.querySelectorAll(".card,.work-card,.why-grid div,.contact-box").forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(40px)";
el.style.transition="0.8s";

observer.observe(el);

});