// Toast popup function
export const showToast = (message, type = 'success') => {
  const toast = document.createElement('div');
  
  let bgColor = '#1D9E75';
  let icon = '✅';
  
  switch(type) {
    case 'success':
      bgColor = '#1D9E75';
      icon = '✅';
      break;
    case 'error':
      bgColor = '#D85A30';
      icon = '❌';
      break;
    case 'analysis':
      bgColor = '#7F77DD';
      icon = '✨';
      break;
    case 'chat':
      bgColor = '#D85A30';
      icon = '💬';
      break;
    case 'delete':
      bgColor = '#D85A30';
      icon = '🗑️';
      break;
    case 'warning':
      bgColor = '#EF9F27';
      icon = '⚠️';
      break;
    default:
      bgColor = '#7F77DD';
      icon = '🔔';
  }
  
  toast.style.cssText = `
    position: fixed;
    bottom: 100px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: ${bgColor};
    color: white;
    padding: 10px 20px;
    border-radius: 30px;
    font-size: 13px;
    font-weight: 500;
    z-index: 2000;
    backdrop-filter: blur(10px);
    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    display: flex;
    align-items: center;
    gap: 8px;
    opacity: 0;
    transition: all 0.2s ease;
    pointer-events: none;
  `;
  
  toast.innerHTML = `${icon} ${message}`;
  document.body.appendChild(toast);
  
  // Animate in
  setTimeout(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  }, 10);
  
  // Remove after 2 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 200);
  }, 2000);
};

// Save notification to history
export const addNotificationToHistory = (title, message, type, link = null) => {
  const saved = localStorage.getItem('appNotifications');
  let notifications = [];
  if (saved) {
    try {
      notifications = JSON.parse(saved);
    } catch(e) {}
  }
  
  notifications.unshift({
    id: Date.now() + Math.random(),
    title,
    message,
    type,
    link,
    timestamp: new Date().toISOString()
  });
  
  // Keep only last 50 notifications
  notifications = notifications.slice(0, 50);
  
  localStorage.setItem('appNotifications', JSON.stringify(notifications));
};

// Combined function - shows toast AND saves to history
export const triggerNotification = (title, message, type, link = null) => {
  // Show toast popup
  showToast(message, type);
  
  // Save to history
  addNotificationToHistory(title, message, type, link);
};