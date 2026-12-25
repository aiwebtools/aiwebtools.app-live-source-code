import wings from '@/assets/awt-access-gate-angel-portal.webp.asset.json';

const PARTICLES = Array.from({ length: 22 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: `${(index % 7) * -1.3}s`,
  duration: `${7 + (index % 5) * 2}s`,
}));

/** Celestial backdrop: angel wings and nebula artwork, rotating galaxy, light rays, living portal and entry burst. */
export default function GatePortal({ opening }: { opening: boolean }) {
  return <div className="awt-gate-portal" data-opening={opening} aria-hidden="true">
    <div className="awt-gate-wings" style={{ backgroundImage: `url(${wings.url})` }} />
    <div className="awt-gate-galaxy" />
    <div className="awt-gate-rays" />
    <div className="awt-gate-ring"><i /><i /><i /></div>
    <div className="awt-gate-particles">{PARTICLES.map((particle, index) => <i key={index} style={{ left: particle.left, top: particle.top, animationDelay: particle.delay, animationDuration: particle.duration }} />)}</div>
    <div className="awt-gate-burst" />
  </div>;
}
