const DashPattern = () => {
  const dashes = [
    { top: '10%', left: '5%', rotate: -45 },
    { top: '25%', left: '8%', rotate: -30 },
    { top: '50%', left: '3%', rotate: -50 },
    { top: '70%', left: '10%', rotate: -35 },
    { top: '85%', left: '6%', rotate: -45 },
    { top: '15%', right: '5%', rotate: 45 },
    { top: '35%', right: '8%', rotate: 30 },
    { top: '55%', right: '4%', rotate: 50 },
    { top: '75%', right: '10%', rotate: 35 },
    { top: '90%', right: '6%', rotate: 45 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {dashes.map((d, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: d.top,
            left: d.left,
            right: d.right,
            transform: `rotate(${d.rotate}deg)`,
          }}
        >
          <div className="flex flex-col gap-1.5">
            {[0, 1, 2, 3].map((j) => (
              <div
                key={j}
                className="w-8 h-[3px] bg-dash rounded-full opacity-60"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashPattern;
