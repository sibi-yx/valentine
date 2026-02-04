// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Elements
    const questionPage = document.getElementById('question-page');
    const celebrationPage = document.getElementById('celebration-page');
    const giftPage = document.getElementById('gift-page');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const giftBoxes = document.querySelectorAll('.gift-box');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close');
    const musicToggle = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bgMusic');
    
    let musicPlaying = false;

    // Music Control
    musicToggle.addEventListener('click', function() {
        if (musicPlaying) {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
            musicPlaying = false;
        } else {
            bgMusic.play();
            musicToggle.classList.add('playing');
            musicPlaying = true;
        }
    });

    // Auto-play music on first interaction (some browsers block autoplay)
    document.body.addEventListener('click', function() {
        if (!musicPlaying) {
            bgMusic.play().then(() => {
                musicToggle.classList.add('playing');
                musicPlaying = true;
            }).catch(err => {
                console.log('Autoplay prevented');
            });
        }
    }, { once: true });

    // Yes Button - Show celebration then navigate to Gift Page
    yesBtn.addEventListener('click', function() {
        // Add celebration effect
        yesBtn.style.transform = 'scale(1.2)';
        
        // Hide question page
        setTimeout(() => {
            questionPage.classList.remove('active');
            celebrationPage.classList.add('active');
            createConfetti();
        }, 300);

        // Show gift page after 2 seconds
        setTimeout(() => {
            celebrationPage.classList.remove('active');
            giftPage.classList.add('active');
        }, 2300); // 300ms button animation + 2000ms celebration = 2300ms
    });

    // No Button - Move away from cursor/touch
    noBtn.addEventListener('mouseenter', function() {
        moveButton(noBtn);
    });

    noBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        moveButton(noBtn);
    });

    // ALSO add click event for mobile devices
    noBtn.addEventListener('click', function(e) {
        e.preventDefault();
        moveButton(noBtn);
    });

    function moveButton(button) {
        button.classList.add('moving');
        
        // Get viewport dimensions
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const buttonRect = button.getBoundingClientRect();
        
        // Calculate available space with padding
        const padding = 20;
        const maxX = viewportWidth - buttonRect.width - padding;
        const maxY = viewportHeight - buttonRect.height - padding;
        
        // Get current position
        const currentX = buttonRect.left;
        const currentY = buttonRect.top;
        
        // Minimum distance to move
        const minDistance = 100;
        
        let newX, newY;
        let attempts = 0;
        const maxAttempts = 10;
        
        // Generate random position far enough from current position
        do {
            newX = Math.random() * maxX;
            newY = Math.random() * maxY;
            attempts++;
        } while (
            attempts < maxAttempts &&
            (Math.abs(newX - currentX) < minDistance || Math.abs(newY - currentY) < minDistance)
        );
        
        // Ensure the button stays within bounds
        newX = Math.max(padding, Math.min(newX, maxX));
        newY = Math.max(padding, Math.min(newY, maxY));
        
        // Apply new position with fixed positioning
        button.style.position = 'fixed';
        button.style.left = newX + 'px';
        button.style.top = newY + 'px';
        button.style.transform = 'translate(0, 0)';
        
        setTimeout(() => {
            button.classList.remove('moving');
        }, 500);
    }

    // Gift Boxes - Open and Show Modal
    giftBoxes.forEach(box => {
        box.addEventListener('click', function() {
            const giftNumber = this.getAttribute('data-gift');
            const modal = document.getElementById('modal-' + giftNumber);
            
            // Add opening animation to box
            this.classList.add('opening');
            
            // Show modal after animation
            setTimeout(() => {
                modal.classList.add('active');
            }, 600);
        });
    });

    // Close Modal Buttons
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modalNumber = this.getAttribute('data-modal');
            const modal = document.getElementById('modal-' + modalNumber);
            const giftBox = document.querySelector(`[data-gift="${modalNumber}"]`);
            
            modal.classList.remove('active');
            
            // Reset gift box animation
            setTimeout(() => {
                giftBox.classList.remove('opening');
            }, 500);
        });
    });

    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                const modalId = modal.id.split('-')[1];
                const giftBox = document.querySelector(`[data-gift="${modalId}"]`);
                
                modal.classList.remove('active');
                
                setTimeout(() => {
                    giftBox.classList.remove('opening');
                }, 500);
            }
        });
    });

    // Confetti Effect
    function createConfetti() {
        const colors = ['#FF1493', '#FF69B4', '#FFB6C1', '#FFC0CB', '#FFD700', '#fff'];
        const confettiCount = 150;
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = Math.random() * window.innerWidth + 'px';
                confetti.style.top = '-10px';
                confetti.style.opacity = '1';
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
                confetti.style.zIndex = '9999';
                confetti.style.pointerEvents = 'none';
                confetti.style.borderRadius = '50%';
                
                document.body.appendChild(confetti);
                
                const fallDuration = 3000 + Math.random() * 2000;
                const fallDistance = window.innerHeight + 10;
                const sway = (Math.random() - 0.5) * 300;
                
                confetti.animate([
                    { 
                        transform: `translateY(0px) translateX(0px) rotate(0deg)`,
                        opacity: 1
                    },
                    { 
                        transform: `translateY(${fallDistance}px) translateX(${sway}px) rotate(${Math.random() * 720}deg)`,
                        opacity: 0
                    }
                ], {
                    duration: fallDuration,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                });
                
                setTimeout(() => {
                    confetti.remove();
                }, fallDuration);
            }, i * 20);
        }
    }

    // Add sparkle effect to title
    const title = document.querySelector('.title');
    setInterval(() => {
        const sparkle = document.createElement('span');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.animation = 'sparkle 1s ease-out forwards';
        sparkle.style.pointerEvents = 'none';
        
        title.style.position = 'relative';
        title.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }, 2000);

    // Add sparkle animation
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes sparkle {
            0% {
                transform: translateY(0) scale(0);
                opacity: 1;
            }
            100% {
                transform: translateY(-50px) scale(1);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Keyboard support
    document.addEventListener('keydown', function(e) {
        // Escape key closes modals
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (modal.classList.contains('active')) {
                    const modalId = modal.id.split('-')[1];
                    const giftBox = document.querySelector(`[data-gift="${modalId}"]`);
                    
                    modal.classList.remove('active');
                    
                    setTimeout(() => {
                        giftBox.classList.remove('opening');
                    }, 500);
                }
            });
        }
        
        // Enter key on Yes button
        if (e.key === 'Enter' && questionPage.classList.contains('active')) {
            yesBtn.click();
        }
    });

    // Add hover effect to gift boxes
    giftBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotateY(5deg)';
        });
        
        box.addEventListener('mouseleave', function() {
            if (!this.classList.contains('opening')) {
                this.style.transform = 'scale(1) rotateY(0deg)';
            }
        });
    });

    // Prevent right-click on images (optional - for photo protection)
    document.querySelectorAll('.gift-photo').forEach(img => {
        img.addEventListener('contextmenu', e => e.preventDefault());
    });

    // Loading animation complete
    console.log('💕 Valentine\'s website loaded successfully! 💕');
});