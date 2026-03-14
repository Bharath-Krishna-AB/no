// Initialize GSAP Timeline
const tl = gsap.timeline();

// Hero Text Reveal Animation
tl.fromTo(".hero-text span", 
    { y: 100, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)" }
)
// Subtitle fadeIn
.fromTo(".subtitle", 
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
    "-=0.4"
)
// Message Card Float up
.to(".message-card", 
    { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
    "-=0.4"
)
// Buttons scale in
.fromTo(".btn", 
    { scale: 0, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.5, stagger: 0.2, ease: "back.out(1.5)" },
    "-=0.2"
);

// Floating Hearts Background Animation
function createHearts() {
    const container = document.getElementById("heart-container");
    const numHearts = 15;

    for (let i = 0; i < numHearts; i++) {
        const heart = document.createElement("div");
        heart.classList.add("floating-heart");
        heart.innerHTML = ["🤍", "💖", "💕", "🌸"][Math.floor(Math.random() * 4)];
        
        // Randomize initial position
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight + window.innerHeight;
        
        heart.style.left = `${startX}px`;
        heart.style.top = `${startY}px`;
        
        // Randomize scale
        const scale = 0.5 + Math.random() * 1;
        heart.style.transform = `scale(${scale})`;
        
        container.appendChild(heart);
        
        // Animate with GSAP
        gsap.to(heart, {
            y: `-${window.innerHeight + 100}`,
            x: `+=${(Math.random() - 0.5) * 200}`,
            rotation: (Math.random() - 0.5) * 360,
            duration: 8 + Math.random() * 10,
            repeat: -1,
            ease: "none",
            delay: Math.random() * 5
        });
    }
}

createHearts();

// Interactive "No" Button (Runs away when hovered)
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseenter", () => {
    // Calculate random position within constraints
    const x = (Math.random() - 0.5) * 300;
    const y = (Math.random() - 0.5) * 300;
    
    gsap.to(noBtn, {
        x: x,
        y: y,
        duration: 0.3,
        ease: "power2.out"
    });
});

// "Yes" Button Click Animation
const yesBtn = document.getElementById("yesBtn");
const overlay = document.getElementById("successOverlay");

yesBtn.addEventListener("click", () => {
    // Burst animation
    gsap.to(".content", {
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        ease: "power2.in"
    });
    
    gsap.to(overlay, {
        opacity: 1,
        pointerEvents: "all",
        duration: 0.8,
        delay: 0.3,
        ease: "power2.out"
    });
    
    // Animate overlay text
    gsap.fromTo(".success-overlay h2",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.6, ease: "back.out(1.5)" }
    );
    
    gsap.fromTo(".success-overlay p",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.8, ease: "power2.out" }
    );
    
    gsap.fromTo(".big-heart",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, delay: 1, ease: "elastic.out(1, 0.3)" }
    );
});
