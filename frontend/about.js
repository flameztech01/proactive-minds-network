const hbg=document.getElementById('hamburger'),mnav=document.getElementById('mobileNav');
hbg.addEventListener('click',()=>{
  hbg.classList.toggle('open');
  mnav.classList.toggle('open');
  document.body.style.overflow=mnav.classList.contains('open')?'hidden':'';
});
function closeMenu(){
  hbg.classList.remove('open');mnav.classList.remove('open');
  document.body.style.overflow='';
}