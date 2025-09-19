document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('darkModeToggle');
  if (!btn) return;

  // 保存されたモードを適用
  if (localStorage.getItem('darkMode') === 'on') {
    document.body.classList.add('dark-mode');
  }

  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    // 状態を保存
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('darkMode', 'on');
    } else {
      localStorage.setItem('darkMode', 'off');
    }
  });
});