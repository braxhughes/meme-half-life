const names = ['Ice Bucket Challenge', 'Harlem Shake', 'Mannequin Challenge', 'Yanny or Laurel', 'Woman Yelling at Cat', 'OK Boomer', 'Bernie mittens', 'Grimace Shake', 'Hawk Tuah', 'Nihilist Penguin'];
const days = [7, 9, 12, 2, 15, 18, 2, 10, 6, 2];

const barCanvas = document.getElementById('barChart');
const barChart = new Chart(barCanvas, {
  type: 'bar',
  data: {
    labels: names,
    datasets: [
      {
        label: 'Days to half-life',
        data: days
      }
    ]
  },
  options: {
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Days to half-life'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Meme'
        }
      }
    }
  }
});
