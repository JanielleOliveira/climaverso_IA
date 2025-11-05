# 🌦️ CLIMAVERSO - Meu Aplicativo do Tempo

## 💡 Sobre o Projeto

O **Climaverso** é uma aplicação web interativa que exibe informações meteorológicas em tempo real para qualquer cidade do mundo.  
Ela utiliza a **API pública do Open-Meteo** para buscar dados climáticos e mostra as condições atuais, além da previsão para os próximos 7 dias — tudo em uma interface escura, moderna e responsiva.

O fundo da tela muda de cor automaticamente conforme o clima atual (ensolarado, nublado, chuvoso, etc.), e os ícones são carregados online para garantir leveza e compatibilidade.  
Além disso, o projeto inclui cache local simples, tratamento de erros e testes básicos para validar o funcionamento principal do app.

---

## 🚀 Funcionalidades Principais

- 🔍 **Busca por cidade** (com sugestões automáticas)
- ☀️ **Previsão de 7 dias**, com ícones e temperaturas mínima/máxima
- 🌈 **Fundo dinâmico**, que muda de cor conforme o clima atual
- ⚡ **Cache local** — evita repetição de requisições
- 🧩 **Tratamento de erros**, com mensagens amigáveis se a API falhar
- 🧪 **Testes básicos automáticos** para garantir a integridade do código
- 🧠 **Design responsivo**, adaptável a qualquer dispositivo

---

## 🖼️ Demonstração



  Tela Inicial   ![Tela Inicial](./assets/tela_inicial.png)
  Busca          ![Tela Inicial](./assets/tela_busca.png)  
  Tela Clima Resultado ![Tela Clima](./assets/tela_clima.png)
  Tela Clima Resultado ![Tela Clima](./assets/tela_clima2.png)

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** – estrutura base da aplicação  
- **CSS3** – estilização com tema escuro e design responsivo  
- **JavaScript (ES6+)** – lógica, integração de API e manipulação do DOM  
- **Open-Meteo API** – dados meteorológicos em tempo real  
- **Flaticon CDN** – ícones online para condições climáticas  

---

## ⚙️ Como Rodar o Projeto

1. **Clonar o repositório**

   ```bash
   git clone https://github.com/JanielleOliveira/climaverso_IA.git
   ```

---

2. **Acessar a pasta do projeto**

   ```bash
   cd climaverso_IA
   ```

---

3. **Abrir o projeto no navegador**

   Você pode:
   - Abrir o arquivo `index.html` diretamente, ou rodar um servidor local (recomendado).

   - Verifique se você tem o Node.js instalado: 
    ```bash
   node -v

   ```
   - Na pasta do projeto, crie um servidor simples:
   ```bash
   npx server
   ```

   Em seguida, acesse o link indicado (geralmente `http://localhost:3000`).

---

## 🤖 Como a IA Foi Utilizada

Durante o desenvolvimento, utilizei **IA (ChatGPT - GPT-5)** para:
- Ajudar na estruturação do código JavaScript e no consumo da API do Open-Meteo  
- Corrigir erros de layout e ajustar o CSS para exibir os cards de previsão em linha  
- Melhorar a responsividade e o design profissional do app  
- Inserir práticas seguras de manipulação de dados e cache  
- Gerar este arquivo README completo, claro e organizado  

O uso da IA foi feito de forma **responsável**, com checagem manual de cada trecho de código antes de ser incluído no projeto.

---

## 🧠 Reflexão — Aprendizados e Desafios

O projeto foi uma excelente oportunidade para consolidar conceitos de **APIs REST**, **manipulação do DOM** e **boas práticas em JavaScript**.  
Aprendi também a importância de **tratamento de erros**, **cache local** e **feedback visual** para uma boa experiência do usuário.

O maior desafio foi equilibrar a precisão da API, a performance do app e o design responsivo, garantindo que o fundo e os ícones mudassem corretamente sem comprometer a legibilidade e a fluidez da interface.

---

## 🏆 Algo de que me orgulho

Tenho orgulho de ter criado uma aplicação funcional, bonita e interativa — totalmente **sem frameworks pesados**, apenas com **HTML, CSS e JS puro**, e ainda com **recursos avançados** como cache e testes automáticos.  
O resultado é um app leve, educativo e que reflete boas práticas de front-end moderno.

---

## 🔧 O que melhoraria com mais tempo

Se eu tivesse mais tempo, adicionaria:
- 🌍 Suporte a **modo noturno automático** conforme o horário local  
- 📱 **PWA (Progressive Web App)** para funcionar offline  
- 📡 **Detecção automática de localização** via geolocalização do navegador  
- 🔔 Notificações sobre alertas climáticos severos  
- ⚙️ Integração com **banco de dados** para histórico de buscas  

---

## ⚖️ Licença

Este projeto é de uso livre sob a licença **MIT**.  
Os ícones meteorológicos são fornecidos pela [Flaticon](https://www.flaticon.com/) sob seus próprios termos de uso.

---

**Desenvolvido com ☕, 💻 e criatividade — com ajuda da IA.**
