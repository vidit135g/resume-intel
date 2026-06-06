import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function BarChart({ data, labels, title }) {
  const colors = (data || []).map((val) => {
    if (val >= 90) return '#34A853';
    if (val >= 70) return '#4A60D1';
    if (val >= 50) return '#FBBC05';
    return '#EA4335';
  });

  const chartData = {
    labels: labels || [],
    datasets: [
      {
        label: title || 'Score',
        data: data || [],
        backgroundColor: colors.map((c) => c + '22'),
        borderColor: colors,
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    indexAxis: 'y',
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
          label: (ctx) => `${ctx.raw}/100`,
        },
      },
    },
    scales: {
      x: {
        min: 0,
        max: 100,
        grid: { color: 'rgba(0, 0, 0, 0.04)' },
        ticks: { color: 'rgba(10, 10, 10, 0.45)', font: { size: 10 } },
      },
      y: {
        grid: { display: false },
        ticks: { color: 'rgba(10, 10, 10, 0.65)', font: { size: 11, weight: 500 } },
      },
    },
  };

  return <Bar data={chartData} options={options} />;
}
