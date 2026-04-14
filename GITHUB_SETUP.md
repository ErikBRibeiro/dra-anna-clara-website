# 📌 Configuração do GitHub - Dra. Anna Clara Website

## ⚠️ IMPORTANTE: Siga os passos abaixo para criar o repositório

### Passo 1: Criar repositório vazio no GitHub

1. Acesse: https://github.com/new
2. Preencha com:
   - **Repository name:** `dra-anna-clara-website`
   - **Description:** "Website profissional - Dra. Anna Clara Stremel Ribeiro - Harmonização Orofacial"
   - **Visibility:** Public (para facilitar deploy)
   - **Initialize this repository with:** NÃO marque nada
3. Clique "Create repository"

### Passo 2: Copiar URL do repositório

Na página do repositório criado, copie a URL HTTPS ou SSH.

Exemplo:
```
https://github.com/SEU-USUARIO/dra-anna-clara-website.git
```

### Passo 3: Adicionar remote e fazer push

Execute estes comandos (substitua a URL pela sua):

```bash
cd /tmp/dra-anna-clara

git remote add origin https://github.com/SEU-USUARIO/dra-anna-clara-website.git
git branch -M main
git push -u origin main
```

### Passo 4: Verificar no GitHub

Acesse seu repositório em: https://github.com/SEU-USUARIO/dra-anna-clara-website

Você deve ver:
- ✓ 4 arquivos (index.html, styles.css, script.js, README.md)
- ✓ 1 commit inicial
- ✓ Branch main

## 🚀 Deploy Automático (Vercel)

### Opção A: Vercel (Recomendado - Ultra fácil)

1. Acesse: https://vercel.com
2. Faça login com GitHub
3. Clique "New Project"
4. Selecione o repositório `dra-anna-clara-website`
5. Clique "Deploy"
6. Em ~1 minuto seu site estará online!

URL: `https://dra-anna-clara-website.vercel.app`

### Opção B: Netlify

1. Acesse: https://netlify.com
2. Faça login com GitHub
3. Clique "New site from Git"
4. Selecione repositório
5. Deploy automático

URL: `https://dra-anna-clara-website.netlify.app`

### Opção C: GitHub Pages

1. Acesse: https://github.com/SEU-USUARIO/dra-anna-clara-website/settings
2. Vá em "Pages"
3. Source: "Deploy from a branch"
4. Branch: "main" / folder: "/ (root)"
5. Clique "Save"

URL: `https://SEU-USUARIO.github.io/dra-anna-clara-website`

## 📝 Próximos Passos

1. ✅ Criar repositório GitHub
2. ✅ Fazer push dos arquivos
3. ✅ Configurar deploy (Vercel/Netlify)
4. [ ] Registrar domínio personalizado
5. [ ] Adicionar fotos reais
6. [ ] Personalizar textos/contatos
7. [ ] Configurar Google Analytics
8. [ ] Lançar!

---

**Dúvidas?** Consulte os arquivos:
- README.md - Documentação técnica
- DEPLOYMENT.md - Instruções de deploy
