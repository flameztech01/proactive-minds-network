const partnersTrack = document.querySelector('.partners-track');
const partnerSlides = document.querySelectorAll('.partner-slide');
const partnersPrev = document.querySelector('.partners-btn.prev');
const partnersNext = document.querySelector('.partners-btn.next');

let partnerIndex = 0;
const visiblePartners = 5;
const partnerWidth = partnerSlides[0].offsetWidth + 40;

let partnerAuto;

function updatePartners(){
  partnersTrack.style.transform = `translateX(-${partnerIndex * partnerWidth}px)`;
}

function startAutoPartners(){
  partnerAuto = setInterval(()=>{
    if(partnerIndex < partnerSlides.length - visiblePartners){
      partnerIndex++;
    } else{
      partnerIndex = 0;
    }
    updatePartners();
  }, 2500);
}

function stopAutoPartners(){
  clearInterval(partnerAuto);
}

partnersNext.addEventListener('click',()=>{
  stopAutoPartners();
  if(partnerIndex < partnerSlides.length - visiblePartners){
    partnerIndex++;
  } else{
    partnerIndex = 0;
  }
  updatePartners();
  startAutoPartners();
});

partnersPrev.addEventListener('click',()=>{
  stopAutoPartners();
  if(partnerIndex > 0){
    partnerIndex--;
  } else{
    partnerIndex = partnerSlides.length - visiblePartners;
  }
  updatePartners();
  startAutoPartners();
});

document.querySelector('.partners-carousel').addEventListener('mouseenter', stopAutoPartners);
document.querySelector('.partners-carousel').addEventListener('mouseleave', startAutoPartners);

startAutoPartners();