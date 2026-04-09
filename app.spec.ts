.hero {
  position: relative;
  overflow: hidden;
  background: #0a1e3a;
  padding: 60px 48px 56px;
}

.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hero-orb {
  position: absolute;
  border-radius: 50%;
}
.hero-orb--1 {
  width: 600px;
  height: 600px;
  top: -280px;
  right: -120px;
  background: radial-gradient(circle, rgba(0, 102, 204, 0.28) 0%, transparent 65%);
}
.hero-orb--2 {
  width: 350px;
  height: 350px;
  bottom: -180px;
  left: 22%;
  background: radial-gradient(circle, rgba(0, 163, 255, 0.18) 0%, transparent 70%);
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 48px 48px;
}

.hero-content {
  position: relative;
  max-width: 900px;
}

.hero-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.4);
  margin-bottom: 20px;
  font-family: 'Sora', sans-serif;

  .sep { opacity: 0.4; }
  .active { color: rgba(255, 255, 255, 0.75); }
}

.hero-label {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #5aabff;
  background: rgba(0, 102, 204, 0.18);
  border: 1px solid rgba(90, 171, 255, 0.25);
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 18px;
  font-family: 'Sora', sans-serif;
}

.hero-headline {
  font-family: 'Sora', sans-serif;
  font-size: 44px;
  font-weight: 800;
  color: #fff;
  line-height: 1.08;
  letter-spacing: -0.03em;
  margin-bottom: 18px;

  &--accent {
    color: #5aabff;
  }
}

.hero-sub {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
  max-width: 520px;
  line-height: 1.65;
  margin-bottom: 36px;
}

.hero-stats {
  display: flex;
  gap: 40px;
}

.hero-stat {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.hero-stat-value {
  font-family: 'Sora', sans-serif;
  font-size: 26px;
  font-weight: 800;
  color: #5aabff;
  letter-spacing: -0.02em;
}

.hero-stat-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 600;
}

@media (max-width: 768px) {
  .hero { padding: 40px 20px 44px; }
  .hero-headline { font-size: 30px; }
  .hero-stats { gap: 24px; flex-wrap: wrap; }
  .hero-stat-value { font-size: 22px; }
}
