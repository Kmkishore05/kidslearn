import '../Stats/Stat.css';
import React, { useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as Chartjs,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

Chartjs.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Stat = () => {
  // Function to set the progress of the circular chart
  const setProgress = (percent, selector, textSelector) => {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    const circle = document.querySelector(selector);
    const percentageText = document.querySelector(textSelector);

    if (circle) {
      circle.style.strokeDasharray = `${circumference} ${circumference}`;
      circle.style.strokeDashoffset = offset;
    }

    // Update the text inside the circle with the percentage
    if (percentageText) {
      percentageText.textContent = `${percent}%`;
    }
  };

  useEffect(() => {
    setProgress(59, '.progress-ring__circle--lessons', '.progress-number--lessons');
    setProgress(59, '.progress-ring__circle--assignments', '.progress-number--assignments');
    setProgress(59, '.progress-ring__circle--tests', '.progress-number--tests');
  }, []);

  return (
    <div className="dashboard-container">
      {/* Progress Cards */}
      <div className="progress-section">
        <div className="progress-card">
          <h3>Lessons</h3>
          <div className="progress-chart">
            <div className="circle">
              <svg className="progress-ring" width="120" height="120">
                <circle
                  className="progress-ring__circle-bg"
                  stroke="#f6c5a5"
                  strokeWidth="10"
                  fill="transparent"
                  r="50"
                  cx="60"
                  cy="60"
                />
                <circle
                  className="progress-ring__circle progress-ring__circle--lessons"
                  stroke="#f6a15a"
                  strokeWidth="10"
                  fill="transparent"
                  r="50"
                  cx="60"
                  cy="60"
                />
              </svg>
              <div className="progress-number progress-number--lessons">59%</div>
            </div>
          </div>
          <p className="progress-info">
            <span className="progress-info-highlight">42 of 73</span> completed
          </p>
        </div>

        <div className="progress-card">
          <h3>Assignments</h3>
          <div className="progress-chart">
            <div className="circle">
              <svg className="progress-ring" width="120" height="120">
                <circle
                  className="progress-ring__circle-bg"
                  stroke="#f5a3a3"
                  strokeWidth="10"
                  fill="transparent"
                  r="50"
                  cx="60"
                  cy="60"
                />
                <circle
                  className="progress-ring__circle progress-ring__circle--assignments"
                  stroke="#f56161"
                  strokeWidth="10"
                  fill="transparent"
                  r="50"
                  cx="60"
                  cy="60"
                />
              </svg>
              <div className="progress-number progress-number--assignments">59%</div>
            </div>
          </div>
          <p className="progress-info">
            <span className="progress-info-highlight">8 of 24</span> completed
          </p>
        </div>

        <div className="progress-card">
          <h3>Tests</h3>
          <div className="progress-chart">
            <div className="circle">
              <svg className="progress-ring" width="120" height="120">
                <circle
                  className="progress-ring__circle-bg"
                  stroke="#c3e6c6"
                  strokeWidth="10"
                  fill="transparent"
                  r="50"
                  cx="60"
                  cy="60"
                />
                <circle
                  className="progress-ring__circle progress-ring__circle--tests"
                  stroke="#6bcf74"
                  strokeWidth="10"
                  fill="transparent"
                  r="50"
                  cx="60"
                  cy="60"
                />
              </svg>
              <div className="progress-number progress-number--tests">59%</div>
            </div>
          </div>
          <p className="progress-info">
            <span className="progress-info-highlight">3 of 15</span> completed
          </p>
        </div>
      </div>
      <div className="linegraph-section">
        <div className="linegraph-container">
          <Linegraph title="Space" data={spaceChartData} />
          <Linegraph title="Robotics" data={roboticsChartData} />
          <Linegraph title="Geology" data={geologyChartData} />
          <Linegraph title="Competitive Programming" data={compProgChartData} />
        </div>
      </div>
    </div>
  );
};

export const Linegraph = ({ title, data }) => {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: title,
      },
    },
  };

  return <Line options={options} data={data} />;
};

export default Stat;

// Chart data for each subject
const spaceChartData = {
  labels: ['January', 'February', 'March', 'April'],
  datasets: [
    {
      label: 'Knowledge',
      data: [65, 75, 70, 80],
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
    },
    {
      label: 'Skill',
      data: [50, 65, 60, 70],
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.2)',
    },
  ],
};

const roboticsChartData = {
  labels: ['January', 'February', 'March', 'April'],
  datasets: [
    {
      label: 'Knowledge',
      data: [80, 85, 75, 90],
      borderColor: 'rgb(54, 162, 235)',
      backgroundColor: 'rgba(54, 162, 235, 0.2)',
    },
    {
      label: 'Skill',
      data: [70, 80, 68, 85],
      borderColor: 'rgb(255, 205, 86)',
      backgroundColor: 'rgba(255, 205, 86, 0.2)',
    },
  ],
};

const geologyChartData = {
  labels: ['January', 'February', 'March', 'April'],
  datasets: [
    {
      label: 'Knowledge',
      data: [55, 60, 65, 70],
      borderColor: 'rgb(255, 159, 64)',
      backgroundColor: 'rgba(255, 159, 64, 0.2)',
    },
    {
      label: 'Skill',
      data: [40, 50, 55, 60],
      borderColor: 'rgb(153, 102, 255)',
      backgroundColor: 'rgba(153, 102, 255, 0.2)',
    },
  ],
};

const compProgChartData = {
  labels: ['January', 'February', 'March', 'April'],
  datasets: [
    {
      label: 'Knowledge',
      data: [90, 95, 85, 100],
      borderColor: 'rgb(201, 203, 207)',
      backgroundColor: 'rgba(201, 203, 207, 0.2)',
    },
    {
      label: 'Skill',
      data: [85, 90, 80, 95],
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
    },
  ],
};
