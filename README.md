# Claudio AI — primeiros passos

Este é o primeiro projeto funcional do site: interface responsiva, chat ligado à API de IA, ditado por voz e leitura das respostas em voz alta. Login e histórico usam Supabase.

## 1. O que você precisa
- Uma conta no GitHub (para guardar os arquivos).
- Uma conta no Supabase (login e banco de dados).
- Uma chave de API de um provedor de IA compatível com a API da OpenAI.
- Uma conta na Render (para hospedar o servidor).

**Atenção:** a chave da API é secreta. Nunca cole essa chave em `public/app.js`, no GitHub ou em mensagens. Coloque-a somente nas variáveis de ambiente da hospedagem. O uso da API pode gerar custos conforme o provedor e o consumo.

## 2. Preparar o Supabase
1. Entre em https://supabase.com e crie um projeto.
2. Abra **SQL Editor** e execute todo o conteúdo de `supabase-schema.sql`.
3. Em **Project Settings → API**, copie a **Project URL** e a chave **anon/public**.
4. Abra `public/app.js` e preencha `SUPABASE_URL` e `SUPABASE_ANON_KEY`.
5. Em **Authentication → URL Configuration**, configure a URL do site depois que ele estiver publicado. Para testar localmente, adicione `http://localhost:3000`.

A chave anon/public pode ficar no navegador quando as políticas RLS do SQL acima estiverem ativas. Nunca use a chave `service_role` no navegador.

## 3. Preparar a API de IA
1. Crie uma chave de API no painel do provedor escolhido.
2. Copie `.env.example` para um arquivo chamado `.env`.
3. Coloque a chave em `OPENAI_API_KEY`. Não compartilhe o arquivo `.env`.
4. Você pode ajustar `OPENAI_MODEL` para um modelo disponível na sua conta.

## 4. Testar no computador
Instale Node.js (versão 20 ou superior) em https://nodejs.org.
Abra a pasta do projeto no terminal e execute:

```bash
npm install
npm start
```

Depois abra `http://localhost:3000`.

## 5. Publicar na internet pela Render
1. Crie um repositório no GitHub e envie os arquivos do projeto, **sem o arquivo `.env`**.
2. Entre em https://render.com e escolha **New → Web Service**.
3. Conecte o repositório do GitHub.
4. Configure:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Em **Environment**, adicione `OPENAI_API_KEY` e `OPENAI_MODEL`.
6. Clique em **Deploy** e aguarde a publicação.
7. Copie o endereço `https://...onrender.com` e coloque-o no Supabase em **Authentication → URL Configuration** como Site URL e URL permitida.

## 6. Observações importantes
- O ditado por voz usa o reconhecimento de voz do navegador e normalmente funciona melhor no Chrome com permissão de microfone.
- Para ouvir uma resposta, clique no texto da resposta do Claudio. O navegador usa a voz disponível no aparelho.
- Login e histórico só ficam ativos depois de configurar o Supabase.
- O histórico é salvo na conta conectada. Para uma versão pública, adicione limites de uso, proteção contra abuso, política de privacidade e controles de custos.
- O código é um ponto de partida; teste login, segurança e funcionamento antes de divulgar amplamente.
