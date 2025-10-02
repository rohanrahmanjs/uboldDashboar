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

const btn = document.getElementById('chatListOpenBtn');
const blur = document.getElementById('blur');
const chatList = document.getElementById('chatList');

btn.addEventListener('click', () => {
  chatList.classList.toggle('!left-0');
  chatList.classList.toggle('!block');
  chatList.classList.toggle('!h-full');
  blur.classList.toggle('!blur-[4px]');
});
// বাইরে ক্লিক করলে বন্ধ হবে
document.addEventListener('click', (e) => {
  // Check if click is outside chatList and button
  if (!chatList.contains(e.target) && !btn.contains(e.target)) {
    // যদি chat list open থাকে তাহলে close করো
    if (chatList.classList.contains('!block')) {
      chatList.classList.remove('!left-0');
      chatList.classList.remove('!block');
      chatList.classList.remove('!h-full');
      blur.classList.remove('!blur-[4px]');
    }
  }
});

// Chat list এর ভিতরে ক্লিক করলে বন্ধ হবে না
chatList.addEventListener('click', (e) => {
  e.stopPropagation();
});

// Mobile menu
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
