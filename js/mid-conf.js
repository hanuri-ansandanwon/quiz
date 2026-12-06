// 중학 한자어·사자성어 (hanja.html): 종이 시험지 1~20차시와 같게 나눴어요.
// 차시마다 17개(한자어 7~10개 + 사자성어 7~10개) → 5단계: 한자어 ① · 한자어 ② · 사자성어 ① · 사자성어 ② · 종합 복습(17개 모두)
// 주소: hanja.html?hoe=5 → 5차시를 바로 열기(시험지 QR) · hanja.html?all=1 → 모든 단계 열기(선생님 확인용)
window.HANJA_CONF = {
  key: "hanuri-hanja-v2",
  pwKey: "hanuri-hanja-pw",
  title: "중학 한자어·사자성어",
  pageTitle: "한우리 중학 한자어·사자성어",
  unit: function (n) { return n + "차시"; },
  unitTitle: function (n) { return n + "차시 한자어·사자성어"; },
  kind: { hanja: "한자어", saja: "사자성어" },
  stages: [
    { kind: "hanja", parts: 2, part: 0, name: "한자어 ①" },
    { kind: "hanja", parts: 2, part: 1, name: "한자어 ②" },
    { kind: "saja", parts: 2, part: 0, name: "사자성어 ①" },
    { kind: "saja", parts: 2, part: 1, name: "사자성어 ②" },
    { kind: "all", name: "종합 복습" }
  ]
};
