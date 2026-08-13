document.addEventListener('DOMContentLoaded', () => {
    console.log("Hugoiba Landing Page carregada com sucesso!");

    // --- EFEITO LOOP DO TÍTULO ---
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const text = heroTitle.textContent.trim();
        heroTitle.textContent = '';

        const letters = text.split('').map((char) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            heroTitle.appendChild(span);
            return span;
        });

        const totalLetters = letters.length;
        const letterDelay = 0.1;
        const enterAnimDuration = 0.5;
        
        const totalEnterTime = ((totalLetters - 1) * letterDelay) + enterAnimDuration; 
        const exitAnimDuration = 0.6;
        const totalExitTime = ((totalLetters - 1) * letterDelay) + exitAnimDuration;

        function runTitleAnimationCycle() {
            letters.forEach((span, index) => {
                span.className = '';
                span.style.animationDelay = `${index * letterDelay}s`;
                void span.offsetWidth; 
                span.classList.add('title-enter');
            });

            setTimeout(() => {
                letters.forEach((span, index) => {
                    const reverseIndex = (totalLetters - 1) - index;
                    span.className = '';
                    span.style.animationDelay = `${reverseIndex * letterDelay}s`;
                    void span.offsetWidth;
                    span.classList.add('title-exit-wave');
                });
            }, (totalEnterTime + 5) * 1000);

            setTimeout(() => {
                runTitleAnimationCycle();
            }, (totalEnterTime + 5 + totalExitTime + 4) * 1000);
        }

        runTitleAnimationCycle();
    }

    // --- ALGORITMO DE FOGO PIXEL ART (RETRO DOOM FIRE) ---
    const canvas = document.getElementById('fireCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const PIXEL_SIZE = 8; // Tamanho do bloco de pixel (em pixels)
        
        let cols = 0;
        let rows = 0;
        let firePixelsArray = [];

        // Paleta de cores do fogo em tom azul retro/pixel
        const palette = [
            'transparent',
            '#030712',
            '#0a192f',
            '#002266',
            '#0044cc',
            '#0066ff',
            '#00a2ff',
            '#00f3ff',
            '#e0ffff',
            '#ffffff'
        ];

        function initFire() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            cols = Math.ceil(canvas.width / PIXEL_SIZE);
            rows = Math.ceil(canvas.height / PIXEL_SIZE);
            
            firePixelsArray = new Array(cols * rows).fill(0);

            // Define a base do fogo (últimas 2 linhas de baixo com máxima intensidade)
            for (let x = 0; x < cols; x++) {
                const index1 = (rows - 1) * cols + x;
                const index2 = (rows - 2) * cols + x;
                firePixelsArray[index1] = palette.length - 1;
                firePixelsArray[index2] = palette.length - 1;
            }
        }

        function calculatePropagation() {
            for (let x = 0; x < cols; x++) {
                for (let y = 1; y < rows; y++) {
                    const srcIndex = y * cols + x;
                    const pixelValue = firePixelsArray[srcIndex];

                    if (pixelValue === 0) {
                        firePixelsArray[srcIndex - cols] = 0;
                    } else {
                        // Decaimento aleatório da chama
                        const decay = Math.floor(Math.random() * 2);
                        // Vento/Deriva horizontal aleatória (-1, 0, 1)
                        const wind = Math.floor(Math.random() * 3) - 1;
                        const destIndex = (srcIndex - cols) + wind;

                        if (destIndex >= 0 && destIndex < cols * rows) {
                            firePixelsArray[destIndex] = Math.max(0, pixelValue - decay);
                        }
                    }
                }
            }
        }

        function renderFire() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let y = 0; y < rows; y++) {
                for (let x = 0; x < cols; x++) {
                    const pixelIndex = y * cols + x;
                    const colorIndex = firePixelsArray[pixelIndex];

                    if (colorIndex > 0) {
                        ctx.fillStyle = palette[colorIndex];
                        ctx.fillRect(x * PIXEL_SIZE, y * PIXEL_SIZE, PIXEL_SIZE, PIXEL_SIZE);
                    }
                }
            }
        }

        // Controla a velocidade de renderização para dar o charme retro
        let lastTime = 0;
        function animate(time) {
            if (time - lastTime > 35) { // ~28-30 FPS para sensação arcade
                calculatePropagation();
                renderFire();
                lastTime = time;
            }
            requestAnimationFrame(animate);
        }

        window.addEventListener('resize', initFire);
        initFire();
        animate(0);
    }

    // --- SCROLL SUAVE ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});