<nav class="nav">
  <div class="nav-brand">
    <div class="nav-logo">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <rect x="2" y="3" width="6" height="6" rx="1"/><rect x="9" y="3" width="6" height="6" rx="1"/>
        <rect x="16" y="3" width="6" height="6" rx="1"/><rect x="2" y="10" width="6" height="6" rx="1"/>
        <rect x="9" y="10" width="6" height="6" rx="1"/><rect x="16" y="10" width="6" height="6" rx="1"/>
        <rect x="2" y="17" width="6" height="6" rx="1"/><rect x="9" y="17" width="6" height="6" rx="1"/>
      </svg>
    </div>
    <span class="nav-wordmark">AI<span class="nav-wordmark-accent">Hub</span></span>
  </div>

  <div class="nav-links">
    <a
      *ngFor="let link of navLinks"
      class="nav-link"
      [class.nav-link--active]="link === activeLink"
      (click)="activeLink = link"
    >{{ link }}</a>
  </div>

  <div class="nav-right">
    <button class="nav-docs-btn">Docs</button>
    <div class="nav-avatar">AI</div>
  </div>
</nav>
