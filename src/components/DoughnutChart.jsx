import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DoughnutChart({ data, labels, colors }) {
  const defaultColors = ['#79C9FF', '#4A60D1', '#FFACE3', '#FFF1AC', '#34A853'];
  const usedColors = colors || defaultColors;

  const chartData = {
    labels: labels || [],
    datasets: [
      {
        data: data || [],
        backgroundColor: usedColors.map((c) => c + '22'),
        borderColor: usedColors,
        borderWidth: 2,
        cutout: '65%',
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'rgba(10, 10, 10, 0.65)',
          font: { size: 11 },
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 8,
        },
      },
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
  };

  return <Doughnut data={chartData} options={options} />;
}
