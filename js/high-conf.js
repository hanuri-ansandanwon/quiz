// 고등 교과문학 맥잡기 어휘 (high.html): 중학 한자어 게임(js/hanja.js)을 이름·단계만 바꿔서 써요.
// 1~12회 → 회마다 6단계: 교과문학 어휘 10개(5개씩 2단계) + 한자 성어 18~19개(3단계) + 종합 복습(20개 골라 섞어서)
// 주소: high.html?hoe=3 → 3회를 바로 열기 · high.html?all=1 → 모든 단계 열기(선생님 확인용)
window.HANJA_CONF = {
  key: "hanuri-high-v1",
  pwKey: "hanuri-hanja-pw", // 비밀번호는 중등과 같아서, 한 번 연 휴대폰은 다시 묻지 않아요
  title: "고등 맥잡기 어휘",
  pageTitle: "한우리 고등 맥잡기 어휘",
  unit: function (n) { return n + "회"; },
  unitTitle: function (n) { return n + "회 맥잡기 어휘"; },
  kind: { hanja: "어휘", saja: "한자 성어" },
  allMax: 20,
  stages: [
    { kind: "hanja", from: 0, to: 5, name: "교과문학 어휘 1~5", sub: "낱말 5개 · 문제 10개" },
    { kind: "hanja", from: 5, to: 10, name: "교과문학 어휘 6~10", sub: "낱말 5개 · 문제 10개" },
    { kind: "saja", from: 0, to: 6, name: "한자 성어 1~6", sub: "성어 6개 · 문제 12개" },
    { kind: "saja", from: 6, to: 12, name: "한자 성어 7~12", sub: "성어 6개 · 문제 12개" },
    { kind: "saja", from: 12, to: 19, name: "한자 성어 13~", sub: "성어 6~7개 · 문제 12~14개" },
    { kind: "all", name: "종합 복습", sub: "20개 골라 섞어서" }
  ]
};
