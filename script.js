// 저장된 테마를 불러옵니다.
const themeButton = document.querySelector('#theme');
if (localStorage.getItem('theme') === 'light') document.body.classList.add('light');
// 버튼을 클릭하면 밝은 화면과 어두운 화면이 전환됩니다.
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
});
// 각 이펙터 카드의 설명을 펼치거나 접습니다.
document.querySelectorAll('.toggle').forEach(button => {
  button.addEventListener('click', () => {
    const detail = button.nextElementSibling;
    detail.hidden = !detail.hidden;
    button.textContent = detail.hidden ? '원리 보기' : '원리 닫기';
    button.setAttribute('aria-expanded', String(!detail.hidden));
  });
});