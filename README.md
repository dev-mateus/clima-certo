# 🌤️ Clima-Certo

Um aplicativo de clima moderno e responsivo construído com React, Vite e TailwindCSS. Consulte o clima de qualquer cidade do mundo ou use sua localização atual com a API do OpenWeather.

![Clima-Certo](https://img.shields.io/badge/React-19.2-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2-646cff?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38bdf8?logo=tailwindcss)

## ✨ Funcionalidades

- 🔍 **Busca por cidade**: Digite o nome de qualquer cidade para ver o clima atual
- 📍 **Geolocalização**: Use sua localização atual com um clique
- 🌡️ **Informações detalhadas**: Temperatura, sensação térmica, umidade, máxima e mínima
- 🎨 **Tema claro/escuro**: Alterne entre temas com persistência no localStorage
- 📱 **Design responsivo**: Interface adaptada para mobile, tablet e desktop
- ⚡ **Loading states**: Feedback visual durante o carregamento
- ❌ **Tratamento de erros**: Mensagens claras quando algo dá errado
- 🎯 **Ícones modernos**: Heroicons e ícones do OpenWeather

## 🚀 Começando

### Pré-requisitos

- Node.js 16+ instalado
- Conta gratuita no [OpenWeather](https://openweathermap.org/api) para obter uma API key

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/clima-certo.git
cd clima-certo
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure a API Key**

Copie o arquivo `.env.example` para `.env`:
```bash
cp .env.example .env
```

Edite o arquivo `.env` e adicione sua chave da API do OpenWeather:
```env
VITE_OPENWEATHER_API_KEY=sua_chave_api_aqui
```

> 💡 **Como obter a API Key:**
> 1. Crie uma conta gratuita em [OpenWeather](https://openweathermap.org/api)
> 2. Acesse [API Keys](https://home.openweathermap.org/api_keys)
> 3. Copie a chave gerada

4. **Execute o projeto**
```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

### Modo demo (sem chave de API)

Se você ainda não teve tempo de configurar a API do OpenWeather, o projeto inclui um **modo demo** que carrega dados fictícios para explorar a interface sem uma chave real.

- Para ativar localmente: deixe o arquivo `.env` sem `VITE_OPENWEATHER_API_KEY` e abra a aplicação — um banner com instruções aparecerá e haverá o botão **Usar demo**. Esse botão carrega dados de exemplo localmente sem chamar a API.

### Limpar cache / service worker (debug)

Se você já rodou a aplicação no navegador e as alterações não aparecem, pode ser cache ou um Service Worker ativo. Passos rápidos no Chrome:

1. Abra DevTools (F12) → aba Application → Service Workers → clique em **Unregister** no service worker registrado para `localhost` (se existir)
2. Em Application → Clear Storage → marque tudo e clique em **Clear site data**
3. Em Network marque **Disable cache**, depois faça um hard reload (Ctrl+Shift+R)

Esses passos garantem que você verá a versão atual do código do dev server.

### Executando o Lighthouse (Local)

Para gerar um relatório Lighthouse confiável use o Chrome devtools:

1. Abra `http://localhost:5173/` no Chrome (não use a versão headless)
2. Abra DevTools (F12) → aba Lighthouse
3. Escolha Desktop ou Mobile e quais categorias (Performance, Accessibility, etc.) e clique em **Generate report**

Alternativa via CLI (gera HTML no diretório do projeto):
```bash
npx lighthouse "http://localhost:5173" --output html --output-path ./lighthouse-local-report --chrome-flags="--headful"
```


## 📦 Scripts Disponíveis

```bash
npm run dev      # Inicia o servidor de desenvolvimento
npm run build    # Cria a build de produção
npm run preview  # Visualiza a build de produção localmente
npm run lint     # Executa o ESLint
```

## 🏗️ Estrutura do Projeto

```
clima-certo/
├── public/              # Arquivos públicos estáticos
├── src/
│   ├── components/      # Componentes React
│   │   ├── SearchBar.jsx
│   │   ├── WeatherDisplay.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ErrorMessage.jsx
│   ├── hooks/           # Custom hooks
│   │   └── useWeather.js
│   ├── App.jsx          # Componente principal
│   ├── App.css
│   ├── index.css        # Estilos globais + Tailwind
│   └── main.jsx         # Entry point
├── .env                 # Variáveis de ambiente (não commitado)
├── .env.example         # Exemplo de variáveis de ambiente
├── tailwind.config.js   # Configuração do TailwindCSS
├── postcss.config.js    # Configuração do PostCSS
├── vite.config.js       # Configuração do Vite
└── package.json
```

## 🎨 Stack Tecnológica

- **[React 19](https://react.dev/)** - Biblioteca UI
- **[Vite](https://vite.dev/)** - Build tool e dev server
- **[TailwindCSS](https://tailwindcss.com/)** - Framework CSS utility-first
- **[Axios](https://axios-http.com/)** - Cliente HTTP
- **[Heroicons](https://heroicons.com/)** - Ícones SVG
- **[OpenWeather API](https://openweathermap.org/api)** - Dados meteorológicos

## 🌐 Deploy na Vercel

### Deploy Automático

1. **Faça push do código para o GitHub**

2. **Acesse [Vercel](https://vercel.com)**

3. **Importe o projeto**
   - Clique em "Add New Project"
   - Selecione o repositório `clima-certo`
   - Clique em "Import"

4. **Configure as variáveis de ambiente**
   - Na seção "Environment Variables", adicione:
   ```
   VITE_OPENWEATHER_API_KEY = sua_chave_api_aqui
   ```

5. **Deploy**
   - Clique em "Deploy"
   - Aguarde a build finalizar

### Deploy via CLI

```bash
# Instale a Vercel CLI
npm i -g vercel

# Faça login
vercel login

# Deploy
vercel

# Para produção
vercel --prod
```

Durante o deploy, quando perguntado sobre variáveis de ambiente, adicione:
```
VITE_OPENWEATHER_API_KEY
```

## 🔒 Segurança

- ✅ API Key armazenada em variável de ambiente
- ✅ `.env` incluído no `.gitignore`
- ✅ Validação de entrada do usuário
- ✅ Tratamento de erros da API

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ usando React + Vite + TailwindCSS

---

**Dados meteorológicos fornecidos por [OpenWeather](https://openweathermap.org/)**