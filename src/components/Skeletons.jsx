export function PageSkeleton() {
  return (
    <div className="wrap page-skeleton" aria-hidden="true">
      <span className="skel skel-kicker" />
      <span className="skel skel-title" />
      <span className="skel skel-title short" />
      <span className="skel skel-line" />
      <span className="skel skel-line short" />
      <div className="skel-grid">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="card skel-card" aria-hidden="true">
      <span className="skel skel-card-title" />
      <span className="skel skel-line" />
      <span className="skel skel-line" />
      <span className="skel skel-line short" />
      <span className="skel skel-pill" />
    </div>
  );
}

export function SceneSkeleton() {
  return (
    <div className="hero-3d scene-skeleton" aria-hidden="true">
      <span className="skel skel-orb" />
    </div>
  );
}
