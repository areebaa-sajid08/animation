var char1 = document.getElementById("char1");
var char2 = document.getElementById("char2");

var left = 0;
function animateChar() {
    console.log(event.keyCode);
    
    if(event.keyCode == 68 && left <1500) {
        left = left+10
        char1.style.left = left +"px"
        char1.src = "https://www.fightersgeneration.com/nx3/char/persona4arena/s/aigis-run.gif"
        char1.style.transform= "scaleX(-1)"

     }
     if(event.keyCode == 65 && left > 10) {   
        left = left -10 
        char1.style.left = left+ "px"
        char1.style.transform= "scaleX(1)"
     }
     if(event.keyCode === 32){
        char1.src = "https://www.fightersgeneration.com/nx3/char/persona4arena/s/aigis-twirl.gif"
        setTimeout(()=>{
            char1.src = 'https://www.fightersgeneration.com/nf2/char/aigis-persona4arena-stance-face-right.gif'
        },2000)
     }
}   
window.onkeydown = animateChar