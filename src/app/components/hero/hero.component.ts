import { Component, ElementRef, OnInit, OnDestroy, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA } from '../../portfolio-config';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  glowColor: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit, OnDestroy {
  portfolioData = PORTFOLIO_DATA;
  activeRoleIndex = 0;
  private roleInterval: any;

  @ViewChild('particleCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  private ctx!: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private animationFrameId: number = 0;
  private maxParticles = 80; // Higher density for highlighted node effect
  private connectionDistance = 125;
  mouse = { x: -1000, y: -1000, active: false };

  ngOnInit() {
    this.roleInterval = setInterval(() => {
      this.activeRoleIndex = (this.activeRoleIndex + 1) % this.portfolioData.roles.length;
    }, 2500);

    this.initCanvas();
  }

  ngOnDestroy() {
    if (this.roleInterval) clearInterval(this.roleInterval);
    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
  }

  private initCanvas() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    this.resizeCanvas();
    this.createParticles();
    this.animate();
  }

  @HostListener('window:resize')
  resizeCanvas() {
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.parentElement?.getBoundingClientRect();
    canvas.width = rect?.width || window.innerWidth;
    canvas.height = rect?.height || window.innerHeight;
    this.createParticles();
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    this.mouse.x = event.clientX - rect.left;
    this.mouse.y = event.clientY - rect.top;
    this.mouse.active = true;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.mouse.active = false;
  }

  private createParticles() {
    const canvas = this.canvasRef.nativeElement;
    this.particles = [];
    
    // Scale count based on device width
    const count = window.innerWidth < 768 ? 35 : this.maxParticles;

    for (let i = 0; i < count; i++) {
      const radius = Math.random() * 2.5 + 1.5; // Slightly larger nodes
      const rand = Math.random();
      
      // Cyberpunk palette colors
      let color = 'rgba(0, 242, 254, 0.7)'; // Cyan
      let glow = 'rgba(0, 242, 254, 0.4)';
      
      if (rand > 0.66) {
        color = 'rgba(255, 0, 85, 0.7)'; // Magenta
        glow = 'rgba(255, 0, 85, 0.4)';
      } else if (rand > 0.33) {
        color = 'rgba(0, 255, 102, 0.7)'; // Green
        glow = 'rgba(0, 255, 102, 0.4)';
      }

      this.particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.0, // Faster movement
        vy: (Math.random() - 0.5) * 1.0,
        radius: radius,
        color: color,
        glowColor: glow
      });
    }
  }

  private animate() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw HUD background grid lines
    this.drawHUDGrid();

    // Update and draw particles
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      // Draw glowing particle
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = p.glowColor;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.fill();
      this.ctx.shadowBlur = 0; // Reset shadow for lines
    });

    // Draw connecting lines
    for (let i = 0; i < this.particles.length; i++) {
      const p1 = this.particles[i];
      
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        
        if (dist < this.connectionDistance) {
          const alpha = (1 - dist / this.connectionDistance) * 0.3; // Higher visibility
          this.ctx.strokeStyle = `rgba(0, 242, 254, ${alpha * 0.75})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.stroke();
        }
      }

      // Connect to mouse
      if (this.mouse.active) {
        const mDist = Math.hypot(p1.x - this.mouse.x, p1.y - this.mouse.y);
        if (mDist < this.connectionDistance + 40) {
          const alpha = (1 - mDist / (this.connectionDistance + 40)) * 0.55;
          this.ctx.strokeStyle = `rgba(255, 0, 85, ${alpha})`;
          this.ctx.lineWidth = 1.2;
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(this.mouse.x, this.mouse.y);
          this.ctx.stroke();
        }
      }
    }

    // Draw radar crosshair overlay at mouse coordinates (Robocop look!)
    if (this.mouse.active) {
      this.drawHUDTargeting();
    }

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  private drawHUDGrid() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx.strokeStyle = 'rgba(0, 242, 254, 0.03)';
    this.ctx.lineWidth = 0.5;
    
    // Draw 4 distinct layout cross sections
    this.ctx.beginPath();
    // Center vertical
    this.ctx.moveTo(canvas.width / 2, 0);
    this.ctx.lineTo(canvas.width / 2, canvas.height);
    // Center horizontal
    this.ctx.moveTo(0, canvas.height / 2);
    this.ctx.lineTo(canvas.width, canvas.height / 2);
    this.ctx.stroke();
  }

  private drawHUDTargeting() {
    this.ctx.shadowBlur = 0;
    
    // Outer dashed target circle
    this.ctx.beginPath();
    this.ctx.arc(this.mouse.x, this.mouse.y, 50, 0, Math.PI * 2);
    this.ctx.strokeStyle = 'rgba(0, 242, 254, 0.25)';
    this.ctx.lineWidth = 0.8;
    this.ctx.setLineDash([4, 6]);
    this.ctx.stroke();
    
    // Inner solid bracket circle
    this.ctx.beginPath();
    this.ctx.arc(this.mouse.x, this.mouse.y, 16, 0, Math.PI * 2);
    this.ctx.strokeStyle = 'rgba(255, 0, 85, 0.35)';
    this.ctx.lineWidth = 1;
    this.ctx.setLineDash([]);
    this.ctx.stroke();

    // Center crosshair dot
    this.ctx.beginPath();
    this.ctx.arc(this.mouse.x, this.mouse.y, 2, 0, Math.PI * 2);
    this.ctx.fillStyle = '#ff0055';
    this.ctx.fill();
  }
}
