# Site Gelo Saborize

Site estático (HTML + CSS + JS puro), sem build. Para hospedar na Vercel: importar o repositório, framework **Other**, sem comando de build e com o diretório de saída na raiz.

## Onde editar
- **`config.js`**: WhatsApp, endereço, cidades atendidas, sabores, campanha Gelo Premiado (liga/desliga), horário e vagas.
- **`index.html`**: textos das seções.
- **`assets/`**: fotos (tiradas do Instagram @gelosaborize, 640 px).

## Fontes usadas na análise (nov/2026)
- Instagram @gelosaborize: bio, destaques, legendas dos posts e fotos
- Linktree, Facebook e o cadastro do CNPJ 53.146.763/0001-01

## Pendências para confirmar com o dono
1. **Sabores**: confirmados no Instagram só *Água de Coco* e *Maracujá* (este aparece só nas hashtags). Há embalagens amarela e verde nos posts: quais sabores são?
2. **Números**: a bio diz "3 países e + de 300 cidades"; o Linktree diz "+ de 200". Qual vale? Quais países?
3. **Telefone**: o site usa (44) 99168-1730, que aparece na maioria dos posts. O Facebook mostra (44) 99156-5689.
4. **Horário de atendimento**: em branco no `config.js`. Enquanto estiver vazio, não aparece no site.
5. **Gelo Premiado**: a campanha ainda está ativa? Se não estiver, use `premiadoAtivo: false`.
6. **Vagas**: motorista entregador e auxiliar de produção seguem abertas?
7. **Logo em alta resolução** (SVG ou PNG): hoje o site usa a foto de perfil, que tem só 150 px.
8. **Fotos em alta**: as do Instagram têm 640 px. Fotos originais deixariam o site mais nítido.
9. **Domínio**: o canonical está como `gelosaborize.com.br`. Ajuste em `index.html` quando o domínio for definido.
