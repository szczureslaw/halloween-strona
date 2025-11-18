document.addEventListener('DOMContentLoaded', () => {
    // Latające duchy
    const ghosts = document.querySelectorAll('.ghost');
    ghosts.forEach(ghost => {
        setInterval(() => {
            ghost.style.left = Math.random() * window.innerWidth + 'px';
            ghost.style.animation = 'none';
            setTimeout(() => { ghost.style.animation = ''; }, 100);
        }, Math.random() * 20000 + 10000);
    });

    // Jumpscare
    document.getElementById('jumpscare-btn').addEventListener('click', () => {
        document.body.style.background = '#000';
        document.body.innerHTML = '<img src="https://i.imgur.com/7g3F2.jpg" style="position:fixed;top:0;left:0;width:100vw;height:100vh;object-fit:cover;z-index:9999;">';
        document.getElementById('scream').volume = 1.0;
        document.getElementById('scream').play();
    });
});

function playAmbient() {
    const ambient = document.getElementById('ambient');
    ambient.volume = 0.4;
    ambient.play();
}

function stopAmbient() {
    document.getElementById('ambient').pause();
}
