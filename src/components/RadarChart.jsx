import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function RadarChart({ data, labels, title }) {
  const chartData = {
    labels: labels || ['Skills', 'Experience', 'Responsibility', 'Certifications', 'Education'],
    datasets: [
      {
        label: title || 'Match Score',
        data: data || [0, 0, 0, 0, 0],
        backgroundColor: 'rgba(74, 96, 209, 0.12)',
        borderColor: '#4A60D1',
        borderWidth: 2,
        pointBackgroundColor: '#4A60D1',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#0a0a0a',
        bodyColor: 'rgba(10, 10, 10, 0.65)',
        borderColor: 'rgba(0, 0, 0, 0.08)',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.raw}/100`,
        },
      },
    },
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: {
          stepSize: 20,
          color: 'rgba(10, 10, 10, 0.45)',
          backdropColor: 'transparent',
          font: { size: 10 },
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        angleLines: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        pointLabels: {
          color: 'rgba(10, 10, 10, 0.65)',
          font: { size: 11, weight: 500 },
        },
      },
    },
  };

  return <Radar data={chartData} options={options} />;
}
