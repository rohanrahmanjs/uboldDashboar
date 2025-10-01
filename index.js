// expand full screen
function expandFullScreenf() {
  const btn = document.getElementById('expandFullScreen');
  btn.addEventListener('click', () => {
    if (!document.fullscreenElement)
      document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  });
}

//dark and light theme toggle
function themeTogglef() {
  const btn = document.getElementById('themeToggle');
  btn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });
}

//top Chart
function topChart() {
  const cavas = document.getElementById('pieChart');
  new Chart(cavas, {
    type: 'pie',
    data: {
      labels: [
        'Online Store',
        'Retail Store',
        'B2B Revenue',
        'Marketplace Revenue',
      ],
      datasets: [
        {
          label: '2025 all inof -',
          data: [300, 150, 100, 80],
          borderWidth: 0,
          backgroundColor: ['#6658dd', '#4a81d4', '#1abc9c', '#edeff3'],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom', // top, left, right, bottom
          labels: {
            usePointStyle: true, // use custom point style
            pointStyle: 'circle', // circle instead of square
            boxWidth: 10, // circle size (width)
            boxHeight: 10, // circle size (height)
            padding: 15,
            color: '#aab8c5', // label text color
            font: {
              size: 12,
              weight: 'bold',
            },
            boxWidth: 20, // size of color box
            padding: 15, // spacing between items
          },
        },
      },
    },
  });
}
topChart();

//barChart
function barChart() {
  const barChart = document.getElementById('barChart');
  new Chart(barChart, {
    type: 'bar',
    data: {
      labels: [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ],
      datasets: [
        {
          label: 'Online Sales',
          data: [
            1100, 1153, 1020, 1166, 1220, 1018, 1218, 1231, 1218, 1240, 1213,
            1162,
          ],
          backgroundColor: '#6658dd',
          barPercentage: 0.7,
          categoryPercentage: 0.7,
        },
        {
          label: 'In-Store Sales',
          data: [
            900, 950, 870, 940, 1000, 980, 1010, 995, 1012, 1030, 990, 970,
          ],
          backgroundColor: '#4a81d4',
          barPercentage: 0.7,
          categoryPercentage: 0.7,
        },
        {
          label: 'Projected Sales',
          data: [
            1200, 1230, 1180, 1250, 1270, 1225, 1300, 1320, 1310, 1340, 1290,
            1280,
          ],
          backgroundColor: '#1abc9c',
          barPercentage: 0.7,
          categoryPercentage: 0.7,
          borderRadius: { topLeft: 10, topRight: 10 },
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: {
            usePointStyle: true,
            pointStyle: 'circle',
            boxWidth: 10,
            boxHeight: 10,
            padding: 15,
            color: '#aab8c5',
            font: {
              size: 12,
              weight: 'bold',
            },
          },
        },
      },
      scales: {
        x: {
          stacked: true,
          grid: {
            drawBorder: false, // ✅ removes bottom x-axis border line
            display: false,
          },
        },
        y: {
          stacked: true,
          beginAtZero: true,
          grid: {
            drawBorder: false, // optional: also remove y-axis line
          },
        },
      },
    },
  });
}

barChart();

// Mobile Menu Toggle Functionality
const megaMenuBtn = document.getElementById('megaMenu');
const sidebar = document.querySelector('aside');
const mainArea = document.querySelector('.w-full.lg\\:w-4\\/5');
const header = document.querySelector('header');
const closeMenu = document.getElementById('closeMenu');

// Create overlay element for mobile
const overlay = document.createElement('div');
overlay.className =
  'fixed inset-0 bg-black bg-opacity-50 z-40 hidden lg:hidden';
overlay.id = 'sidebarOverlay';
document.body.appendChild(overlay);

// Toggle sidebar function

function toggleSidebar() {
  sidebar.classList.toggle('mobile-menu-open');
  mainArea.classList.toggle('blur-content');
  header.classList.toggle('blur-content');
  document.body.classList.toggle('overflow-hidden');
}
// Add click event to mega menu button
if (megaMenuBtn) {
  megaMenuBtn.addEventListener('click', function (e) {
    e.preventDefault();
    toggleSidebar();
  });
}

// Close sidebar when clicking on blurred content
mainArea.addEventListener('click', function () {
  if (this.classList.contains('blur-content')) {
    toggleSidebar();
  }
});

closeMenu.addEventListener('click', () => {
  toggleSidebar();
});

// Close sidebar when clicking on blurred content
mainArea.addEventListener('click', function () {
  if (this.classList.contains('blur-content')) {
    toggleSidebar();
  }
});

//show notificaton panel
function showNotificationPanel() {
  const bell = document.getElementById('bell');
  const panel = document.getElementById('notificationBar');
  bell.addEventListener('click', () => {
    panel.classList.toggle('hidden');
  });
}
showNotificationPanel();

//monochrome effect on whole website
function monochromeEffect() {
  const monoBtn = document.getElementById('monochrome');
  const html = document.documentElement;
  monoBtn.addEventListener('click', () => {
    html.classList.toggle('grayscale');
  });
}
monochromeEffect();
//Show userpanel
function showUserPanel() {
  const userbtn = document.getElementById('userBtn');
  const userMenu = document.getElementById('userMenu');
  userbtn.addEventListener('click', () => {
    userMenu.classList.toggle('hidden');
  });
}
showUserPanel();
