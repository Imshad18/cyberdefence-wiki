// the same moving background and clock as on the home page
(() => {
    /* Particle Network Background with Mouse Interaction */
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    let w, h;
    let mouse = { x: null, y: null, radius: 150 };
    let clickRipples = [];
    
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    
    // Track mouse position globally
    document.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    
    document.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });
    
    // Click ripple effect
    document.addEventListener('click', (e) => {
      clickRipples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: 200,
        opacity: 1
      });
    });
    
    class Particle {
      constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 1.5 + 0.5;
        this.originalVx = this.vx;
        this.originalVy = this.vy;
      }
      
      update() {
        // Mouse repulsion
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const force = (mouse.radius - dist) / mouse.radius;
          
          if (dist < mouse.radius && dist > 0) {
            const angle = Math.atan2(dy, dx);
            this.vx += Math.cos(angle) * force * 0.5;
            this.vy += Math.sin(angle) * force * 0.5;
          }
        }
        
        // Click ripple repulsion
        clickRipples.forEach(ripple => {
          const dx = this.x - ripple.x;
          const dy = this.y - ripple.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < ripple.radius + 50 && dist > 0) {
            const force = (ripple.radius - dist) / ripple.radius * 2;
            const angle = Math.atan2(dy, dx);
            this.vx += Math.cos(angle) * force;
            this.vy += Math.sin(angle) * force;
          }
        });
        
        // Gradually return to original velocity
        this.vx += (this.originalVx - this.vx) * 0.05;
        this.vy += (this.originalVy - this.vy) * 0.05;
        
        this.x += this.vx;
        this.y += this.vy;
        
        // Bounce off edges
        if (this.x < 0 || this.x > w) this.vx *= -1;
        if (this.y < 0 || this.y > h) this.vy *= -1;
      }
      
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 60, 80, 0.6)';
        ctx.fill();
      }
    }
    
    function initParticles() {
      particles = [];
      const count = Math.floor((w * h) / 15000);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }
    initParticles();
    window.addEventListener('resize', initParticles);
    
    function drawLines() {
      const maxDist = 150;
      
      // Lines between particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.3;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 60, 80, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
        
        // Lines to mouse cursor
        if (mouse.x !== null && mouse.y !== null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < mouse.radius) {
            const opacity = (1 - dist / mouse.radius) * 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(255, 60, 80, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }
    
    function drawMouseCircle() {
      if (mouse.x !== null && mouse.y !== null) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 60, 80, 0.8)';
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 60, 80, 0.1)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    
    function updateRipples() {
      clickRipples = clickRipples.filter(ripple => {
        ripple.radius += 3;
        ripple.opacity -= 0.015;
        
        if (ripple.opacity > 0) {
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 60, 80, ${ripple.opacity * 0.6})`;
          ctx.lineWidth = 2;
          ctx.stroke();
          return true;
        }
        return false;
      });
    }
    
    function animate() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, w, h);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      
      drawLines();
      drawMouseCircle();
      updateRipples();
      
      requestAnimationFrame(animate);
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { particles.forEach(p => p.draw()); drawLines(); } else animate();

    /* HUD clock */
    function tick() {
      const d = new Date();
      const s = [d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()]
        .map(n => String(n).padStart(2, '0')).join(':');
      document.getElementById('hud-time').textContent = s + ' UTC';
    }
    tick(); setInterval(tick, 1000);
})();
