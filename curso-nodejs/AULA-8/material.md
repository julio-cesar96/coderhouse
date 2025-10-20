# Mailing e Mensagens
## Unidade 8 - Backend II

---

## 📧 Sobre o Protocolo SMTP

### O que é SMTP?

**SMTP** (Simple Mail Transfer Protocol) - Protocolo de Transferência Simples de Correspondência - é o protocolo padrão que as aplicações utilizam para enviar emails.

**Características principais:**
- **Portas utilizadas:**
  - `25/TCP` ou `587/TCP` (SMTP padrão)
  - `465/TCP` (SMTPS - SMTP Seguro)

---

## 📦 Nodemailer

### Introdução ao Nodemailer

Nodemailer é a biblioteca padrão do Node.js para envio de emails. Permite conectar com diversos hosts e serviços de email.

### Instalação

```bash
npm install nodemailer
```

### Configuração Básica

```javascript
const nodemailer = require('nodemailer');

// Configuração do transportador
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: 'seuemail@gmail.com',
    pass: 'suasenhadoapp'
  }
});
```

### ⚠️ Importante sobre Serviços

Nodemailer conecta com hosts e serviços externos. Para enviar emails via Gmail, Outlook, etc., precisamos utilizar:
- **Gmail** → Configuração específica do Google
- **Outlook/Hotmail** → Configuração da Microsoft
- **SendinBlue, SendGrid** → Serviços especializados

---

## 🔐 Configurando Gmail para Nodemailer

### Passo 1: Ativar Senha de Aplicativo

O Google **NÃO** permite usar sua senha pessoal diretamente em aplicações. É necessário criar uma "Senha de Aplicativo" específica.

### Passo 2: Habilitar Autenticação de Dois Fatores

1. Acesse as configurações da sua conta Google
2. Vá em **Segurança**
3. Ative a **Verificação em duas etapas**

### Passo 3: Criar Senha de Aplicativo

1. Ainda em **Segurança**
2. Procure por **Senhas de app**
3. Gere uma nova senha
4. **⚠️ IMPORTANTE:** Salve essa senha! Ela não pode ser visualizada novamente

---

## 🛠️ Implementação Prática

### Estrutura Base do Servidor

```javascript
const express = require('express');
const nodemailer = require('nodemailer');
const app = express();

app.use(express.json());

// Configuração do transportador Gmail
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER, // seuemail@gmail.com
    pass: process.env.GMAIL_APP_PASSWORD // senha do app gerada
  }
});

// Endpoint para envio de email
app.post('/mail', async (req, res) => {
  try {
    const { to, subject, html } = req.body;
    
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: to,
      subject: subject,
      html: html
    };

    const result = await transporter.sendMail(mailOptions);
    
    res.status(200).json({
      success: true,
      message: 'Email enviado com sucesso!',
      messageId: result.messageId
    });
    
  } catch (error) {
    console.error('Erro ao enviar email:', error);
    res.status(500).json({
      success: false,
      error: 'Falha ao enviar email'
    });
  }
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
```

### Estrutura Completa de um Email

```javascript
const mailOptions = {
  from: '"Sua Empresa" <seuemail@gmail.com>', // Remetente
  to: 'destinatario@email.com', // Destinatário
  subject: 'Assunto do Email', // Assunto
  html: `
    <h1>Olá!</h1>
    <p>Este é um email de teste com HTML.</p>
    <img src="cid:logo" alt="Logo da empresa">
  `, // Corpo do email em HTML
  attachments: [
    {
      filename: 'documento.pdf',
      path: './uploads/documento.pdf'
    },
    {
      filename: 'logo.png',
      path: './images/logo.png',
      cid: 'logo' // Usado no HTML como src="cid:logo"
    }
  ]
};
```

---

## 📎 Trabalhando com Anexos e Imagens

### Enviando Anexos

```javascript
app.post('/mail-with-attachments', async (req, res) => {
  const mailOptions = {
    from: process.env.GMAIL_USER,
    to: 'destinatario@email.com',
    subject: 'Email com anexos',
    html: `
      <h2>Documentos em anexo</h2>
      <p>Segue em anexo os documentos solicitados.</p>
      <img src="cid:logo" width="200">
    `,
    attachments: [
      {
        filename: 'relatorio.pdf',
        path: './documents/relatorio.pdf'
      },
      {
        filename: 'planilha.xlsx',
        path: './documents/planilha.xlsx'
      },
      {
        filename: 'logo.png',
        path: './images/logo.png',
        cid: 'logo' // Para usar no HTML
      }
    ]
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Email com anexos enviado!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### ⚠️ Dica Importante sobre CID

- Use `cid` (Content-ID) para referenciar imagens no HTML
- Sem CID, as imagens podem aparecer quebradas
- Exemplo: `<img src="cid:minhaImagem">`

---

## 🔥 Atividade Prática - Email (15 min)

### Objetivo
Implementar o módulo nodemailer e enviar um email do seu Gmail com:
- Documentos anexados
- Imagens em formato HTML
- Conteúdo livre

### Código Base para Atividade

```javascript
const express = require('express');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(express.json());

const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

app.post('/send-email', async (req, res) => {
  // SEU CÓDIGO AQUI
  // Implementar o envio de email com anexos e imagens
});

app.listen(3000, () => {
  console.log('Servidor iniciado na porta 3000');
});
```

---

## 📱 Introdução ao Twilio

### O que é o Twilio?

Twilio é uma plataforma de comunicação que permite estabelecer comunicação direta com clientes através de:
- **SMS**
- **WhatsApp**
- **Chatbots**
- **Mensagens de voz**
- **Chamadas telefônicas**

### Por que usar Twilio?

- Emails podem ir para spam
- SMS tem maior taxa de abertura
- Comunicação mais direta e imediata

---

## 💰 Conta Twilio - Informações Importantes

### Teste Gratuito
- ✅ Registro **totalmente gratuito**
- ✅ **$15 USD** para testes
- ✅ **Não precisa** de cartão de crédito
- ⚠️ Após os créditos, há cobrança por uso

### Limitações da Conta de Teste
- Só envia mensagens para **números verificados**
- Seu número de telefone cadastrado já é verificado por padrão
- Para testar com outros números, precisa verificá-los primeiro

---

## 🛠️ Configuração do Twilio

### Informações Necessárias do Painel

No dashboard do Twilio você encontrará:

1. **Account SID** - Identificador da sua conta
2. **Auth Token** - Token de autenticação (mantenha secreto)
3. **Twilio Phone Number** - Número de teste gerado

### Instalação e Configuração

```bash
npm install twilio
```

```javascript
const twilio = require('twilio');

// Variáveis necessárias (use .env em produção)
const accountSid = 'seu_account_sid';
const authToken = 'seu_auth_token';
const twilioPhoneNumber = 'seu_numero_twilio';

// Inicializar cliente
const client = twilio(accountSid, authToken);
```

---

## 📲 Implementação de SMS com Twilio

### Configuração Completa

```javascript
const express = require('express');
const twilio = require('twilio');
require('dotenv').config();

const app = express();
app.use(express.json());

// Configuração Twilio
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;

const client = twilio(accountSid, authToken);

// Endpoint para envio de SMS
app.post('/send-sms', async (req, res) => {
  try {
    const { to, message } = req.body;
    
    const sms = await client.messages.create({
      body: message,
      from: twilioPhoneNumber,
      to: to // Formato: +5511999999999
    });

    res.status(200).json({
      success: true,
      messageSid: sms.sid,
      status: sms.status
    });

  } catch (error) {
    console.error('Erro ao enviar SMS:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
```

### Exemplo com Query Parameters

```javascript
app.get('/send-notification', async (req, res) => {
  try {
    const { name, product, phone } = req.query;
    
    const message = `Obrigado ${name}, seu pedido de produto ${product} foi aprovado`;
    
    const sms = await client.messages.create({
      body: message,
      from: twilioPhoneNumber,
      to: phone
    });

    res.json({ 
      success: true, 
      message: 'SMS enviado com sucesso!',
      sid: sms.sid 
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

---

## 🔥 Atividade Prática - SMS (15 min)

### Objetivo
Implementar o módulo Twilio e enviar um SMS para seu telefone com a mensagem:

```
Obrigado ${name}, seu pedido de produto ${product} foi aprovado
```

Onde `name` e `product` devem ser recebidos por query parameters.

### Teste da Atividade

```bash
# Exemplo de requisição
GET /send-notification?name=João&product=Smartphone&phone=+5511999999999
```

### Arquivo .env necessário

```env
# Gmail
GMAIL_USER=seuemail@gmail.com
GMAIL_APP_PASSWORD=senha_do_app_gerada

# Twilio
TWILIO_ACCOUNT_SID=seu_account_sid
TWILIO_AUTH_TOKEN=seu_auth_token
TWILIO_PHONE_NUMBER=+1234567890
```

---

## ⚠️ Considerações Importantes

### Custos Twilio
- Cada SMS enviado **gera custo**
- Teste com moderação
- Avalie se é a melhor opção para seu projeto

### Boas Práticas
- **Sempre** use variáveis de ambiente para credenciais
- Valide dados de entrada
- Implemente rate limiting para evitar spam
- Monitore logs e erros
- Configure verificação de números para produção

### Verificação de Localização
- Configure os prefixos/códigos de país no painel Twilio
- Marque as caixas dos locais que serão utilizados
- Exemplo: Brasil (+55)

---

## 🎯 Projeto Final - Arquitetura Avançada

### Objetivos Gerais
- Profissionalizar o servidor desenvolvido
- Aplicar arquitetura profissional
- Implementar padrões de projeto

### Implementações Necessárias

#### 1. Padrão Repository + DAO
```javascript
// Repository Pattern
class ProductRepository {
  constructor(dao) {
    this.dao = dao;
  }
  
  async getAll() {
    return await this.dao.getAll();
  }
  
  async getById(id) {
    return await this.dao.getById(id);
  }
}
```

#### 2. DTO (Data Transfer Object)
```javascript
// DTO para usuário sem informações sensíveis
class UserDTO {
  constructor(user) {
    this.id = user._id;
    this.name = user.name;
    this.email = user.email;
    this.role = user.role;
    // Não expor: password, tokens, etc.
  }
}
```

#### 3. Sistema de Tickets
```javascript
const ticketSchema = new mongoose.Schema({
  code: { type: String, unique: true, required: true },
  purchase_datetime: { type: Date, default: Date.now },
  amount: { type: Number, required: true },
  purchaser: { type: String, required: true },
  products: [{ 
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: Number 
  }]
});
```

#### 4. Sistema de Autorização
```javascript
const authorize = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Acesso negado' });
    }
    next();
  };
};

// Uso:
router.post('/products', authorize(['admin']), createProduct);
router.post('/cart/add', authorize(['user']), addToCart);
```

#### 5. Finalização de Compra
```javascript
router.post('/:cid/purchase', async (req, res) => {
  // 1. Verificar estoque
  // 2. Processar produtos disponíveis
  // 3. Gerar ticket
  // 4. Atualizar carrinho
  // 5. Enviar email de confirmação
});
```

---

## 📚 Entregáveis do Projeto Final

### Estrutura de Entrega
- ✅ Link do repositório GitHub (sem node_modules)
- ✅ Arquivo .env para execução
- ✅ README com instruções de instalação

### Checklist de Implementação

- [ ] Padrão Repository implementado
- [ ] DTO para rota /current
- [ ] Modelo Ticket criado
- [ ] Sistema de autorização
- [ ] Rota de finalização de compra
- [ ] Verificação de estoque
- [ ] Envio de emails de confirmação
- [ ] Variáveis de ambiente configuradas
- [ ] Middleware de autenticação

---

## 🎓 Conclusão

Nesta aula cobrimos:

1. **Protocolo SMTP** e sua importância
2. **Nodemailer** para envio de emails
3. **Configuração do Gmail** com senhas de aplicativo
4. **Envio de anexos e imagens** em emails
5. **Twilio** para comunicação por SMS
6. **Arquitetura profissional** para projetos Node.js

### Próximos Passos
- Implementar as atividades práticas
- Trabalhar no projeto final
- Explorar outras funcionalidades do Twilio
- Considerar outras alternativas de email (SendGrid, etc.)
