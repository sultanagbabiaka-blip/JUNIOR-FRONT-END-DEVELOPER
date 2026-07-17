const button = document.getElementById('surpriseBtn');
const toast = document.getElementById('toast');

button.addEventListener('click', () => {
  toast.textContent = 'Nice choice! Keep building amazing stuff. 🌟';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
});
