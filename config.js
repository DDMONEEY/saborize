/* =========================================================
   GELO SABORIZE: tudo que muda no site fica AQUI.
   Fonte: Instagram @gelosaborize, Linktree e cadastro do CNPJ (nov/2026).
   Itens com  // CONFIRMAR  precisam do ok do dono antes de publicar.
   ========================================================= */
window.SABORIZE = {
  nome: "Gelo Saborize",
  razaoSocial: "Gelo Saborize Ltda",
  cnpj: "53.146.763/0001-01",

  // WhatsApp principal: é o número que aparece em quase todos os posts
  whatsapp: "5544991681730",
  telefoneExibicao: "(44) 99168-1730",

  instagram: "https://www.instagram.com/gelosaborize/",
  facebook: "https://www.facebook.com/gelosaborize/",
  endereco: "Rua Rodolfo Cremm, 3450",
  cidade: "Maringá/PR",
  mapsQuery: "Rua Rodolfo Cremm, 3450, Maringá - PR",
  horario: "",                     // CONFIRMAR: vazio = não aparece no site

  // Bio do Instagram: "Presente em 3 países e + de 300 cidades no sul e sudeste"
  cidades: "300+",                 // CONFIRMAR (o Linktree ainda diz +200)
  paises: "3",                     // CONFIRMAR quais países
  estados: ["PR", "SP", "SC", "RS"],

  // Sabores. "confirmado: false" aparece como "consulte"
  sabores: [
    { nome: "Água de Coco", selo: "O sabor campeão", cor: "#1f56e0", confirmado: true, img: "assets/sache.jpg",
      texto: "O carro-chefe da casa. Combina com gin, whisky, vodka e energético." },
    { nome: "Maracujá", selo: "Tropical", cor: "#f5b400", confirmado: true,   // CONFIRMAR (citado nas hashtags)
      texto: "Doce e ácido na medida. Vai muito bem com vodka, cachaça e tônica." },
    { nome: "Novos sabores", selo: "Pergunte", cor: "#3fae5a", confirmado: false,
      texto: "A linha cresce sempre. Chame no WhatsApp e veja os sabores disponíveis na sua rota." }
  ],

  // Campanha Gelo Premiado. Mude para false quando acabar
  premiadoAtivo: true,

  // Vagas (empregos.maringa.com). Lista vazia esconde a seção
  vagas: ["Motorista entregador", "Auxiliar de produção"]   // CONFIRMAR se seguem abertas
};
