# Desenvolvimento de um Servidor Web Completo
## Unidade 7 - BACKEND II

---

## 📋 Agenda da Aula

**Projeto Prático: Coder-eats** - Aplicativo de entrega de comida para desenvolvedores

### Estrutura do Hands-on Lab (90 minutos)
- ✅ **Etapa 1:** Roteamento e Controladores (20 min)
- ✅ **Etapa 2:** DAO MongoDB e Conexão (20 min)  
- ✅ **Etapa 3:** Negócio e Serviço (25 min)
- ✅ **Etapa 4:** Frontend Simples (25 min)

---

## 🎯 Objetivo do Projeto

Construir um sistema completo de delivery com três entidades principais:

1. **Usuários** - Quem pede a comida
2. **Negócios** - Quem fornece a comida  
3. **Pedidos** - Cada pedido feito por um usuário a um negócio

### Lógica de Funcionamento:
- A empresa tem produtos específicos
- O usuário faz pedidos escolhendo produtos de um negócio
- Os pedidos podem ser concluídos ou cancelados

---

## 🚀 Etapa 1: Roteamento e Controladores

### Configuração Inicial do Servidor

Primeiro, vamos criar a estrutura básica do projeto:

```bash
mkdir coder-eats
cd coder-eats
npm init -y
npm install express mongoose cors
npm install -D nodemon
```

### Arquivo Principal - `app.js`

```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 8080;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS Configuration
app.use(cors({
  origin: 'http://127.0.0.1:5500',
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

// Conexão MongoDB
mongoose.connect('mongodb://localhost:27017/coder-eats', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Importar routers
const usersRouter = require('./routes/users');
const businessRouter = require('./routes/business');
const ordersRouter = require('./routes/orders');

// Usar routers
app.use('/api/users', usersRouter);
app.use('/api/business', businessRouter);
app.use('/api/orders', ordersRouter);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
```

### Estrutura de Pastas

```
coder-eats/
├── app.js
├── routes/
│   ├── users.js
│   ├── business.js
│   └── orders.js
├── controllers/
│   ├── usersController.js
│   ├── businessController.js
│   └── ordersController.js
├── dao/
│   ├── usersDao.js
│   ├── businessDao.js
│   └── ordersDao.js
├── models/
│   ├── User.js
│   ├── Business.js
│   └── Order.js
└── public/
    ├── index.html
    └── index.js
```

### Router de Usuários - `routes/users.js`

```javascript
const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

router.get('/', usersController.getAllUsers);
router.get('/:id', usersController.getUserById);
router.post('/', usersController.createUser);
router.put('/:id', usersController.updateUser);
router.delete('/:id', usersController.deleteUser);

module.exports = router;
```

### Controller de Usuários - `controllers/usersController.js`

```javascript
const usersDao = require('../dao/usersDao');

class UsersController {
  async getAllUsers(req, res) {
    try {
      const users = await usersDao.getAllUsers();
      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getUserById(req, res) {
    try {
      const user = await usersDao.getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
      }
      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createUser(req, res) {
    try {
      const newUser = await usersDao.createUser(req.body);
      res.status(201).json(newUser);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateUser(req, res) {
    try {
      const updatedUser = await usersDao.updateUser(req.params.id, req.body);
      if (!updatedUser) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
      }
      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteUser(req, res) {
    try {
      const deletedUser = await usersDao.deleteUser(req.params.id);
      if (!deletedUser) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
      }
      res.status(200).json({ message: 'Usuário deletado com sucesso' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new UsersController();
```

### Router de Negócios - `routes/business.js`

```javascript
const express = require('express');
const router = express.Router();
const businessController = require('../controllers/businessController');

router.get('/', businessController.getAllBusiness);
router.get('/:id', businessController.getBusinessById);
router.post('/', businessController.createBusiness);

module.exports = router;
```

### Controller de Negócios - `controllers/businessController.js`

```javascript
const businessDao = require('../dao/businessDao');

class BusinessController {
  async getAllBusiness(req, res) {
    try {
      const businesses = await businessDao.getAllBusiness();
      res.status(200).json(businesses);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getBusinessById(req, res) {
    try {
      const business = await businessDao.getBusinessById(req.params.id);
      if (!business) {
        return res.status(404).json({ message: 'Negócio não encontrado' });
      }
      res.status(200).json(business);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createBusiness(req, res) {
    try {
      const newBusiness = await businessDao.createBusiness(req.body);
      res.status(201).json(newBusiness);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new BusinessController();
```

### Router de Pedidos - `routes/orders.js`

```javascript
const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/ordersController');

router.get('/', ordersController.getAllOrders);
router.get('/:id', ordersController.getOrderById);
router.post('/', ordersController.createOrder);

module.exports = router;
```

### Controller de Pedidos - `controllers/ordersController.js`

```javascript
const ordersDao = require('../dao/ordersDao');
const businessDao = require('../dao/businessDao');

class OrdersController {
  async getAllOrders(req, res) {
    try {
      const orders = await ordersDao.getAllOrders();
      res.status(200).json(orders);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getOrderById(req, res) {
    try {
      const order = await ordersDao.getOrderById(req.params.id);
      if (!order) {
        return res.status(404).json({ message: 'Pedido não encontrado' });
      }
      res.status(200).json(order);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createOrder(req, res) {
    try {
      const { userId, businessId, products } = req.body;
      
      // Buscar informações do negócio
      const business = await businessDao.getBusinessById(businessId);
      if (!business) {
        return res.status(404).json({ message: 'Negócio não encontrado' });
      }

      // Calcular preço total
      let totalPrice = 0;
      const orderProducts = [];

      for (let productIndex of products) {
        if (business.products[productIndex]) {
          const product = business.products[productIndex];
          totalPrice += product.price;
          orderProducts.push(product);
        }
      }

      const orderData = {
        orderNumber: Date.now(),
        business: businessId,
        user: userId,
        products: orderProducts,
        totalPrice: totalPrice
      };

      const newOrder = await ordersDao.createOrder(orderData);
      res.status(201).json(newOrder);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new OrdersController();
```

---

## 📊 Etapa 2: DAO e Modelos MongoDB

### Modelo de Usuário - `models/User.js`

```javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  role: {
    type: String,
    enum: ['customer', 'admin'],
    default: 'customer'
  },
  orders: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
```

### Modelo de Negócio - `models/Business.js`

```javascript
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  description: String
});

const businessSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  products: [productSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Business', businessSchema);
```

### Modelo de Pedido - `models/Order.js`

```javascript
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: Number,
    required: true,
    unique: true
  },
  business: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Business',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  products: [{
    name: String,
    price: Number,
    description: String
  }],
  totalPrice: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'delivered', 'cancelled'],
    default: 'pending'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
```

### DAO de Usuários - `dao/usersDao.js`

```javascript
const User = require('../models/User');

class UsersDao {
  async getAllUsers() {
    return await User.find().populate('orders');
  }

  async getUserById(id) {
    return await User.findById(id).populate('orders');
  }

  async createUser(userData) {
    const user = new User(userData);
    return await user.save();
  }

  async updateUser(id, userData) {
    return await User.findByIdAndUpdate(id, userData, { new: true });
  }

  async deleteUser(id) {
    return await User.findByIdAndDelete(id);
  }
}

module.exports = new UsersDao();
```

### DAO de Negócios - `dao/businessDao.js`

```javascript
const Business = require('../models/Business');

class BusinessDao {
  async getAllBusiness() {
    return await Business.find();
  }

  async getBusinessById(id) {
    return await Business.findById(id);
  }

  async createBusiness(businessData) {
    const business = new Business(businessData);
    return await business.save();
  }
}

module.exports = new BusinessDao();
```

### DAO de Pedidos - `dao/ordersDao.js`

```javascript
const Order = require('../models/Order');

class OrdersDao {
  async getAllOrders() {
    return await Order.find()
      .populate('user', 'name email')
      .populate('business', 'name');
  }

  async getOrderById(id) {
    return await Order.findById(id)
      .populate('user', 'name email')
      .populate('business', 'name');
  }

  async createOrder(orderData) {
    const order = new Order(orderData);
    return await order.save();
  }
}

module.exports = new OrdersDao();
```

---

## 🧪 Etapa 3: Testando os Endpoints

### 1. Criar Usuário

**POST** `http://localhost:8080/api/users`

```json
{
  "name": "João Desenvolvedor",
  "email": "joao@dev.com",
  "role": "customer"
}
```

### 2. Criar Negócio

**POST** `http://localhost:8080/api/business`

```json
{
  "name": "Pizza dos Devs",
  "products": [
    {
      "name": "Pizza Margherita",
      "price": 25.90,
      "description": "Pizza tradicional com tomate e manjericão"
    },
    {
      "name": "Pizza Pepperoni",
      "price": 29.90,
      "description": "Pizza com pepperoni e queijo"
    },
    {
      "name": "Refrigerante",
      "price": 5.00,
      "description": "Coca-Cola 350ml"
    }
  ]
}
```

### 3. Criar Pedido

**POST** `http://localhost:8080/api/orders`

```json
{
  "userId": "USER_ID_AQUI",
  "businessId": "BUSINESS_ID_AQUI",
  "products": [0, 2]
}
```

---

## 🌐 Etapa 4: Frontend Simples

### HTML - `public/index.html`

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Coder Eats - Pedidos</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px;
            border-radius: 10px;
            text-align: center;
            margin-bottom: 30px;
        }
        .orders-container {
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .order-card {
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 15px;
            background: #fafafa;
        }
        .order-header {
            font-weight: bold;
            font-size: 18px;
            color: #333;
            margin-bottom: 10px;
        }
        .order-details {
            margin: 5px 0;
        }
        .products {
            background: #e8f4f8;
            padding: 10px;
            border-radius: 5px;
            margin-top: 10px;
        }
        .total-price {
            font-weight: bold;
            color: #2c5aa0;
            font-size: 16px;
        }
        button {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            margin-bottom: 20px;
        }
        button:hover {
            opacity: 0.9;
        }
        .loading {
            text-align: center;
            padding: 20px;
            font-style: italic;
            color: #666;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🍕 Coder Eats</h1>
        <p>Sistema de Delivery para Desenvolvedores</p>
    </div>
    
    <div class="orders-container">
        <button onclick="loadOrders()">🔄 Carregar Pedidos</button>
        <div id="ordersContainer">
            <div class="loading">Clique em "Carregar Pedidos" para ver os pedidos</div>
        </div>
    </div>

    <script src="index.js"></script>
</body>
</html>
```

### JavaScript - `public/index.js`

```javascript
const API_BASE_URL = 'http://localhost:8080/api';

async function loadOrders() {
    const container = document.getElementById('ordersContainer');
    container.innerHTML = '<div class="loading">Carregando pedidos...</div>';
    
    try {
        const response = await fetch(`${API_BASE_URL}/orders`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const orders = await response.json();
        displayOrders(orders);
        
    } catch (error) {
        console.error('Erro ao carregar pedidos:', error);
        container.innerHTML = `
            <div class="order-card" style="border-color: #ff6b6b; background-color: #ffe0e0;">
                <div style="color: #d63031;">
                    ❌ Erro ao carregar pedidos: ${error.message}
                </div>
                <div style="margin-top: 10px; font-size: 14px; color: #666;">
                    Verifique se o servidor está rodando na porta 8080
                </div>
            </div>
        `;
    }
}

function displayOrders(orders) {
    const container = document.getElementById('ordersContainer');
    
    if (!orders || orders.length === 0) {
        container.innerHTML = `
            <div class="order-card">
                <div style="text-align: center; color: #666;">
                    📭 Nenhum pedido encontrado
                </div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                🍽️ Pedido #${order.orderNumber}
            </div>
            
            <div class="order-details">
                <strong>👤 Cliente:</strong> ${order.user?.name || 'N/A'} (${order.user?.email || 'N/A'})
            </div>
            
            <div class="order-details">
                <strong>🏪 Negócio:</strong> ${order.business?.name || 'N/A'}
            </div>
            
            <div class="order-details">
                <strong>📅 Data:</strong> ${new Date(order.createdAt).toLocaleString('pt-BR')}
            </div>
            
            <div class="order-details">
                <strong>📊 Status:</strong> 
                <span style="
                    background: ${getStatusColor(order.status)}; 
                    color: white; 
                    padding: 3px 8px; 
                    border-radius: 3px; 
                    font-size: 12px;
                ">
                    ${getStatusText(order.status)}
                </span>
            </div>
            
            <div class="products">
                <strong>🛒 Produtos:</strong>
                ${order.products.map(product => `
                    <div style="margin-left: 15px; margin-top: 5px;">
                        • ${product.name} - R$ ${product.price.toFixed(2)}
                        ${product.description ? `<br><span style="font-size: 12px; color: #666; margin-left: 15px;">${product.description}</span>` : ''}
                    </div>
                `).join('')}
            </div>
            
            <div class="order-details total-price">
                💰 <strong>Total: R$ ${order.totalPrice.toFixed(2)}</strong>
            </div>
        </div>
    `).join('');
}

function getStatusColor(status) {
    const colors = {
        'pending': '#f39c12',
        'confirmed': '#3498db',
        'delivered': '#27ae60',
        'cancelled': '#e74c3c'
    };
    return colors[status] || '#95a5a6';
}

function getStatusText(status) {
    const texts = {
        'pending': 'Pendente',
        'confirmed': 'Confirmado',
        'delivered': 'Entregue',
        'cancelled': 'Cancelado'
    };
    return texts[status] || status;
}

// Carregar pedidos automaticamente quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    console.log('Frontend carregado! Clique em "Carregar Pedidos" para começar.');
});
```

---

## 🔧 Configuração do package.json

```json
{
  "name": "coder-eats",
  "version": "1.0.0",
  "description": "Sistema de delivery para desenvolvedores",
  "main": "app.js",
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.5.0",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

---

## 🚀 Executando o Projeto

### 1. Iniciar o MongoDB
```bash
# Windows
net start MongoDB

# macOS/Linux  
sudo service mongod start
```

### 2. Iniciar o Backend
```bash
npm run dev
```

### 3. Iniciar o Frontend
- Abra o arquivo `public/index.html` no Visual Studio Code
- Clique com o botão direito e selecione "Open with Live Server"
- Ou acesse: `http://127.0.0.1:5500/public/`

---

## 🛠️ Problemas Comuns e Soluções

### CORS Error
Se aparecer erro de CORS, verifique se a configuração no `app.js` está correta:

```javascript
app.use(cors({
  origin: 'http://127.0.0.1:5500',  // URL do Live Server
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));
```

### Conexão MongoDB
Certifique-se de que o MongoDB está rodando:
- Verifique a string de conexão
- Teste a conexão no MongoDB Compass

### Portas Ocupadas
- Backend: Porta 8080
- Frontend: Porta 5500 (Live Server)

---

## 📝 Exercícios Práticos

1. **Adicionar validação de dados** nos controllers
2. **Implementar status de pedido** (pendente, confirmado, entregue, cancelado)
3. **Criar endpoint para atualizar pedidos**
4. **Adicionar campo de endereço** no usuário
5. **Implementar sistema de autenticação** básico

---

## 🎯 Próximos Passos

- Implementar autenticação JWT
- Adicionar middleware de validação
- Criar testes automatizados
- Implementar WebSockets para atualizações em tempo real
- Adicionar sistema de avaliações

---

## 📚 Recursos Adicionais

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [CORS Documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

## ✅ Checklist da Aula

- [ ] Configuração inicial do projeto
- [ ] Criação de routers e controllers
- [ ] Implementação dos modelos MongoDB
- [ ] Criação dos DAOs
- [ ] Testes dos endpoints
- [ ] Desenvolvimento do frontend
- [ ] Configuração do CORS
- [ ] Teste da aplicação completa

