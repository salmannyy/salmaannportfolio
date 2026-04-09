export function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div
        className="bg-orb"
        style={{
          width: '500px',
          height: '500px',
          top: '-10%',
          right: '-10%',
          background: 'rgba(59,130,246,0.06)',
        }}
      ></div>
      <div
        className="bg-orb"
        style={{
          width: '400px',
          height: '400px',
          bottom: '20%',
          left: '-5%',
          background: 'rgba(139,92,246,0.05)',
        }}
      ></div>
      <div
        className="bg-orb"
        style={{
          width: '300px',
          height: '300px',
          top: '50%',
          right: '20%',
          background: 'rgba(6,182,212,0.04)',
        }}
      ></div>
      <div
        className="fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.03) 0%, transparent 60%)',
        }}
      ></div>
    </div>
  );
}
