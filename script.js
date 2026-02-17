console.log("Script conectado correctamente");

let currentScene = 0;

const scenes = [
    {
        image: "foto1.jpeg",
        text: "El día que empezamos a hablar no imaginaba que te convertirías en mi persona favorita."
    },
    {
        image: "foto2.jpeg",
        text: "Cada momento contigo se volvió un recuerdo que quiero guardar para siempre."
    },
    {
        image: "foto3.jpeg",
        text: "Y hoy quiero preguntarte algo muy importante..."
    }
];

function startLove() {
    document.querySelector(".intro").classList.add("hidden");
    document.querySelector(".love-content").classList.remove("hidden");

    let music = document.getElementById("music");
    music.volume = 0.5;
    music.play();

    loadScene();
}

function loadScene() {
    let img = document.getElementById("story-image");
    let text = document.getElementById("story-text");

    img.style.opacity = 0;

    setTimeout(() => {
        img.src = scenes[currentScene].image;
        text.innerText = scenes[currentScene].text;
        img.style.opacity = 1;
    }, 500);
}

function nextScene() {
    currentScene++;

    if (currentScene < scenes.length) {
        loadScene();
    } else {
        showChoice();
    }
}

function showChoice() {
    document.querySelector(".story-container").innerHTML = `
        <h1 style="margin-top:100px;">¿Quieres seguir escribiendo esta historia conmigo? ❤️</h1>
        <button onclick="sheSaidYes()" style="margin:20px; padding:15px 25px;">Sí, quiero 💖</button>
        <button onclick="sheSaidNo()" style="margin:20px; padding:15px 25px;">Necesito pensarlo 😅</button>
    `;
}

function sheSaidYes() {
    document.body.style.background = "black";
    document.querySelector(".story-container").innerHTML = `
        <h1 style="font-size:45px; margin-top:200px; color:pink;">
            Sabía que dirías que sí 😍❤️
        </h1>
        <h2 style="margin-top:30px;">
            Te amo infinitamente.
        </h2>
    `;
}

function sheSaidNo() {
    const btn = event.target;
    btn.style.position = "absolute";
    btn.style.left = Math.random() * 80 + "vw";
    btn.style.top = Math.random() * 80 + "vh";
}