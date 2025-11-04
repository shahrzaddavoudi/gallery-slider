const slider = document.querySelector(".slider");
const prevButton = document.querySelector("#prev-btn");
const nextButton = document.querySelector("#next-btn");
const sliderImages = document.querySelectorAll(".slider-img");


let currentIndex = 0;

const updateSlider = ()=>{
  slider.style.transform= `translateX(-${currentIndex * 100}%)`;

}


updateSlider()


const getNext= () =>{
  currentIndex =currentIndex+1

  if(currentIndex > sliderImages.length-1){
    currentIndex=0;
  }
  updateSlider()
}



const getPrevButton =()=>{
  currentIndex -=1
  if(currentIndex <0){
    currentIndex= sliderImages.length-1
  }

  updateSlider()
}


nextButton.addEventListener('click', getNext)
prevButton.addEventListener('click', getPrevButton)

setInterval(getNext, 3000)