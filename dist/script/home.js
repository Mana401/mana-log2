
// ホーム画面の科目選択
const subjectButtons = document.querySelectorAll('.home__subject');
let selectedSubject = null;

subjectButtons.forEach(button => {
  button.addEventListener('click', () => {
    // 選択状態を更新
    subjectButtons.forEach(b => b.classList.remove('active'));
    button.classList.add('active');

    // 選択した科目を記録
    selectedSubject = button.dataset.subject;
    console.log('選択科目:', selectedSubject);
  });
});

