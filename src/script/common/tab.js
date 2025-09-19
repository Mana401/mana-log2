
// タブ切り替え
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tabs__tab');
  const contents = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      // タブのactive切り替え
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // コンテンツの表示切り替え
      contents.forEach(content => {
        if (content.getAttribute('data-tab-content') === target) {
          content.classList.add('active');
        } else {
          content.classList.remove('active');
        }
      });
    });
  });
});