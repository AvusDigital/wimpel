var B = "https://www.wimpel.com.br/doutor/uploads/", S = B + "3/produtos/";
var WA = "https://wa.me/5511959770212?text=";
// Categorias em destaque. Ordem = primeiras da home atual; trocar pelo ranking real de vendas.
var CATS = [
  { n: "Pistolas de Pintura", s: "pistolas-de-pintura", i: B + "3/categorias/2021/03/categoria-pistolas-bf2a12a6a6.jpg" },
  { n: "Aerógrafos", s: "aerografos", i: S + "2019/05/cover-mp-1005-90f085dceb.jpg" },
  { n: "Compressores", s: "compressores", i: B + "6/categorias/2025/10/categoria-compressores-ffe0076f87.jpg" },
  { n: "Cabines de Pintura", s: "cabines-de-pintura", i: B + "6/categorias/2026/07/categoria-cabines-de-pintura-9e90eee5e3.png" },
  { n: "Tanques de Pressão", s: "tanques-de-pressao", i: S + "2017/06/cover-tpmp-2p-fab3faa9c1.jpg" }
];
// Um produto por categoria.
var PRODS = [
  { n: "Pistola MP-610", d: "HVLP 1.3 mm, Linha Premium, para tinta e verniz, com maleta.", i: S + "2017/01/cover-mp-610-9b4bd0dce0.jpg" },
  { n: "Aerógrafo MP-1005", d: "Aerógrafo para trabalhos de precisão.", i: S + "2019/05/cover-mp-1005-90f085dceb.jpg" },
  { n: "Compressores", d: "Linha de compressores de ar direto e para aerógrafo.", i: B + "6/categorias/2025/10/categoria-compressores-ffe0076f87.jpg" },
  { n: "Cabine CAB-CT", d: "Cabine de pintura desenvolvida em aço carbono.", i: S + "2023/03/cover-cabine-de-pintura-ct-aaa001b2b1.jpg" },
  { n: "Tanque TPMP-10-CH", d: "Tanque de pressão de 10 litros com válvula reguladora e de segurança.", i: S + "2017/06/cover-tpmp-10-ch-da3c201527.jpg" },
  { n: "Lixadeira LXMP-5", d: "Lixadeira pneumática roto-orbital.", i: S + "2017/11/cover-lxmp-5-804cfd2c15.jpg" },
  { n: "Oleador OP-1", d: "Acessório oleador para a linha de ar.", i: S + "2017/01/cover-oleador-op-1-00034f5721.jpg" },
  { n: "Pulverizador PVMP-1", d: "Pulverizador da linha de limpeza.", i: S + "2017/01/cover-pvmp-1-e2e9a60e13.jpg" }
];
var HERO = [PRODS[0], PRODS[3], PRODS[5], PRODS[1], PRODS[4], { n: "Pistola MP-570 HVLP", i: S + "2024/09/cover-mp-570-1147b11f64.png" }];
// Banners das linhas. Trocar as URLs pelas páginas exatas das linhas VD e MP no site da Wimpel.
var LINES = {
  vd: "linha.html?l=vd",
  mp: "linha.html?l=mp"
};
