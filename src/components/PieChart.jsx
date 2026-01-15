import { useEffect, useRef } from 'react';

function PieChart({ percent, label, size = 100, color = '#e1ff28' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const radius = size / 2 - 6;
    const center = size / 2;

    ctx.clearRect(0, 0, size, size);

    // Background circle
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Progress circle
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (2 * Math.PI * percent) / 100;

    ctx.beginPath();
    ctx.arc(center, center, radius, startAngle, endAngle);
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.stroke();
  }, [percent, size, color]);

  return (
    <div className="pie-chart col-xl-3 col-lg-3 col-md-3 col-sm-6 col-6">
      <div className="chart">
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
        />
        <span className="percent">{percent}%</span>
      </div>

      <div className="skills-description">
        <h6>{label}</h6>
      </div>
    </div>
  );
}

export default PieChart;
