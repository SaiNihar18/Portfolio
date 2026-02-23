const DashPattern = () => {
  const groups = [
    { top: '8%', left: '4%', rotate: -45, delay: 0 },
    { top: '30%', left: '7%', rotate: -30, delay: 0.5 },
    { top: '55%', left: '2%', rotate: -50, delay: 1 },
    { top: '75%', left: '9%', rotate: -35, delay: 1.5 },
    { top: '90%', left: '5%', rotate: -40, delay: 2 },
    { top: '12%', right: '4%', rotate: 45, delay: 0.3 },
    { top: '38%', right: '7%', rotate: 30, delay: 0.8 },
    { top: '60%', right: '3%', rotate: 50, delay: 1.3 },
    { top: '78%', right: '8%', rotate: 35, delay: 1.8 },
    { top: '92%', right: '5%', rotate: 40, delay: 2.2 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {groups.map((g, i) => (
        <div
          key={i}
          className="absolute animate-float"
          style={{
            top: g.top,
            left: g.left,
            right: g.right,
            '--rotate': `${g.rotate}deg`,
            animationDelay: `${g.delay}s`,
            transform: `rotate(${g.rotate}deg)`,
          } as React.CSSProperties}
        >
          <div className="flex flex-col gap-1.5">
            {[0, 1, 2, 3].map((j) => (
              <div key={j} className="w-9 h-[3px] dash-line" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashPattern;
