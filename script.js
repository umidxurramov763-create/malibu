
const cars = [
    { id: 1, image: "img/qIcvE73ZwLHg6hQ8VtUr0LhkDIY-960.jpg", text: "MALIBU PREMIER" },
    { id: 2, image: "img/3f4808b525a42a0bb340252b3c0de1d3_M.jpg", text: "SPORT DESIGN" },
    { id: 3, image: "img/malibuwhite2.jpg", text: "LUXURY CAR" },
    { id: 4, image: "img/UQAAAgI3AuA-960.jpg", text: "LEGEND STYLE" }
];

const colors = ["#ff0000", "#ffffff", "#ffd700", "#00ffcc"];

const mainImage = document.getElementById("mainImage");
const icons = document.querySelectorAll(".icon");
const typingText = document.getElementById("typing-text");


icons.forEach(icon => {
    icon.addEventListener("click", () => {
        const id = Number(icon.dataset.id);
        const car = cars.find(c => c.id === id);
        if (!car) return;

        
        mainImage.style.transition = "none";
        mainImage.style.transform = "rotate(-40deg) scale(7)";

        setTimeout(() => {
            mainImage.src = car.image;
            mainImage.style.transition = "transform 1s ease";
            mainImage.style.transform = "rotate(20deg) scale(2)";
        }, 100);

        setTimeout(() => {
            mainImage.style.transform = "rotate(0deg) scale(1)";
        }, 700);

       
        icons.forEach(i => i.classList.remove("active"));
        icon.classList.add("active");

       
        startTyping(car.text);
    });
});


mainImage.addEventListener("click", () => {
    mainImage.classList.toggle("zoom");
});


let charIndex = 0;
let typingInterval;

function startTyping(text) {
    clearInterval(typingInterval);
    typingText.textContent = "";
    charIndex = 0;


    typingText.style.color =
        colors[Math.floor(Math.random() * colors.length)];

    typingInterval = setInterval(() => {
        if (charIndex < text.length) {
            typingText.textContent += text[charIndex];
            charIndex++;
        } else {
            clearInterval(typingInterval);
        }
    }, 100);
}


startTyping(cars[0].text);

