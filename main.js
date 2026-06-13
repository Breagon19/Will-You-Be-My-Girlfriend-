onload = () =>{
    document.body.classList.remove("container");
};

const text = "I LOVE YOU❤️";
const loveText = document.getElementById("loveText");

const flowerGrowDuration = 5200; // ms → aman setelah animasi bunga
const typingSpeed = 120; // ms per karakter

setTimeout(() => {
    loveText.style.opacity = 1;
    typeWriter(text, loveText, typingSpeed);
}, flowerGrowDuration);

function typeWriter(text, element, speed) {
    let index = 0;
    element.textContent = "";

    const typing = setInterval(() => {
        element.textContent += text.charAt(index);
        index++;

        if (index >= text.length) {
            clearInterval(typing);
        }
    }, speed);
}


window.addEventListener("load", () => {
    document.getElementById("bgMusic")
        .play()
        .catch(err => console.log("Autoplay diblokir browser"));
});