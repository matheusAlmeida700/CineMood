import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  Film,
  Clapperboard,
  Video,
  Tv,
  Monitor,
  Ticket,
  Music,
  Star,
  Building,
} from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  originalX: number;
  originalY: number;
  icon: React.ComponentType<any>;
  rotation: number;
  rotationSpeed: number;
}

const cinemaIcons = [
  Camera, // Câmera de filmagem
  Film, // Rolo de filme clássico
  Clapperboard, // Claquete
  Video, // Câmera de vídeo digital
  Tv, // Tela/monitor para exibição
  Monitor, // Projetor (usando Monitor como alternativa)
  Ticket, // Ingresso de cinema
  Music, // Trilha sonora
  Star, // Estrelas de cinema
  Building, // Teatro/sala de cinema
];

const CinemaParticles: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number>();
  const [particles, setParticles] = useState<Particle[]>([]);
  const mouse = useRef({ x: 0, y: 0, isMoving: false });
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const initParticles = () => {
      const particleCount = Math.floor(
        (window.innerWidth * window.innerHeight) / 12000
      );
      const newParticles: Particle[] = [];

      for (let i = 0; i < particleCount; i++) {
        const particle: Particle = {
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.07,
          vy: (Math.random() - 0.5) * 0.05,
          size: Math.random() * 20 + 16,
          originalX: 0,
          originalY: 0,
          icon: cinemaIcons[Math.floor(Math.random() * cinemaIcons.length)],
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 2,
        };
        particle.originalX = particle.x;
        particle.originalY = particle.y;
        newParticles.push(particle);
      }

      particlesRef.current = newParticles;
      setParticles([...newParticles]);
    };

    const animate = () => {
      particlesRef.current.forEach((particle) => {
        // Mouse interaction
        const dx = mouse.current.x - particle.x;
        const dy = mouse.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120 && mouse.current.isMoving) {
          const force = (120 - distance) / 120;
          const angle = Math.atan2(dy, dx);
          particle.vx -= Math.cos(angle) * force * 0.03;
          particle.vy -= Math.sin(angle) * force * 0.03;
        }

        // Continuous movement - particles always move
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Update rotation
        particle.rotation += particle.rotationSpeed;

        // Boundary check with wrap around
        if (particle.x < -50) {
          particle.x = window.innerWidth + 50;
        }
        if (particle.x > window.innerWidth + 50) {
          particle.x = -50;
        }
        if (particle.y < -50) {
          particle.y = window.innerHeight + 50;
        }
        if (particle.y > window.innerHeight + 50) {
          particle.y = -50;
        }
      });

      setParticles([...particlesRef.current]);
      animationFrameId.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      mouse.current.isMoving = true;
    };

    const handleMouseLeave = () => {
      mouse.current.isMoving = false;
    };

    const handleResize = () => {
      initParticles();
    };

    initParticles();
    animate();

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden z-40"
      style={{ background: "#212121" }}
    >
      {particles.map((particle) => {
        const Icon = particle.icon;
        return (
          <div
            key={particle.id}
            className="absolute transition-opacity duration-300"
            style={{
              left: particle.x - particle.size / 2,
              top: particle.y - particle.size / 2,
              transform: `rotate(${particle.rotation}deg)`,
              opacity:
                mouse.current.isMoving &&
                Math.sqrt(
                  Math.pow(mouse.current.x - particle.x, 2) +
                    Math.pow(mouse.current.y - particle.y, 2)
                ) < 120
                  ? 0.8
                  : 0.4,
            }}
          >
            <Icon
              size={particle.size}
              color="#303030"
              className="drop-shadow-sm transition-all duration-200 hover:scale-110"
            />
          </div>
        );
      })}

      {/* Connection lines - only show when mouse is moving */}
      {mouse.current.isMoving && (
        <svg
          className="absolute inset-0 pointer-events-none"
          width="100%"
          height="100%"
        >
          {particles.map((particle, i) =>
            particles.slice(i + 1).map((otherParticle, j) => {
              const dx = particle.x - otherParticle.x;
              const dy = particle.y - otherParticle.y;
              const distance = Math.sqrt(dx * dx + dy * dy);

              if (distance < 80) {
                const opacity = Math.max(0, ((80 - distance) / 80) * 0.15);
                return (
                  <line
                    key={`${i}-${j}`}
                    x1={particle.x}
                    y1={particle.y}
                    x2={otherParticle.x}
                    y2={otherParticle.y}
                    stroke="#303030"
                    strokeWidth="1"
                    opacity={opacity}
                  />
                );
              }
              return null;
            })
          )}
        </svg>
      )}
    </div>
  );
};

export default CinemaParticles;
