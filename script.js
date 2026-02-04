// tlačítko NE
document.getElementById("noBtn").addEventListener("click", function() {
    alert("Tak to zkus znovu... 😉");
});

// tlačítko ANO
document.getElementById("yesBtn").addEventListener("click", function() {
    document.body.innerHTML = "<h1>Děkuju lásko! 💖❤️ Jsi moje všechno! 😘</h1>";

    // Spustit hudbu (pokud ještě neběží)
    let music = document.getElementById("music");
    if(music) music.play();

    // Animace srdíček
    setInterval(function() {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.fontSize = 20 + Math.random() * 30 + "px";
        heart.innerHTML = "❤️";
        document.body.appendChild(heart);

        // smaže srdíčko po 4 sekundách
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }, 300);
});
