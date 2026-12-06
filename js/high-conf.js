// 고등 교과문학 맥잡기 어휘 (high.html): 중학 한자어 게임(js/hanja.js)을 이름·단계만 바꿔서 써요.
// 1~20차시(종이 시험지 1~20차시와 같아요) → 차시마다 4단계: 교과문학 어휘 6개 · 한자 성어 앞 절반 · 뒤 절반 · 종합 복습(17~18개 모두)
// 주소: high.html?hoe=3 → 3차시를 바로 열기(숙제지 QR) · high.html?all=1 → 모든 단계 열기(선생님 확인용)
window.HANJA_CONF = {
  key: "hanuri-high-v3",
  pwKey: "hanuri-hanja-pw", // 비밀번호는 중등과 같아서, 한 번 연 휴대폰은 다시 묻지 않아요
  title: "고등 맥잡기 어휘",
  pageTitle: "한우리 고등 맥잡기 어휘",
  unit: function (n) { return n + "차시"; },
  unitTitle: function (n) { return n + "차시 맥잡기 어휘"; },
  kind: { hanja: "어휘", saja: "한자 성어" },
  allMax: 0,
  stages: [
    { kind: "hanja", from: 0, to: 6, name: "교과문학 어휘" },
    { kind: "saja", parts: 2, part: 0, name: "한자 성어 ①" },
    { kind: "saja", parts: 2, part: 1, name: "한자 성어 ②" },
    { kind: "all", name: "종합 복습" }
  ]
};
