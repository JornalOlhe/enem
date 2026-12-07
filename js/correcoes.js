/* Correções de questões com erro na base pública (enem.dev). Chave: "ano|número".
   Causa dos erros: alternativas com texto "0" foram descartadas pela base, deslocando as letras do gabarito.
   Cada item substitui as alternativas e o gabarito. Conferido com os cadernos azuis (Descomplica / Plataforma Assaad / Projeto Agatha). */
(function () {
  const alts = (...t) => t.map((x, i) => ({ letter: "ABCDE"[i], text: x, file: null }));
  window.ENEM_CORRECOES = {
    "2016|47":  { gab: "C", alternatives: alts("0", "1,18", "116,96", "816,96", "13 183,04") },
    "2021|175": { gab: "A", alternatives: alts("12 trapézios isósceles e 12 quadrados.", "24 trapézios isósceles e 12 quadrados.", "12 paralelogramos e 12 quadrados.", "8 trapézios isósceles e 12 quadrados.", "12 trapézios escalenos e 12 retângulos.") },
    "2022|144": { gab: "C", alternatives: alts("0", "6", "7", "8", "9") },
    "2022|166": { gab: "A", alternatives: alts("0", "1", "2", "3", "4") }
  };
  // Questões cujas alternativas em imagem faltam na base (não dá para corrigir sem a imagem): ficam sinalizadas.
  window.ENEM_INCOMPLETAS = ["2021|105", "2023|132"];
})();
