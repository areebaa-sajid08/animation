var char1 = document.getElementById("char1");
var char2 = document.getElementById("char2");

var left = 0;
var right = 0;
Swal.fire({
    title: "Character 1",
    html: "Press D for left side move <br> Press A for right side move <br> Press space key for fight!",
    icon: "success"
}).then(() => {
    Swal.fire({
        title: "Character 2",
        html: "Press leftKey for left side move <br>Press rightKey for right side move <br>Press ctrl key for fight!",
        icon: "success",
    });
});
function animateCharacter() {
    // console.log(event.keyCode);

    if (event.keyCode == 68 && left < 1500) {
        left = left + 10
        char1.style.left = left + "px"
        char1.src = "https://www.fightersgeneration.com/nx3/char/persona4arena/s/aigis-run.gif"
        char1.style.transform = "scaleX(-1)"
        setTimeout(() => {
            char1.src = 'https://www.fightersgeneration.com/nf2/char/aigis-persona4arena-stance-face-right.gif'
        }, 1000)

    }
    if (event.keyCode == 65 && left > 10) {
        left = left - 10
        char1.style.left = left + "px"
        char1.style.transform = "scaleX(1)"
        char1.src = "https://www.fightersgeneration.com/nx3/char/persona4arena/s/aigis-run.gif"
        setTimeout(() => {
            char1.src = 'https://www.fightersgeneration.com/nf2/char/aigis-persona4arena-stance-face-right.gif'
        }, 1000)
    }
    if (event.keyCode === 32) {
        char1.src = "https://www.fightersgeneration.com/nx3/char/persona4arena/s/aigis-twirl.gif"
        setTimeout(() => {
            char1.src = 'https://www.fightersgeneration.com/nf2/char/aigis-persona4arena-stance-face-right.gif'
        }, 1500)
    }
    if (event.keyCode == 37 && right < 1500) {
        right = right + 10
        char2.style.right = right + "px"
        char2.src = "https://www.fightersgeneration.com/characters/chonshu-walkf.gif"
        char2.style.transform = "scaleX(-1)"
        setTimeout(() => {
            char2.src = 'https://www.fightersgeneration.com/characters/chonshu-power.gif'
        }, 1000);
    }
    if (event.keyCode == 39 && right > 10) {
        right = right - 10
        char2.style.right = right + "px"
        char2.style.transform = "scaleX(1)"
        setTimeout(() => {
            char2.src = 'https://www.fightersgeneration.com/characters/chonshu-power.gif'
        }, 1000);
    }
    if (event.keyCode === 17) {
        char2.src = "https://www.fightersgeneration.com/characters/chonshu-upper1.gif"
        char2.style.transform = "scaleX(1)"
        setTimeout(() => {
            char2.src = 'https://www.fightersgeneration.com/characters/chonshu-power.gif'
            char2.style.transform = "scaleX(-1)"
        }, 1500)
    }

}

window.onkeydown = animateCharacter