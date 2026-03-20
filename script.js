//mapeando elementos
const prevButton = document.querySelector(".prevButton");
const nextButton = document.querySelector(".nextButton");
const arraySlides = document.querySelectorAll(".slide");
let index = 0;
let lastSlide = arraySlides.length - 1
const ul = document.querySelector("ul");


//função passar slide
function changeSlide(){
    let activeSlide = document.querySelector(".slide.active");
    activeSlide.classList.remove("active");
    arraySlides[index].classList.add("active"); 

    let activeBullet = document.querySelector("li.active");
    activeBullet.classList.remove("active");
    arrayBullets[index].classList.add("active");
}


//botões de navegação
nextButton.onclick = () => {
    if(index < lastSlide){
        index = index + 1;
    changeSlide();
    }else{
        index = 0
        changeSlide();
    }   
}

prevButton.onclick = () => {
    if(index > 0){
        index = index - 1;
        changeSlide();
    }else{
        index = lastSlide
        changeSlide();
    }
    
}

// loop for para criar bullets
for(let i = 0; i < arraySlides.length; i++){
    let li = document.createElement("li");
    ul.appendChild(li);
}

document.querySelector("li").classList.add("active");

const arrayBullets = document.querySelectorAll("li");

arrayBullets.forEach((bullet, i) => {
    bullet.onclick = () => {
        index = i;
        changeSlide()
    }
})