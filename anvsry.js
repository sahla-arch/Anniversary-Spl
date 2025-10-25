  const hearts = document.querySelector('.hearts');
        for (let i = 0; i < 15; i++) {
            const span = document.createElement('span');
            span.textContent = '♥';
            span.style.left = Math.random() * 100 + 'vw';
            span.style.animationDuration = (3 + Math.random() * 4) + 's';
            span.style.fontSize = (1 + Math.random() * 2) + 'rem';
            hearts.appendChild(span);
        }