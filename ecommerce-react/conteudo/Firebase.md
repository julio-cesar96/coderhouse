# Guia Completo: Firebase e Firestore em React

## 📚 Índice

1. [Introdução ao Firebase](#1-introdução-ao-firebase)
2. [Por Onde Começar](#2-por-onde-começar)
3. [Firestore: Estrutura e Conceitos](#3-firestore-estrutura-e-conceitos)
4. [Configurando a Aplicação React](#4-configurando-a-aplicação-react)
5. [Acessando Dados (Read)](#5-acessando-dados-read)
6. [Criando e Modificando Dados (Write)](#6-criando-e-modificando-dados-write)
7. [Exercícios Práticos](#7-exercícios-práticos)
8. [Boas Práticas e Dicas](#8-boas-práticas-e-dicas)

---

## 1. Introdução ao Firebase

### 🤔 O que é Firebase?

Firebase é uma plataforma de cloud services desenvolvida pelo Google que oferece diversos serviços backend para aplicações web e mobile. Ele elimina a necessidade de criar e manter sua própria infraestrutura de servidor.

### 🆚 Serverless vs Arquitetura Tradicional

**Arquitetura Tradicional:**
- Você precisa configurar e manter servidores
- Gerenciar escalabilidade manualmente
- Custos fixos independente do uso
- Requer conhecimento em DevOps e infraestrutura

**Serverless (Firebase):**
- Sem necessidade de gerenciar servidores
- Escalabilidade automática
- Paga apenas pelo que usa
- Foco total no desenvolvimento da aplicação

### 💡 Por que usar Firebase?

```javascript
// Antes: Precisávamos criar toda uma API
// - Configurar servidor (Node.js, Express)
// - Configurar banco de dados (MongoDB, PostgreSQL)
// - Implementar autenticação
// - Gerenciar deploy e escalabilidade

// Depois: Com Firebase
// - Integração direta no frontend
// - Banco de dados em tempo real
// - Autenticação pronta
// - Deploy automático
```

**Vantagens:**
- ✅ Plano gratuito generoso
- ✅ Rápida prototipagem
- ✅ Integração fácil com React
- ✅ Dados em tempo real
- ✅ Hospedagem inclusa

---

## 2. Por Onde Começar

### 📝 Passo 1: Criar Conta e Projeto

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Adicionar projeto"
3. Escolha um nome para seu projeto
4. Configure o Google Analytics (opcional)
5. Aguarde a criação do projeto

### 🗄️ Passo 2: Criar Banco de Dados Firestore

1. No painel lateral, clique em "Firestore Database"
2. Clique em "Criar banco de dados"
3. Escolha o modo:
   - **Modo de produção**: Requer regras de segurança
   - **Modo de teste**: Permite acesso por 30 dias (ideal para desenvolvimento)
4. Escolha a localização (ex: southamerica-east1)

### 🌐 Passo 3: Registrar App Web

1. No painel principal, clique no ícone Web (`</>`)
2. Registre seu app com um apelido
3. **IMPORTANTE**: Copie as credenciais que aparecem:

```javascript
// Suas credenciais do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdefghijklmnop"
};
```

### 📋 Checklist Inicial

```markdown
☐ Conta criada no Firebase
☐ Projeto criado
☐ Firestore Database criado
☐ Primeira coleção "items" criada
☐ Pelo menos 2 documentos adicionados manualmente
☐ App web registrado
☐ Credenciais salvas
```

---

## 3. Firestore: Estrutura e Conceitos

### 🏗️ Estrutura de Dados

O Firestore organiza dados em uma hierarquia simples:

```
Database (Banco de Dados)
├── Collection (Coleção) - "items"
│   ├── Document (Documento) - ID auto-gerado ou customizado
│   │   ├── Field: value (Campo: valor)
│   │   ├── Field: value
│   │   └── Subcollection (opcional)
│   └── Document
└── Collection - "orders"
    └── Document
```

**Exemplo Visual:**

```javascript
// Estrutura no Firestore
items (coleção)
  ├── item1 (documento)
  │   ├── title: "Camiseta React"
  │   ├── price: 50
  │   ├── stock: 10
  │   └── category: "camisetas"
  └── item2 (documento)
      ├── title: "Caneca JavaScript"
      ├── price: 30
      ├── stock: 25
      └── category: "canecas"
```

### 📊 Tipos de Dados Suportados

```javascript
// Tipos de dados no Firestore
const exemploDocumento = {
  // String
  nome: "Produto Exemplo",
  
  // Number (inteiros e decimais)
  preco: 99.90,
  estoque: 50,
  
  // Boolean
  disponivel: true,
  
  // Array (não pode ter sub-arrays!)
  categorias: ["eletrônicos", "acessórios"],
  tamanhos: ["P", "M", "G"],
  
  // Map (objeto aninhado)
  detalhes: {
    peso: "500g",
    dimensoes: "10x20x5cm",
    cor: "azul"
  },
  
  // Timestamp (data e hora)
  criadoEm: serverTimestamp(),
  
  // Geopoint (localização)
  localizacao: new GeoPoint(-23.5505, -46.6333),
  
  // Null
  desconto: null,
  
  // Reference (referência a outro documento)
  fornecedor: doc(db, "suppliers", "supplier123")
};
```

⚠️ **IMPORTANTE:** Arrays não podem conter sub-arrays!

```javascript
// ❌ ERRADO
const errado = {
  dados: [[1, 2], [3, 4]] // Sub-arrays não permitidos!
};

// ✅ CORRETO
const correto = {
  dados: [
    { valores: [1, 2] },
    { valores: [3, 4] }
  ]
};
```

---

## 4. Configurando a Aplicação React

### 📦 Passo 1: Instalar Firebase

```bash
npm install firebase
```

### 🔧 Passo 2: Criar Arquivo de Configuração

Crie o arquivo `src/services/firebase/config.js`:

```javascript
// src/services/firebase/config.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Suas credenciais do Firebase
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore
export const db = getFirestore(app);
```

### 🔐 Passo 3: Configurar Variáveis de Ambiente

Crie o arquivo `.env` na raiz do projeto:

```env
REACT_APP_FIREBASE_API_KEY=sua_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=seu-projeto
REACT_APP_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abcdefghijklmnop
```

⚠️ **Não esqueça de adicionar `.env` ao `.gitignore`!**

### 📋 Checklist de Configuração

```markdown
☐ Firebase instalado via NPM
☐ Arquivo de configuração criado
☐ Variáveis de ambiente configuradas
☐ .env adicionado ao .gitignore
☐ Instância do Firestore exportada
```

---

## 5. Acessando Dados (Read)

### 📖 Conceitos Fundamentais

```javascript
import { 
  collection,  // Referência a uma coleção
  doc,         // Referência a um documento
  getDoc,      // Buscar UM documento
  getDocs,     // Buscar VÁRIOS documentos
  query,       // Criar consulta personalizada
  where        // Filtrar resultados
} from "firebase/firestore";
import { db } from "./services/firebase/config";
```

### 1️⃣ Buscar Todos os Documentos de uma Coleção

```javascript
// ItemListContainer.jsx
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firebase/config";

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        // Criar referência à coleção
        const itemsCollection = collection(db, "items");

        // Buscar todos os documentos
        const snapshot = await getDocs(itemsCollection);
        
        // snapshot contém todos os documentos
        const itemsData = snapshot.docs.map((doc) => ({
          id: doc.id,        // ID do documento
          ...doc.data()      // Dados do documento
        }));
        
        setItems(itemsData);
      } catch (error) {
        console.error("Erro ao buscar items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <h2>Produtos</h2>
      <div className="item-list">
        {items.map((item) => (
          <div key={item.id} className="item-card">
            <h3>{item.title}</h3>
            <p>Preço: R$ {item.price}</p>
            <p>Estoque: {item.stock}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ItemListContainer;
```

### 2️⃣ Buscar Um Documento Específico

```javascript
// ItemDetailContainer.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebase/config";

function ItemDetailContainer() {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Criar referência ao documento específico
    const itemDoc = doc(db, "items", itemId);

    // Buscar o documento
    getDoc(itemDoc)
      .then((snapshot) => {
        if (snapshot.exists()) {
          // Documento existe
          setItem({
            id: snapshot.id,
            ...snapshot.data()
          });
        } else {
          console.log("Documento não encontrado");
        }
      })
      .catch((error) => {
        console.error("Erro ao buscar item:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [itemId]);

  if (loading) return <p>Carregando...</p>;
  if (!item) return <p>Produto não encontrado</p>;

  return (
    <div className="item-detail">
      <h2>{item.title}</h2>
      <img src={item.image} alt={item.title} />
      <p className="price">R$ {item.price}</p>
      <p className="description">{item.description}</p>
      <p>Estoque disponível: {item.stock}</p>
      <button>Adicionar ao Carrinho</button>
    </div>
  );
}

export default ItemDetailContainer;
```

### 3️⃣ Buscar com Filtros (Queries)

```javascript
// ItemListContainer.jsx - Com filtro por categoria
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../services/firebase/config";

function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const itemsCollection = collection(db, "items");
        
        // Se há categoria, criar query com filtro
        const queryRef = categoryId
          ? query(itemsCollection, where("category", "==", categoryId))
          : itemsCollection;

        const snapshot = await getDocs(queryRef);
        
        const itemsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setItems(itemsData);
      } catch (error) {
        console.error("Erro ao buscar items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [categoryId]);

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <h2>{categoryId ? `Categoria: ${categoryId}` : "Todos os Produtos"}</h2>
      <div className="item-list">
        {items.map((item) => (
          <div key={item.id} className="item-card">
            <h3>{item.title}</h3>
            <p>Preço: R$ {item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ItemListContainer;
```

### 🔍 Exemplos de Queries Avançadas

```javascript
// Múltiplos filtros
const q = query(
  collection(db, "items"),
  where("category", "==", "camisetas"),
  where("price", "<=", 100)
);

// Ordenação
import { orderBy } from "firebase/firestore";

const q = query(
  collection(db, "items"),
  orderBy("price", "asc") // "asc" ou "desc"
);

// Limite de resultados
import { limit } from "firebase/firestore";

const q = query(
  collection(db, "items"),
  limit(10)
);

// Combinando tudo
const q = query(
  collection(db, "items"),
  where("category", "==", "camisetas"),
  where("stock", ">", 0),
  orderBy("price", "asc"),
  limit(20)
);
```

---

## 6. Criando e Modificando Dados (Write)

### ➕ Criar Novo Documento (addDoc)

```javascript
// CheckoutForm.jsx
import { useState, useContext } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../services/firebase/config";
import { CartContext } from "../context/CartContext";

function CheckoutForm() {
  const { cart, getTotalPrice, clearCart } = useContext(CartContext);
  const [orderId, setOrderId] = useState(null);
  const [buyer, setBuyer] = useState({
    name: "",
    phone: "",
    email: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Criar objeto do pedido
    const order = {
      buyer: {
        name: buyer.name,
        phone: buyer.phone,
        email: buyer.email
      },
      items: cart.map((item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity
      })),
      total: getTotalPrice(),
      date: serverTimestamp() // Timestamp do servidor
    };

    try {
      // Adicionar documento à coleção "orders"
      const ordersCollection = collection(db, "orders");
      const docRef = await addDoc(ordersCollection, order);
      
      // docRef.id contém o ID auto-gerado
      setOrderId(docRef.id);
      clearCart();
      
      alert(`Pedido criado com sucesso! ID: ${docRef.id}`);
    } catch (error) {
      console.error("Erro ao criar pedido:", error);
      alert("Erro ao processar pedido. Tente novamente.");
    }
  };

  if (orderId) {
    return (
      <div className="order-success">
        <h2>✅ Pedido Realizado!</h2>
        <p>Número do pedido: <strong>{orderId}</strong></p>
        <p>Você receberá um email de confirmação em breve.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <h2>Finalizar Compra</h2>
      
      <input
        type="text"
        placeholder="Nome completo"
        value={buyer.name}
        onChange={(e) => setBuyer({...buyer, name: e.target.value})}
        required
      />
      
      <input
        type="tel"
        placeholder="Telefone"
        value={buyer.phone}
        onChange={(e) => setBuyer({...buyer, phone: e.target.value})}
        required
      />
      
      <input
        type="email"
        placeholder="Email"
        value={buyer.email}
        onChange={(e) => setBuyer({...buyer, email: e.target.value})}
        required
      />
      
      <div className="order-summary">
        <h3>Resumo do Pedido</h3>
        {cart.map((item) => (
          <p key={item.id}>
            {item.title} x{item.quantity} - R$ {item.price * item.quantity}
          </p>
        ))}
        <p className="total">Total: R$ {getTotalPrice()}</p>
      </div>
      
      <button type="submit">Confirmar Pedido</button>
    </form>
  );
}

export default CheckoutForm;
```

### 🔄 Atualizar Documento Existente (updateDoc)

```javascript
// Exemplo: Atualizar estoque após compra
import { doc, updateDoc, increment } from "firebase/firestore";

async function updateStock(itemId, quantitySold) {
  try {
    const itemRef = doc(db, "items", itemId);
    
    await updateDoc(itemRef, {
      stock: increment(-quantitySold), // Decrementa o estoque
      lastSold: serverTimestamp()      // Atualiza última venda
    });
    
    console.log("Estoque atualizado com sucesso!");
  } catch (error) {
    console.error("Erro ao atualizar estoque:", error);
  }
}

// Uso
updateStock("item123", 2); // Remove 2 unidades do estoque
```

### 📝 Atualizar Múltiplos Documentos (Batch Write)

```javascript
// Atualizar estoques de múltiplos produtos de uma vez
import { writeBatch, doc } from "firebase/firestore";
import { db } from "../services/firebase/config";

async function updateMultipleStocks(cartItems) {
  // Criar batch
  const batch = writeBatch(db);

  // Adicionar operações ao batch
  cartItems.forEach((item) => {
    const itemRef = doc(db, "items", item.id);
    batch.update(itemRef, {
      stock: increment(-item.quantity)
    });
  });

  try {
    // Executar todas as operações de uma vez
    await batch.commit();
    console.log("Todos os estoques atualizados!");
  } catch (error) {
    console.error("Erro ao atualizar estoques:", error);
  }
}

// Uso completo no checkout
async function processCheckout(buyer, cart) {
  const batch = writeBatch(db);

  // 1. Criar o pedido
  const orderRef = doc(collection(db, "orders"));
  batch.set(orderRef, {
    buyer,
    items: cart.map(item => ({
      id: item.id,
      title: item.title,
      price: item.price,
      quantity: item.quantity
    })),
    total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    date: serverTimestamp()
  });

  // 2. Atualizar estoques
  cart.forEach((item) => {
    const itemRef = doc(db, "items", item.id);
    batch.update(itemRef, {
      stock: increment(-item.quantity)
    });
  });

  // 3. Executar tudo
  try {
    await batch.commit();
    return orderRef.id;
  } catch (error) {
    console.error("Erro no checkout:", error);
    throw error;
  }
}
```

### 🗑️ Deletar Documento

```javascript
import { doc, deleteDoc } from "firebase/firestore";

async function deleteItem(itemId) {
  try {
    await deleteDoc(doc(db, "items", itemId));
    console.log("Item deletado com sucesso!");
  } catch (error) {
    console.error("Erro ao deletar item:", error);
  }
}
```

---

## 7. Exercícios Práticos

### 🎯 Exercício 1: Item Collection I

**Objetivo:** Criar e popular sua coleção de produtos.

**Passos:**

1. Acesse o Firebase Console
2. Crie uma coleção chamada "items"
3. Adicione manualmente pelo menos 2 produtos com a seguinte estrutura:

```javascript
// Estrutura de cada produto
{
  title: "Nome do Produto",
  description: "Descrição detalhada",
  price: 99.90,
  stock: 10,
  category: "categoria",
  image: "url_da_imagem"
}
```

**Exemplo de produtos:**

```javascript
// Produto 1
{
  title: "Camiseta React",
  description: "Camiseta 100% algodão com logo do React",
  price: 59.90,
  stock: 25,
  category: "camisetas",
  image: "https://exemplo.com/camiseta-react.jpg"
}

// Produto 2
{
  title: "Caneca JavaScript",
  description: "Caneca de porcelana com tema JavaScript",
  price: 29.90,
  stock: 50,
  category: "canecas",
  image: "https://exemplo.com/caneca-js.jpg"
}
```

### 🎯 Exercício 2: Conectar React ao Firestore

**Objetivo:** Exibir produtos do Firestore na sua aplicação.

```javascript
// src/components/ItemListContainer.jsx
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firebase/config";
import ItemList from "./ItemList";

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const itemsCollection = collection(db, "items");
        const snapshot = await getDocs(itemsCollection);
        
        const itemsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setItems(itemsData);
      } catch (error) {
        console.error("Erro ao buscar items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  return (
    <div className="item-list-container">
      <h1>{greeting}</h1>
      {loading ? (
        <p>Carregando produtos...</p>
      ) : (
        <ItemList items={items} />
      )}
    </div>
  );
}

export default ItemListContainer;
```

### 🎯 Exercício 3: Item Detail com Firestore

**Objetivo:** Buscar e exibir detalhes de um produto específico.

```javascript
// src/components/ItemDetailContainer.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebase/config";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const itemDoc = doc(db, "items", itemId);
        const snapshot = await getDoc(itemDoc);
        
        if (snapshot.exists()) {
          setItem({
            id: snapshot.id,
            ...snapshot.data()
          });
        }
      } catch (error) {
        console.error("Erro ao buscar item:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [itemId]);

  if (loading) return <p>Carregando...</p>;
  if (!item) return <p>Produto não encontrado</p>;

  return <ItemDetail item={item} />;
}

export default ItemDetailContainer;
```

### 🎯 Exercício 4: Item Collection II - Criar Pedidos

**Objetivo:** Implementar a criação de pedidos no Firestore.

```javascript
// src/components/Checkout.jsx
import { useState, useContext } from "react";
import { collection, addDoc, serverTimestamp, writeBatch, doc, increment } from "firebase/firestore";
import { db } from "../services/firebase/config";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cart, getTotalPrice, clearCart } = useContext(CartContext);
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const createOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Criar objeto do pedido
    const order = {
      buyer: {
        name: formData.name,
        phone: formData.phone,
        email: formData.email
      },
      items: cart.map((item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity
      })),
      total: getTotalPrice(),
      date: serverTimestamp(),
      status: "pendente"
    };

    try {
      // Usar batch para operações atômicas
      const batch = writeBatch(db);

      // 1. Criar pedido
      const orderRef = doc(collection(db, "orders"));
      batch.set(orderRef, order);

      // 2. Atualizar estoques
      cart.forEach((item) => {
        const itemRef = doc(db, "items", item.id);
        batch.update(itemRef, {
          stock: increment(-item.quantity)
        });
      });

      // 3. Executar batch
      await batch.commit();

      // Sucesso!
      setOrderId(orderRef.id);
      clearCart();
    } catch (error) {
      console.error("Erro ao criar pedido:", error);
      alert("Erro ao processar pedido. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="order-success">
        <h2>✅ Pedido Realizado com Sucesso!</h2>
        <p>Número do pedido: <strong>{orderId}</strong></p>
        <p>Enviamos um email de confirmação para {formData.email}</p>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h2>Finalizar Compra</h2>
      
      <form onSubmit={createOrder}>
        <div className="form-group">
          <label htmlFor="name">Nome Completo</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Telefone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="order-summary">
          <h3>Resumo do Pedido</h3>
          {cart.map((item) => (
            <div key={item.id} className="order-item">
              <span>{item.title}</span>
              <span>x{item.quantity}</span>
              <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="order-total">
            <strong>Total: R$ {getTotalPrice().toFixed(2)}</strong>
          </div>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Processando..." : "Confirmar Pedido"}
        </button>
      </form>
    </div>
  );
}

export default Checkout;
```

### 🎯 Exercício 5: Custom Hook para Firestore

**Objetivo:** Criar um hook reutilizável para buscar dados.

```javascript
// src/hooks/useFirestore.js
import { useState, useEffect } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../services/firebase/config";

/**
 * Hook customizado para buscar dados do Firestore
 * @param {string} collectionName - Nome da coleção
 * @param {array} filters - Array de filtros [field, operator, value]
 * @returns {object} - { data, loading, error }
 */
export function useFirestore(collectionName, filters = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        let queryRef = collection(db, collectionName);

        // Aplicar filtros se houver
        if (filters.length > 0) {
          const conditions = filters.map(([field, operator, value]) => 
            where(field, operator, value)
          );
          queryRef = query(queryRef, ...conditions);
        }

        const snapshot = await getDocs(queryRef);
        const docs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        setData(docs);
      } catch (err) {
        console.error("Erro ao buscar dados:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [collectionName, JSON.stringify(filters)]);

  return { data, loading, error };
}

// Uso do hook
function ItemListContainer() {
  const { data: items, loading, error } = useFirestore("items");

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Erro ao carregar produtos</p>;

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
}

// Com filtros
function CamisetasContainer() {
  const { data: items, loading } = useFirestore("items", [
    ["category", "==", "camisetas"],
    ["stock", ">", 0]
  ]);

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
}
```

### 🎯 Exercício 6: Importação em Lote

**Objetivo:** Adicionar múltiplos produtos de uma vez.

```javascript
// src/utils/seedDatabase.js
import { collection, writeBatch, doc } from "firebase/firestore";
import { db } from "../services/firebase/config";

const products = [
  {
    title: "Camiseta React",
    description: "Camiseta 100% algodão com logo do React",
    price: 59.90,
    stock: 25,
    category: "camisetas",
    image: "https://exemplo.com/react.jpg"
  },
  {
    title: "Caneca JavaScript",
    description: "Caneca de porcelana 300ml",
    price: 29.90,
    stock: 50,
    category: "canecas",
    image: "https://exemplo.com/js.jpg"
  },
  {
    title: "Mouse Pad Code",
    description: "Mouse pad de borracha antiderrapante",
    price: 39.90,
    stock: 30,
    category: "acessorios",
    image: "https://exemplo.com/mousepad.jpg"
  },
  {
    title: "Adesivos Dev",
    description: "Pack com 20 adesivos de tecnologia",
    price: 19.90,
    stock: 100,
    category: "acessorios",
    image: "https://exemplo.com/stickers.jpg"
  },
  {
    title: "Camiseta TypeScript",
    description: "Camiseta premium com logo TypeScript",
    price: 64.90,
    stock: 20,
    category: "camisetas",
    image: "https://exemplo.com/ts.jpg"
  }
];

/**
 * Adiciona múltiplos produtos ao Firestore usando batch
 */
export async function seedProducts() {
  const batch = writeBatch(db);
  const itemsCollection = collection(db, "items");

  products.forEach((product) => {
    const docRef = doc(itemsCollection);
    batch.set(docRef, product);
  });

  try {
    await batch.commit();
    console.log("✅ Produtos adicionados com sucesso!");
    return { success: true, count: products.length };
  } catch (error) {
    console.error("❌ Erro ao adicionar produtos:", error);
    return { success: false, error };
  }
}

// Componente para usar a seed
function AdminPanel() {
  const [seeding, setSeeding] = useState(false);

  const handleSeed = async () => {
    setSeeding(true);
    const result = await seedProducts();
    if (result.success) {
      alert(`${result.count} produtos adicionados!`);
    } else {
      alert("Erro ao adicionar produtos");
    }
    setSeeding(false);
  };

  return (
    <div>
      <h2>Painel Admin</h2>
      <button onClick={handleSeed} disabled={seeding}>
        {seeding ? "Adicionando..." : "Adicionar Produtos de Exemplo"}
      </button>
    </div>
  );
}
```

### 🎯 Exercício 7: Sistema de Paginação

**Objetivo:** Implementar paginação no catálogo de produtos.

```javascript
// src/components/PaginatedItemList.jsx
import { useState, useEffect } from "react";
import { 
  collection, 
  query, 
  orderBy, 
  limit, 
  startAfter, 
  getDocs 
} from "firebase/firestore";
import { db } from "../services/firebase/config";

function PaginatedItemList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastDoc, setLastDoc] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  
  const ITEMS_PER_PAGE = 6;

  const fetchItems = async (loadMore = false) => {
    setLoading(true);

    try {
      let q = query(
        collection(db, "items"),
        orderBy("title"),
        limit(ITEMS_PER_PAGE)
      );

      // Se for "carregar mais", começar após o último documento
      if (loadMore && lastDoc) {
        q = query(
          collection(db, "items"),
          orderBy("title"),
          startAfter(lastDoc),
          limit(ITEMS_PER_PAGE)
        );
      }

      const snapshot = await getDocs(q);
      
      if (snapshot.empty) {
        setHasMore(false);
        return;
      }

      const newItems = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      // Guardar o último documento
      setLastDoc(snapshot.docs[snapshot.docs.length - 1]);

      // Se retornou menos itens que o limite, não há mais páginas
      if (snapshot.docs.length < ITEMS_PER_PAGE) {
        setHasMore(false);
      }

      // Adicionar ou substituir items
      setItems(loadMore ? [...items, ...newItems] : newItems);
    } catch (error) {
      console.error("Erro ao buscar items:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="paginated-list">
      <h2>Produtos</h2>
      
      <div className="items-grid">
        {items.map((item) => (
          <div key={item.id} className="item-card">
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p>R$ {item.price.toFixed(2)}</p>
          </div>
        ))}
      </div>

      {loading && <p>Carregando...</p>}

      {hasMore && !loading && (
        <button onClick={() => fetchItems(true)}>
          Carregar Mais
        </button>
      )}

      {!hasMore && <p>Não há mais produtos</p>}
    </div>
  );
}

export default PaginatedItemList;
```

---

## 8. Boas Práticas e Dicas

### ⚡ Performance e Otimização

#### 1. Use useEffect com Dependências Corretas

```javascript
// ❌ ERRADO - Busca infinita
useEffect(() => {
  getDocs(collection(db, "items")).then(/* ... */);
}); // Sem array de dependências!

// ✅ CORRETO
useEffect(() => {
  getDocs(collection(db, "items")).then(/* ... */);
}, []); // Array vazio = executa uma vez

// ✅ CORRETO - Com dependências
useEffect(() => {
  if (categoryId) {
    const q = query(
      collection(db, "items"),
      where("category", "==", categoryId)
    );
    getDocs(q).then(/* ... */);
  }
}, [categoryId]); // Reexecuta quando categoryId muda
```

#### 2. Crie Índices Compostos

Para queries com múltiplos where ou orderBy, o Firestore requer índices compostos. O console mostrará um link para criar o índice quando necessário.

```javascript
// Esta query requer índice composto
const q = query(
  collection(db, "items"),
  where("category", "==", "camisetas"),
  orderBy("price", "asc")
);
```

#### 3. Limite Sempre os Resultados

```javascript
// ❌ EVITE - Busca TODOS os documentos
getDocs(collection(db, "items"));

// ✅ MELHOR - Limita resultados
const q = query(
  collection(db, "items"),
  limit(20)
);
getDocs(q);
```

#### 4. Use Batch para Múltiplas Operações

```javascript
// ❌ EVITE - Múltiplas chamadas
for (const item of cart) {
  await updateDoc(doc(db, "items", item.id), {
    stock: increment(-item.quantity)
  });
}

// ✅ MELHOR - Uma única operação batch
const batch = writeBatch(db);
cart.forEach((item) => {
  const ref = doc(db, "items", item.id);
  batch.update(ref, { stock: increment(-item.quantity) });
});
await batch.commit();
```

### 🔒 Segurança e Regras

#### Configurar Regras de Segurança

No Firebase Console, vá em Firestore Database > Regras:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Permitir leitura de items para todos
    match /items/{itemId} {
      allow read: if true;
      allow write: if false; // Apenas via admin SDK
    }
    
    // Permitir criar orders, mas não ler/editar
    match /orders/{orderId} {
      allow create: if request.auth != null; // Usuário autenticado
      allow read: if request.auth != null 
                  && request.auth.uid == resource.data.userId;
      allow update, delete: if false;
    }
  }
}
```

### 🎨 Estrutura de Projeto Recomendada

```
src/
├── components/
│   ├── ItemList/
│   │   ├── ItemList.jsx
│   │   └── ItemList.css
│   ├── ItemDetail/
│   │   ├── ItemDetail.jsx
│   │   └── ItemDetail.css
│   └── Checkout/
│       ├── Checkout.jsx
│       └── Checkout.css
├── context/
│   └── CartContext.jsx
├── hooks/
│   ├── useFirestore.js
│   └── useCart.js
├── services/
│   └── firebase/
│       ├── config.js
│       └── firestore.js
└── utils/
    └── seedDatabase.js
```

### 💡 Dicas Importantes

#### 1. **Variáveis de Ambiente**

```javascript
// ✅ CORRETO - Use variáveis de ambiente
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  // ...
};

// ❌ ERRADO - Nunca comite credenciais no código
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXX",
  // ...
};
```

#### 2. **Tratamento de Erros**

```javascript
try {
  await addDoc(collection(db, "orders"), order);
} catch (error) {
  // Tratar erros específicos
  if (error.code === "permission-denied") {
    alert("Você não tem permissão para esta operação");
  } else if (error.code === "unavailable") {
    alert("Serviço temporariamente indisponível");
  } else {
    alert("Erro ao processar pedido");
  }
  console.error("Erro:", error);
}
```

#### 3. **Validação de Estoque**

```javascript
// Verificar estoque antes de criar pedido
async function validateStock(cart) {
  const errors = [];
  
  for (const item of cart) {
    const docRef = doc(db, "items", item.id);
    const docSnap = await getDoc(docRef);
    
    if (!docSnap.exists()) {
      errors.push(`Produto ${item.title} não encontrado`);
    } else if (docSnap.data().stock < item.quantity) {
      errors.push(`Estoque insuficiente para ${item.title}`);
    }
  }
  
  return errors;
}

// Uso
const errors = await validateStock(cart);
if (errors.length > 0) {
  alert(errors.join("\n"));
  return;
}
```

#### 4. **Loading States**

```javascript
function ItemListContainer() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const snapshot = await getDocs(collection(db, "items"));
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setItems(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;
  if (items.length === 0) return <div>Nenhum produto encontrado</div>;

  return <ItemList items={items} />;
}
```

### 📊 Monitoramento e Debug

#### Console do Firebase

- **Usage**: Monitore quantas leituras/escritas sua app está fazendo
- **Indexes**: Crie índices compostos quando necessário
- **Rules**: Teste suas regras de segurança

#### Debug no React

```javascript
// Adicione logs para debug
useEffect(() => {
  const fetchItems = async () => {
    try {
      console.log("🔍 Buscando items...");
      
      const snapshot = await getDocs(collection(db, "items"));
      
      console.log("✅ Items recebidos:", snapshot.size);
      console.log("📦 Dados:", snapshot.docs.map(d => d.data()));
    } catch (error) {
      console.error("❌ Erro:", error);
    }
  };

  fetchItems();
}, []);
```

### 🚀 Próximos Passos

1. **Autenticação**: Implemente login com Firebase Auth
2. **Storage**: Adicione upload de imagens com Firebase Storage
3. **Real-time**: Use `onSnapshot` para dados em tempo real
4. **Cloud Functions**: Automatize tarefas no backend
5. **Hosting**: Faça deploy com Firebase Hosting

### 📚 Recursos Adicionais

- [Documentação Oficial do Firebase](https://firebase.google.com/docs)
- [Firestore Data Modeling](https://firebase.google.com/docs/firestore/manage-data/structure-data)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Pricing](https://firebase.google.com/pricing)

### ⚠️ Lembrete: Regras de Segurança

Se você criou seu banco em "modo de teste", lembre-se de atualizar a data limite nas regras:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      // Altere a data para continuar testando
      allow read, write: if request.time < timestamp.date(2025, 12, 31);
    }
  }
}
```

---

## 🎓 Resumo da Aula

### Aprendemos:

✅ O que é Firebase e arquitetura serverless  
✅ Como estruturar dados no Firestore  
✅ Configurar Firebase em uma aplicação React  
✅ Operações de leitura: `getDoc`, `getDocs`, `query`, `where`  
✅ Operações de escrita: `addDoc`, `updateDoc`, `writeBatch`  
✅ Criar sistema de pedidos completo  
✅ Boas práticas e otimizações  

### Próximas Atividades:

1. Implementar o sistema de pedidos no seu e-commerce
2. Substituir as promises mock por chamadas ao Firestore
3. Adicionar validação de estoque
4. Criar a coleção de orders
5. Testar o fluxo completo de compra

---

**🎯 Boa aula e bom código! 🚀**