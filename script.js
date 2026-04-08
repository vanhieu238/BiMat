const heartBtn = document.getElementById('clickMe');
const secretContent = document.getElementById('secretContent');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

heartBtn.addEventListener('click', function() {
    // 1. Ẩn nút trái tim
    heartBtn.style.display = 'none';

    // 2. Tạo hiệu ứng nổ tung (Pháo hoa trái tim)
    createExplosion();

    // 3. Hiện nội dung bí mật sau một khoảng trễ ngắn
    setTimeout(() => {
        secretContent.classList.add('show');
        document.body.style.background = '#ffc3a0'; // Đổi màu nền sáng lên
        document.body.style.transition = '2s';
    }, 500);
});

function createExplosion() {
    const particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            vx: (Math.random() - 0.5) * 15,
            vy: (Math.random() - 0.5) * 15,
            size: Math.random() * 15 + 5,
            color: '#ff4d6d'
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, index) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // trọng lực
            p.size *= 0.96; // nhỏ dần

            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            if (p.size < 0.5) particles.splice(index, 1);
        });

        if (particles.length > 0) requestAnimationFrame(animate);
    }
    animate();
}

function resetPage() {
    location.reload();
}