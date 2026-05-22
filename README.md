# C.S. Lewis: Obras Completas — Landing Page Premium (Estética Thomas Nelson)

Uma landing page luxuosa, barroca/vitoriana e intelectualmente inspiradora dedicada ao legado filosófico, apologético e literário de **C.S. Lewis**. O projeto utiliza a arquitetura modular baseada na estrutura BFFNY, adaptada com a direção de arte e estética exuberante das capas de luxo físicas reais da editora Thomas Nelson Brasil (conforme moodboard fornecido pelo usuário), totalmente em português.

---

## 🎨 Identidade Visual & Design Tokens (Inspirado no Moodboard)

O design foi concebido para emular a opulência gráfica das encadernações clássicas, combinando cantoneiras metálicas ornamentadas, caixilhos de moldura dupla e cores de capas profundas:

- **Ouro de Filigrana (`#C9A961`)**: Utilizado nos arabescos florais, cantoneiras, caixilhos duplos e divisores. Transmite luz divina, preciosismo e prestígio clássico.
- **Branco Pergaminho (`#FAF7F2`)**: Fundo padrão claro, aquecido e suave, simulando papel antigo de linho para leitura confortável.
- **Bronze da Meia-noite (`#141311`)**: Fundo padrão escuro, um tom bronze-acastanhado escuro que mantém a sofisticação e evita o preto puro e genérico.
- **Carvão Slate (`#2E2B27`)**: Cor do texto principal, oferecendo excelente contraste sob a base creme.
- **Verde Floresta Luxuoso (`#122B1E`)**: Fundo permanente de alto contraste na seção de impacto.

### 📚 Cores Específicas das Obras (Estética Real do Moodboard)
As capas dos cards no carrossel e as categorias usam cores idênticas às edições especiais físicas:
- **Verde Oliva Escuro (`#122B1E`)**: Aplicado a *As Crônicas de Nárnia*.
- **Teal / Verde-Água Escuro (`#1F4E4A`)**: Aplicado a *Cristianismo Puro e Simples*.
- **Preto Carvão (`#161514`)**: Aplicado a *Cartas de um Diabo a seu Aprendiz*.
- **Terracota / Laranja-Queimado (`#9B3822`)**: Aplicado a *Os Quatro Amores*.
- **Vermelho Vinho / Bordô (`#4D1018`)**: Aplicado a *O Peso da Glória*.
- **Creme de Linho Macio (`#E6DFD3`)**: Aplicado a *A Abolição do Homem* (com tipografia em tom escuro `#2E2B27`).

### ✒️ Tipografia
- **Títulos, Cabeçalhos & Epígrafes (Crimson Text)**: Serif clássico vitoriano em caixa alta, espaçado esteticamente para simular a prensa móvel de capas físicas de luxo.
- **Corpo do Texto (Lora)**: Serif de alto contraste para leitura focada, simulando páginas de livros antigos.
- **Rótulos & Interface (Inter)**: Sans-serif geométrica para excelente clareza em elementos funcionais.

---

## 📐 Estrutura das 8 Seções

1. **Seção 0: Navegação & Cabeçalho**: Sticky header elegante com efeito *backdrop-blur* (desfoque vítreo), links sociais em SVG e botão deslizante para Modo Escuro (Claro vs. Escuro).
2. **Seção 1: Hero Principal (Foto Oficial)**: Apresentação lírica de C.S. Lewis. À direita, o retrato clássico do autor em preto e branco (`assets/lewis-portrait.jpg`) é apresentado emoldurado por um caixilho clássico com cantoneiras de arabescos dourados.
3. **Seção 2: Gêneros e Obras**: Grid de 4 cards em estilo *overlay* de capas clássicas. Cada card possui uma cor específica de capa real e molduras internas finas. No hover, a descrição curta dá lugar à sinopse profunda com efeito fluido.
4. **Seção 3: O Autor & Trajetória**: Duas colunas espelhadas alternadas detalhando a vida acadêmica e literária do autor, com molduras do moodboard de capas dispostas em leque.
5. **Seção 4: Carrossel (Réplicas de Capas Físicas)**: Slider horizontal com arraste em mobile e desktop. Cada card é desenhado exatamente como a capa de luxo física do moodboard, incluindo a textura de lombada e vinco, cantoneiras florais absolutas e overlay de sinopse.
6. **Seção 5: Painel da Sabedoria (Citações Emolduradas)**: Grid contendo citações marcantes de Lewis com fundo de papel pergaminho envelhecido. No hover, o card revela o contexto histórico e teológico sob um fundo verde e ouro.
7. **Seção 6: Destaque de Impacto (Legado)**: Fundo permanente verde escuro com estatísticas de relevância mundial envoltas em caixilhos circulares dourados vitorianos.
8. **Seção 7: Recepção Crítica**: Depoimentos dispostos em cards com moldura dupla dourada e avatares envoltos em caixilhos circulares ornamentados.
9. **Seção 8: Rodapé & Newsletter**: Campo de inscrição funcional com tratamento de erros interativo. O formulário é envolto em cantos e linhas de moldura dourada (`.vitorian-form-group`).

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico**: Estrutura robusta focada em SEO e acessibilidade.
- **CSS3 Vanilla**: Sem dependências ou frameworks utilitários externos (sem Tailwind/Bootstrap). Layouts estruturados em Grid e Flexbox com transições fluidas por hardware (`transform` e `opacity`).
- **JavaScript Vanilla (ES6)**: Scripts puros e leves para controle de sliders, scroll reveal, dark mode e validações do formulário.
- **Vetores SVG Inline**: 100% livre de imagens rasterizadas decorativas de baixa resolução. As únicas imagens rasterizadas do site são a foto real de C.S. Lewis e os moodboards de capas reais.

---

## 🚀 Como Executar Localmente

### Método 1: Visualização Simples
1. Faça o download ou clone a pasta com os arquivos (`index.html`, `styles.css`, `script.js` e a pasta `assets`).
2. Dê um duplo-clique no arquivo `index.html` para abrir diretamente no seu navegador padrão.

### Método 2: Servidor de Desenvolvimento Local (Recomendado para melhor performance)
Se você tiver o Node.js instalado, pode utilizar qualquer servidor web estático leve, por exemplo:

```bash
# Usando npx e browser-sync para live reload
npx browser-sync start --server --files "index.html, styles.css, script.js"
```

---

## ♿ Acessibilidade & SEO
- **Heading Hierarchy**: Uso de apenas um único `<h1>` e hierarquia de tags `<h2-h4>` corretas.
- **Rótulos Acessíveis**: Rótulos e botões contendo atributos `aria-label` e `aria-expanded` para leitores de tela.
- **Modo Escuro com Persistência**: Respeita a preferência de cor padrão definida nas configurações do sistema do usuário e memoriza a escolha no `localStorage`.
- **Responsive Layout**: Adaptação precisa de 320px (Mobile pequeno) até 2560px (monitores Wide 4K) sem quebras ou rolagem horizontal acidental.
