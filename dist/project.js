// 주소의 #implementation-… 로 들어오면 해당 코드 블록을 펼쳐 둠
const target = document.getElementById(location.hash.slice(1));
if (target && target.tagName === 'DETAILS') target.open = true;
