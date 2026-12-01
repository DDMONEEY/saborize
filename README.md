<div align="center">

# Gelo Saborize

**Site institucional da Gelo Saborize, fábrica de gelo de fruta para bebidas em Maringá/PR, com pedidos e orçamentos direto pelo WhatsApp.**

[**saborize.vercel.app**](https://saborize.vercel.app)

![HTML5](https://img.shields.io/badge/HTML5-estático-2ee59d?style=flat-square&logo=html5&logoColor=white&labelColor=0b1220)
![CSS3](https://img.shields.io/badge/CSS3-puro-2ee59d?style=flat-square&logo=css&logoColor=white&labelColor=0b1220)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-2ee59d?style=flat-square&logo=javascript&logoColor=white&labelColor=0b1220)
![Vercel](https://img.shields.io/badge/Vercel-deploy-2ee59d?style=flat-square&logo=vercel&logoColor=white&labelColor=0b1220)

</div>

![Página inicial do site da Gelo Saborize](docs/screenshot.png)

## Sobre

Página única para a Gelo Saborize, que produz gelo saborizado (sachês de gelo de fruta) para o "copão" de adegas, conveniências, tabacarias, lounges, bares e eventos. O site apresenta o produto e os sabores, explica como montar o copão, convida revendedores e leva o visitante para o WhatsApp da empresa.

É um site estático em HTML, CSS e JavaScript puros: não tem build, framework nem dependências.

## Funcionalidades

- **Seções**: produto, sabores, "copão perfeito", para o seu negócio (revenda), campanha Gelo Premiado, área de atendimento, orçamento, Instagram, perguntas frequentes e vagas.
- **Configuração central em `config.js`**: WhatsApp, endereço, cidades e estados atendidos, sabores, horário, vagas e liga/desliga da campanha. Os textos marcados com `data-cfg` são preenchidos a partir dele.
- **Seções condicionais**: a campanha Gelo Premiado e as vagas somem do site quando desligadas ou vazias no `config.js`; o horário só aparece se estiver preenchido.
- **Formulário de orçamento** com validação de nome e cidade, que monta a mensagem e abre a conversa no WhatsApp (nenhum dado é enviado a servidor).
- **Botões de WhatsApp** com mensagem pronta em todo o site.
- **Menu responsivo**, cabeçalho que fica sólido ao rolar e animações de entrada com `IntersectionObserver`.
- **SEO**: título, descrição, Open Graph e dados estruturados (JSON-LD) no `index.html`.

## Stack

- HTML5, CSS3 e JavaScript (ES5, sem dependências)
- Fontes Anton e Manrope (Google Fonts)
- Hospedagem estática na Vercel

## Como rodar localmente

Não há instalação nem build. Basta servir a pasta com qualquer servidor estático:

```bash
git clone https://github.com/DDMONEEY/saborize.git
cd saborize
python3 -m http.server 8080    # http://localhost:8080
```

Abrir o `index.html` direto no navegador também funciona.

## Onde editar

| Arquivo | Conteúdo |
|---|---|
| `config.js` | WhatsApp, endereço, cidades atendidas, sabores, campanha Gelo Premiado (liga/desliga), horário e vagas |
| `index.html` | Textos das seções e metadados de SEO |
| `styles.css` | Visual do site |
| `app.js` | Comportamentos (preenchimento a partir do `config.js`, menu, animações, formulário) |
| `assets/` | Fotos (tiradas do Instagram @gelosaborize, 640 px) |

## Variáveis de ambiente

Nenhuma. Todas as configurações ficam em `config.js`.

## Deploy

Publicado na **Vercel**: importar o repositório com framework **Other**, sem comando de build e com o diretório de saída na raiz. Cada push na `main` atualiza o site.

## Estrutura

```
index.html    Página única
styles.css    Estilos
app.js        Comportamentos
config.js     Dados editáveis do negócio
assets/       Logo e fotos
docs/         Captura de tela deste README
```

<details>
<summary><strong>Pendências para confirmar com o dono</strong> (levantadas em nov/2026)</summary>

Fontes usadas: Instagram @gelosaborize (bio, destaques, legendas e fotos), Linktree, Facebook e o cadastro público do CNPJ.

1. **Sabores**: confirmados no Instagram só *Água de Coco* e *Maracujá* (este aparece só nas hashtags). Há embalagens amarela e verde nos posts: quais sabores são?
2. **Números**: a bio diz "3 países e + de 300 cidades"; o Linktree diz "+ de 200". Qual vale? Quais países?
3. **Telefone**: o site usa o número que aparece na maioria dos posts; o Facebook mostra outro. Confirmar qual é o oficial.
4. **Horário de atendimento**: em branco no `config.js`. Enquanto estiver vazio, não aparece no site.
5. **Gelo Premiado**: a campanha ainda está ativa? Se não estiver, use `premiadoAtivo: false`.
6. **Vagas**: motorista entregador e auxiliar de produção seguem abertas?
7. **Logo em alta resolução** (SVG ou PNG): hoje o site usa a foto de perfil, que tem só 150 px.
8. **Fotos em alta**: as do Instagram têm 640 px. Fotos originais deixariam o site mais nítido.
9. **Domínio**: o canonical está como `gelosaborize.com.br`. Ajuste em `index.html` quando o domínio for definido.

</details>

---

<div align="center">

Desenvolvido pela [**Quorix Solutions**](https://quorix.com.br).

</div>
