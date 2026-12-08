// 중1 심화반 비문학 어휘 (mid1.html): 자이스토리 중학 국어 비문학 독해 1 '어휘 총정리' DAY 01~20 어휘 210개를 35주로 나눴어요 (1주 6개, 종이 숙제 1~35주와 같아요).
// 주마다 3단계: 낱말 ①(3개) · 낱말 ②(3개) · 종합 복습(6개)
// 주소: mid1.html?hoe=5 → 5주를 바로 열기(숙제지 QR) · mid1.html?all=1 → 모든 단계 열기(선생님 확인용)
window.HANJA_CONF = {
  key: "hanuri-mid1-v1",
  pwKey: "hanuri-hanja-pw",
  title: "중1 심화반 어휘",
  pageTitle: "한우리 중1 심화반 어휘",
  unit: function (n) { return n + "주"; },
  unitTitle: function (n) { return n + "주 심화반 어휘"; },
  kind: { hanja: "어휘", saja: "어휘" },
  stages: [
    { kind: "hanja", parts: 2, part: 0, name: "어휘 ①" },
    { kind: "hanja", parts: 2, part: 1, name: "어휘 ②" },
    { kind: "all", name: "종합 복습" }
  ]
};
