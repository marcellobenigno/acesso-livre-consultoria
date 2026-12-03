# Acesso Livre Consultoria

> Presença digital oficial da **Acesso Livre Consultoria**, empresa especializada em soluções em Geotecnologias, desenvolvimento WebGIS, implantação de Sistemas de Informações Geográficas (SIG) e capacitação técnica baseada em softwares livres e de código aberto.

**Domínio:** [acessolivreconsultoria.com.br](https://acessolivreconsultoria.com.br)

---

## 🚀 Tecnologias Utilizadas

- **Bundler & Dev Server:** [Vite](https://vitejs.dev/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) (compilado via `@tailwindcss/vite`)
- **Interatividade & Estado:** [Alpine.js 3](https://alpinejs.dev/) + Plugin `@alpinejs/collapse`
- **Tipografia:** [Plus Jakarta Sans](https://fontsource.org/fonts/plus-jakarta-sans) (self-hosted via `@fontsource`)
- **Ícones:** [Font Awesome](https://fontawesome.com/) (otimizado via `@fortawesome/fontawesome-free`)

---

## 🎨 Identidade Visual e Paleta de Cores

A paleta de cores original da marca foi totalmente preservada e mapeada em tokens CSS e utilitários Tailwind:

- **Azul Primário (Marca):** `#04AADE` (`--color-brand-500` / `--color-al-cyan`)
- **Azul Secundário / Petróleo:** `#2D7B9B` (`--color-brand-700` / `--color-al-deep`)
- **Neutro Escuro:** `#0F172A` / `#1E293B` (`--color-al-dark`)
- **Neutro Médio (Charcoal):** `#334155` (`--color-al-charcoal`)
- **Neutro Claro:** `#F8FAFC` (`--color-al-light`)

A logomarca oficial original encontra-se preservada em vetor (`images/logomarca-hd.svg`) e em alta resolução com transparência (`images/logomarca_1400px.png`).

---

## 📂 Estrutura do Projeto

```text
acesso-livre-consultoria/
├── .github/
│   └── workflows/
│       └── deploy.yml       # Workflow automatizado de CI/CD para o GitHub Pages
├── CNAME                    # Configuração de domínio customizado (GitHub Pages)
├── index.html               # Ponto de entrada HTML semântico com Alpine.js
├── package.json             # Dependências modernas e scripts Vite
├── vite.config.js           # Configuração do Vite com plugin Tailwind CSS v4
├── public/                  # Arquivos estáticos servidos diretamente
│   ├── .nojekyll            # Desativa o processamento Jekyll no GitHub Pages
│   ├── CNAME
│   ├── favicon.png
│   └── images/              # Ativos de imagens, logomarca e projetos
├── src/
│   ├── main.js              # Inicialização do Alpine.js, fontes e CSS
│   └── style.css            # Estilos com Tailwind CSS v4 e tokens da marca
└── images/                  # Repositório original de imagens e vetores
```

---

## 🛠️ Comandos de Execução

### 1. Instalar Dependências
```bash
npm install
```

### 2. Iniciar Servidor de Desenvolvimento
```bash
npm run dev
```
O servidor será iniciado por padrão em `http://localhost:3000`.

### 3. Gerar Build de Produção
```bash
npm run build
```
Os arquivos otimizados e minificados serão gerados no diretório `dist/`.

### 4. Pré-visualizar Build de Produção
```bash
npm run preview
```

---

## 🌐 Publicação no GitHub Pages

O projeto está 100% configurado para o GitHub Pages com suporte a domínio customizado (`acessolivreconsultoria.com.br`) e arquivo `.nojekyll`. Você pode publicar de duas formas:

### Opção 1: Automático via GitHub Actions (Recomendado)

1. No repositório no GitHub, acesse **Settings** > **Pages**.
2. Na seção **Build and deployment** > **Source**, selecione: **GitHub Actions**.
3. Faça commit e push das alterações para o branch `master`.
4. O workflow [.github/workflows/deploy.yml](file:///.github/workflows/deploy.yml) compilará o Vite e publicará a aplicação automaticamente a cada push!

### Opção 2: Publicação Manual via Linha de Comando (Branch `gh-pages`)

1. Execute o comando:
   ```bash
   npm run deploy
   ```
2. Este comando executará o build de produção e publicará a pasta `dist/` diretamente no branch `gh-pages` do seu repositório.
3. Em **Settings** > **Pages**, certifique-se de que a origem está configurada para **Deploy from a branch** selecionando o branch `gh-pages` na pasta `/ (root)`.

---

## 📞 Informações de Contato

- **Telefone / WhatsApp:** `(83) 98899.8853` / `+55 83 98899.8853`
- **E-mail:** `acessolivre.tecnologia@gmail.com`
- **Endereço:** Rua Fco. Mendes, 22 - Estados, João Pessoa - PB, 58031-270
