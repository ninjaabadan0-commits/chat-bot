// public/tcbot.js
window.addEventListener('load', () => {
  const botContainer = document.createElement('div');
  botContainer.id = 'tc-bot-container';
  botContainer.style.position = 'fixed';
  botContainer.style.bottom = '20px';
  botContainer.style.right = '20px';
  botContainer.style.backgroundColor = '#000';
  botContainer.style.color = '#fff';
  botContainer.style.padding = '10px';
  botContainer.style.borderRadius = '10px';
  botContainer.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.5)';
  botContainer.style.zIndex = 1000;
  botContainer.innerHTML = '<p>سلام! 👋 من TC Bot هستم، چطور می‌تونم کمکت کنم؟</p>';

  document.body.appendChild(botContainer);
});
