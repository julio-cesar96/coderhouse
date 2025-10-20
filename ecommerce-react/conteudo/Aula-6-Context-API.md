# Context API em React - Guia Completo da Aula

## 📚 Índice

1. [Introdução ao Context API](#introdução-ao-context-api)
2. [Criação de Context](#criação-de-context)
3. [Provider e Consumer](#provider-e-consumer)
4. [Context Dinâmico - Custom Provider](#context-dinâmico---custom-provider)
5. [Rendering Condicional](#rendering-condicional)
6. [Otimização de Renderização](#otimização-de-renderização)
7. [Exercícios Práticos](#exercícios-práticos)

---

## 🎯 Objetivos da Aula

- ✅ Organizar os eventos aplicativos de nossos projetos
- ✅ Criar interações persistentes entre componentes
- ✅ Desenvolver implementações customizadas de context
- ✅ Diagnosticar e solucionar problemas de rendering

---

## Introdução ao Context API

### O que é Context API?

Context API é uma ferramenta do React que permite **compartilhar dados entre componentes** sem precisar passar props manualmente através de cada nível da árvore de componentes (evitando o "prop drilling").

### 🤔 Quando usar Context?

✅ **Use Context para:**
- Dados do usuário autenticado
- Tema da aplicação (dark/light mode)
- Idioma/localização
- Carrinho de compras
- Configurações globais

❌ **Não use Context para:**
- Dados que mudam com muita frequência
- Substituir todas as props
- Gerenciamento de estado complexo (considere Redux/Zustand)

### Benefícios do Context

```javascript
// ❌ SEM Context - Prop Drilling
<App>
  <Header user={user}>
    <Navigation user={user}>
      <UserMenu user={user} />
    </Navigation>
  </Header>
</App>

// ✅ COM Context - Acesso direto
<App>
  <UserProvider>
    <Header>
      <Navigation>
        <UserMenu /> {/* Acessa user diretamente do context */}
      </Navigation>
    </Header>
  </UserProvider>
</App>
```

---

## Criação de Context

### Passo 1: Criar o Context

```javascript
// src/context/UserContext.js
import { createContext } from 'react';

// Criando o context com valor padrão
export const UserContext = createContext({
  user: null,
  isLoggedIn: false
});
```

### 📝 Anatomia do createContext

```javascript
const MeuContext = createContext(valorPadrao);

// valorPadrao: usado APENAS quando um componente não tem Provider acima dele
// É uma boa prática definir a estrutura esperada dos dados
```

### Exemplo Completo: Theme Context

```javascript
// src/context/ThemeContext.js
import { createContext } from 'react';

export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {} // função placeholder
});
```

---

## Provider e Consumer

### O Context.Provider

O Provider é o componente que **fornece** os dados para seus componentes filhos.

```javascript
// src/App.js
import { UserContext } from './context/UserContext';

function App() {
  const userData = {
    user: { name: 'Maria', email: 'maria@email.com' },
    isLoggedIn: true
  };

  return (
    <UserContext.Provider value={userData}>
      <Header />
      <MainContent />
      <Footer />
    </UserContext.Provider>
  );
}
```

### Consumindo o Context com useContext

```javascript
// src/components/Header.js
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

function Header() {
  // Hook useContext para acessar os dados
  const { user, isLoggedIn } = useContext(UserContext);

  return (
    <header>
      {isLoggedIn ? (
        <p>Bem-vindo, {user.name}!</p>
      ) : (
        <p>Faça login</p>
      )}
    </header>
  );
}
```

### 📊 Exemplo Completo: Sistema de Autenticação

```javascript
// src/context/AuthContext.js
import { createContext } from 'react';

export const AuthContext = createContext({
  user: null,
  isLoggedIn: false,
  login: () => {},
  logout: () => {}
});
```

```javascript
// src/App.js
import { AuthContext } from './context/AuthContext';
import Dashboard from './components/Dashboard';

function App() {
  const authData = {
    user: { 
      id: 1, 
      name: 'João Silva', 
      role: 'admin' 
    },
    isLoggedIn: true,
    login: (credentials) => console.log('Login:', credentials),
    logout: () => console.log('Logout')
  };

  return (
    <AuthContext.Provider value={authData}>
      <Dashboard />
    </AuthContext.Provider>
  );
}
```

```javascript
// src/components/Dashboard.js
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Dashboard() {
  const { user, isLoggedIn, logout } = useContext(AuthContext);

  if (!isLoggedIn) {
    return <p>Acesso negado</p>;
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Olá, {user.name}</p>
      <p>Nível de acesso: {user.role}</p>
      <button onClick={logout}>Sair</button>
    </div>
  );
}
```

---

## Context Dinâmico - Custom Provider

### O que é um Custom Provider?

Um Custom Provider é um componente que **encapsula** o Context.Provider e gerencia seu próprio estado, tornando o context **dinâmico e reutilizável**.

### 🎯 Vantagens do Custom Provider

- Estado interno gerenciado com `useState`
- Funções para manipular os dados
- Lógica centralizada
- Facilita testes e manutenção

### Exemplo 1: CartProvider Simples

```javascript
// src/context/CartContext.js
import { createContext, useState } from 'react';

// 1. Criar o Context
export const CartContext = createContext();

// 2. Criar o Custom Provider
export function CartProvider({ children }) {
  // Estado interno
  const [cart, setCart] = useState([]);

  // Funções para manipular o estado
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Calcular total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // Valor que será compartilhado
  const value = {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    total,
    itemCount: cart.length
  };

  // 3. Retornar o Provider com o value
  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
```

### Usando o CartProvider

```javascript
// src/App.js
import { CartProvider } from './context/CartContext';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  return (
    <CartProvider>
      <div className="app">
        <h1>Minha Loja</h1>
        <ProductList />
        <Cart />
      </div>
    </CartProvider>
  );
}
```

```javascript
// src/components/ProductList.js
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function ProductList() {
  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: 'Notebook', price: 3000 },
    { id: 2, name: 'Mouse', price: 50 },
    { id: 3, name: 'Teclado', price: 150 }
  ];

  return (
    <div>
      <h2>Produtos</h2>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>R$ {product.price}</p>
          <button onClick={() => addToCart(product)}>
            Adicionar ao Carrinho
          </button>
        </div>
      ))}
    </div>
  );
}
```

```javascript
// src/components/Cart.js
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Cart() {
  const { cart, removeFromCart, clearCart, total, itemCount } = 
    useContext(CartContext);

  return (
    <div>
      <h2>Carrinho ({itemCount} itens)</h2>
      
      {cart.length === 0 ? (
        <p>Carrinho vazio</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index}>
              <span>{item.name} - R$ {item.price}</span>
              <button onClick={() => removeFromCart(item.id)}>
                Remover
              </button>
            </div>
          ))}
          
          <h3>Total: R$ {total}</h3>
          <button onClick={clearCart}>Limpar Carrinho</button>
        </>
      )}
    </div>
  );
}
```

### Exemplo 2: ThemeProvider Completo

```javascript
// src/context/ThemeContext.js
import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Buscar tema do localStorage ou usar 'light' como padrão
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Salvar tema no localStorage quando mudar
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.className = theme; // Aplicar classe no body
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark'
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
```

### Exemplo 3: UserProvider com Autenticação

```javascript
// src/context/UserContext.js
import { createContext, useState } from 'react';

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      // Simular chamada à API
      const response = await fakeApiLogin(email, password);
      setUser(response.user);
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Erro no login:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  const updateProfile = (newData) => {
    setUser({ ...user, ...newData });
  };

  const value = {
    user,
    isLoggedIn,
    isLoading,
    login,
    logout,
    updateProfile
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

// Função auxiliar para simular API
function fakeApiLogin(email, password) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: {
          id: 1,
          name: 'Maria Silva',
          email: email,
          avatar: 'https://i.pravatar.cc/150?img=1'
        }
      });
    }, 1000);
  });
}
```

---

## Rendering Condicional

### Técnicas de Renderização Condicional

#### 1. If/Else Tradicional

```javascript
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h1>Bem-vindo de volta!</h1>;
  }
  return <h1>Por favor, faça login</h1>;
}
```

#### 2. Operador Ternário

```javascript
function Greeting({ isLoggedIn }) {
  return (
    <h1>
      {isLoggedIn ? 'Bem-vindo de volta!' : 'Por favor, faça login'}
    </h1>
  );
}
```

#### 3. Operador && (AND Lógico)

```javascript
function Notifications({ count }) {
  return (
    <div>
      <h2>Notificações</h2>
      {count > 0 && (
        <span className="badge">{count} novas mensagens</span>
      )}
    </div>
  );
}
```

#### 4. Operador || (OR Lógico)

```javascript
function UserName({ name }) {
  return <p>{name || 'Usuário Anônimo'}</p>;
}
```

#### 5. Switch com Objeto

```javascript
function StatusBadge({ status }) {
  const badges = {
    pending: <span className="yellow">Pendente</span>,
    approved: <span className="green">Aprovado</span>,
    rejected: <span className="red">Rejeitado</span>
  };

  return badges[status] || <span>Desconhecido</span>;
}
```

### Exemplo Completo: Loader Component

```javascript
// src/components/Loader.js
function Loader({ loading, children }) {
  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p>Carregando...</p>
      </div>
    );
  }

  return children;
}

// Uso:
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  return (
    <Loader loading={loading}>
      <h1>Conteúdo carregado!</h1>
    </Loader>
  );
}
```

### Renderização Condicional com Classes CSS

```javascript
function Button({ variant = 'primary', disabled = false }) {
  const className = `btn btn-${variant} ${disabled ? 'btn-disabled' : ''}`;
  
  return (
    <button className={className} disabled={disabled}>
      Clique aqui
    </button>
  );
}
```

### Renderização Condicional com Estilos Inline

```javascript
function Alert({ type, message }) {
  const styles = {
    padding: '10px',
    borderRadius: '4px',
    backgroundColor: type === 'error' ? '#fee' : '#efe',
    color: type === 'error' ? '#c00' : '#0a0'
  };

  return (
    <div style={styles}>
      {message}
    </div>
  );
}
```

---

## Otimização de Renderização

### React.memo

`React.memo` memoriza um componente e só re-renderiza quando as props mudam.

#### Quando usar React.memo?

✅ **Use quando:**
- Componente renderiza frequentemente com as mesmas props
- Componente é "pesado" (renderização custosa)
- Componente está em uma lista grande

❌ **Não use quando:**
- Props mudam frequentemente
- Componente é simples e rápido
- Não há problema de performance

#### Exemplo Básico

```javascript
import { memo } from 'react';

// Sem memo - re-renderiza sempre que o pai renderiza
function ProductCard({ name, price }) {
  console.log('Renderizando ProductCard');
  return (
    <div>
      <h3>{name}</h3>
      <p>R$ {price}</p>
    </div>
  );
}

// Com memo - só re-renderiza se name ou price mudarem
const ProductCardMemo = memo(function ProductCard({ name, price }) {
  console.log('Renderizando ProductCard');
  return (
    <div>
      <h3>{name}</h3>
      <p>R$ {price}</p>
    </div>
  );
});
```

#### React.memo com Comparação Customizada

```javascript
const UserCard = memo(
  function UserCard({ user }) {
    return (
      <div>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
      </div>
    );
  },
  (prevProps, nextProps) => {
    // Retornar true se as props forem iguais (não re-renderizar)
    return prevProps.user.id === nextProps.user.id;
  }
);
```

### useMemo

`useMemo` memoriza o **resultado** de um cálculo custoso.

```javascript
import { useMemo, useState } from 'react';

function ProductList({ products }) {
  const [filterTerm, setFilterTerm] = useState('');

  // Sem useMemo - recalcula a cada renderização
  const expensiveCalculation = () => {
    console.log('Calculando...');
    return products.filter(p => 
      p.name.toLowerCase().includes(filterTerm.toLowerCase())
    );
  };

  // Com useMemo - só recalcula quando products ou filterTerm mudam
  const filteredProducts = useMemo(() => {
    console.log('Calculando (memoizado)...');
    return products.filter(p => 
      p.name.toLowerCase().includes(filterTerm.toLowerCase())
    );
  }, [products, filterTerm]);

  return (
    <div>
      <input 
        value={filterTerm} 
        onChange={(e) => setFilterTerm(e.target.value)} 
      />
      {filteredProducts.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}
```

### useCallback

`useCallback` memoriza uma **função** para que ela não seja recriada a cada renderização.

```javascript
import { useCallback, useState } from 'react';

function ParentComponent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // Sem useCallback - nova função criada a cada renderização
  const handleClick = () => {
    console.log('Clicou!');
  };

  // Com useCallback - mesma referência de função
  const handleClickMemo = useCallback(() => {
    console.log('Clicou!');
  }, []); // Array vazio = função nunca muda

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <ChildComponent onClick={handleClickMemo} />
    </div>
  );
}

const ChildComponent = memo(({ onClick }) => {
  console.log('Child renderizou');
  return <button onClick={onClick}>Clique</button>;
});
```

### Comparação: useMemo vs useCallback

```javascript
// useMemo - memoriza VALOR/RESULTADO
const memoizedValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);

// useCallback - memoriza FUNÇÃO
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);

// Equivalente:
const memoizedCallback = useMemo(() => {
  return () => doSomething(a, b);
}, [a, b]);
```

### ⚠️ Custo do Memo

```javascript
// Memo adiciona overhead!
// ❌ Não vale a pena para componentes simples
const SimpleText = memo(({ text }) => <p>{text}</p>);

// ✅ Vale a pena para componentes complexos
const ComplexChart = memo(({ data }) => {
  // Renderização pesada com cálculos
  return <ExpensiveChart data={data} />;
});
```

---

## Exercícios Práticos

### Exercício 1: User Context Básico

**Objetivo:** Criar um context para dados do usuário e eliminar prop drilling.

```javascript
// src/context/UserContext.js
import { createContext } from 'react';

export const UserContext = createContext({
  user: null,
  isLoggedIn: false
});
```

```javascript
// src/App.js
import { UserContext } from './context/UserContext';
import Header from './components/Header';
import Profile from './components/Profile';

function App() {
  const userData = {
    user: {
      name: 'Ana Costa',
      email: 'ana@email.com',
      avatar: 'https://i.pravatar.cc/150?img=5'
    },
    isLoggedIn: true
  };

  return (
    <UserContext.Provider value={userData}>
      <div className="app">
        <Header />
        <Profile />
      </div>
    </UserContext.Provider>
  );
}

export default App;
```

```javascript
// src/components/Header.js
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

function Header() {
  const { user, isLoggedIn } = useContext(UserContext);

  return (
    <header>
      {isLoggedIn && <p>Olá, {user.name}!</p>}
    </header>
  );
}

export default Header;
```

```javascript
// src/components/Profile.js
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

function Profile() {
  const { user, isLoggedIn } = useContext(UserContext);

  if (!isLoggedIn) {
    return <p>Faça login para ver seu perfil</p>;
  }

  return (
    <div>
      <img src={user.avatar} alt={user.name} />
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}

export default Profile;
```

### Exercício 2: Cart Context com Custom Provider

**Objetivo:** Criar um carrinho de compras completo com Context dinâmico.

```javascript
// src/context/CartContext.js
import { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    // Verificar se produto já existe
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      // Incrementar quantidade
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // Adicionar novo produto
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const total = cart.reduce((sum, item) => 
    sum + (item.price * item.quantity), 0
  );

  const itemCount = cart.reduce((count, item) => 
    count + item.quantity, 0
  );

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    total,
    itemCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
```

```javascript
// src/App.js
import { CartProvider } from './context/CartContext';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './App.css';

function App() {
  return (
    <CartProvider>
      <div className="app">
        <h1>🛒 Minha Loja</h1>
        <div className="layout">
          <ProductList />
          <Cart />
        </div>
      </div>
    </CartProvider>
  );
}

export default App;
```

```javascript
// src/components/ProductList.js
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function ProductList() {
  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: 'Notebook Gamer', price: 4500, image: '💻' },
    { id: 2, name: 'Mouse RGB', price: 120, image: '🖱️' },
    { id: 3, name: 'Teclado Mecânico', price: 350, image: '⌨️' },
    { id: 4, name: 'Headset', price: 250, image: '🎧' },
    { id: 5, name: 'Webcam HD', price: 280, image: '📷' },
    { id: 6, name: 'Monitor 27"', price: 1200, image: '🖥️' }
  ];

  return (
    <div className="product-list">
      <h2>Produtos Disponíveis</h2>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <span className="product-image">{product.image}</span>
            <h3>{product.name}</h3>
            <p className="price">R$ {product.price.toFixed(2)}</p>
            <button 
              onClick={() => addToCart(product)}
              className="btn-add"
            >
              Adicionar ao Carrinho
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
```

```javascript
// src/components/Cart.js
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Cart() {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    total, 
    itemCount 
  } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="cart">
        <h2>🛒 Carrinho</h2>
        <p className="empty-cart">Seu carrinho está vazio</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>🛒 Carrinho ({itemCount} {itemCount === 1 ? 'item' : 'itens'})</h2>
      
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <span className="item-image">{item.image}</span>
            <div className="item-details">
              <h4>{item.name}</h4>
              <p>R$ {item.price.toFixed(2)}</p>
            </div>
            
            <div className="quantity-controls">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            
            <button 
              onClick={() => removeFromCart(item.id)}
              className="btn-remove"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div className="cart-footer">
        <h3>Total: R$ {total.toFixed(2)}</h3>
        <button onClick={clearCart} className="btn-clear">
          Limpar Carrinho
        </button>
        <button className="btn-checkout">
          Finalizar Compra
        </button>
      </div>
    </div>
  );
}

export default Cart;
```

### Exercício 3: Loader Component

**Objetivo:** Criar um componente de loading condicional reutilizável.

```javascript
// src/components/Loader.js
function Loader({ loading, children, message = 'Carregando...' }) {
  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p>{message}</p>
      </div>
    );
  }

  return children;
}

export default Loader;
```

```javascript
// src/components/LoaderWithSpinner.js
function LoaderWithSpinner({ loading, children, size = 'medium' }) {
  if (!loading) return children;

  const sizes = {
    small: '20px',
    medium: '40px',
    large: '60px'
  };

  const spinnerStyle = {
    width: sizes[size],
    height: sizes[size],
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #3498db',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <div style={spinnerStyle}></div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default LoaderWithSpinner;
```

```javascript
// src/App.js - Exemplo de uso
import { useState, useEffect } from 'react';
import Loader from './components/Loader';

function App() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      setData({ message: 'Dados carregados com sucesso!' });
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <div>
      <h1>Minha Aplicação</h1>
      
      <Loader loading={loading} message="Buscando dados...">
        <div>
          <h2>{data?.message}</h2>
          <p>Conteúdo carregado!</p>
        </div>
      </Loader>
    </div>
  );
}

export default App;
```

### Exercício 4: Theme Context Completo

**Objetivo:** Criar um sistema de temas com persistência no localStorage.

```javascript
// src/context/ThemeContext.js
import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // Buscar tema salvo ou usar 'light' como padrão
    const savedTheme = localStorage.getItem('app-theme');
    return savedTheme || 'light';
  });

  useEffect(() => {
    // Salvar tema no localStorage
    localStorage.setItem('app-theme', theme);
    
    // Aplicar classe no body
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const setLightTheme = () => setTheme('light');
  const setDarkTheme = () => setTheme('dark');

  const value = {
    theme,
    toggleTheme,
    setLightTheme,
    setDarkTheme,
    isDark: theme === 'dark',
    isLight: theme === 'light'
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
```

```javascript
// src/App.js
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import Content from './components/Content';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <header>
          <h1>Sistema de Temas</h1>
          <ThemeToggle />
        </header>
        <Content />
      </div>
    </ThemeProvider>
  );
}

export default App;
```

```javascript
// src/components/ThemeToggle.js
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

function ThemeToggle() {
  const { theme, toggleTheme, isDark } = useContext(ThemeContext);

  return (
    <div className="theme-toggle">
      <button onClick={toggleTheme} className="toggle-button">
        {isDark ? '☀️' : '🌙'}
        <span>{isDark ? 'Modo Claro' : 'Modo Escuro'}</span>
      </button>
      <p className="current-theme">Tema atual: {theme}</p>
    </div>
  );
}

export default ThemeToggle;
```

```javascript
// src/components/Content.js
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

function Content() {
  const { isDark } = useContext(ThemeContext);

  return (
    <main className="content">
      <h2>Bem-vindo!</h2>
      <p>
        Este é um exemplo de aplicação com suporte a temas.
        O tema atual é: <strong>{isDark ? 'Escuro' : 'Claro'}</strong>
      </p>
      
      <div className="card">
        <h3>Card de Exemplo</h3>
        <p>O tema é salvo no localStorage e persiste entre sessões!</p>
      </div>
    </main>
  );
}

export default Content;
```

```css
/* src/App.css */
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f5f5f5;
  --text-primary: #333333;
  --text-secondary: #666666;
  --border-color: #dddddd;
}

[data-theme='dark'] {
  --bg-primary: #1a1a1a;
  --bg-secondary: #2d2d2d;
  --text-primary: #ffffff;
  --text-secondary: #cccccc;
  --border-color: #444444;
}

body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color 0.3s, color 0.3s;
}

.app {
  min-height: 100vh;
  padding: 20px;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background-color: var(--bg-secondary);
  border-radius: 8px;
  margin-bottom: 20px;
}

.toggle-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  border: 2px solid var(--border-color);
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.toggle-button:hover {
  transform: scale(1.05);
}

.card {
  background-color: var(--bg-secondary);
  padding: 20px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  margin-top: 20px;
}
```

---

## 💡 Exercício Extra: Multi-Context App

**Objetivo:** Combinar múltiplos contexts em uma aplicação real.

```javascript
// src/context/index.js - Arquivo centralizador
import { ThemeProvider } from './ThemeContext';
import { UserProvider } from './UserContext';
import { CartProvider } from './CartContext';

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <UserProvider>
        <CartProvider>
          {children}
        </CartProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
```

```javascript
// src/App.js
import { AppProviders } from './context';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <AppProviders>
      <Dashboard />
    </AppProviders>
  );
}

export default App;
```

```javascript
// src/pages/Dashboard.js
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { UserContext } from '../context/UserContext';
import { CartContext } from '../context/CartContext';

function Dashboard() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user, isLoggedIn } = useContext(UserContext);
  const { itemCount, total } = useContext(CartContext);

  return (
    <div className="dashboard">
      <header>
        <h1>Dashboard</h1>
        <button onClick={toggleTheme}>
          Tema: {theme}
        </button>
      </header>

      {isLoggedIn ? (
        <div>
          <h2>Olá, {user.name}!</h2>
          <div className="stats">
            <div className="stat-card">
              <h3>Carrinho</h3>
              <p>{itemCount} itens</p>
              <p>Total: R$ {total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      ) : (
        <p>Faça login para ver suas informações</p>
      )}
    </div>
  );
}

export default Dashboard;
```

---

## 🎯 Exercício Desafio: Hook Customizado para Context

**Objetivo:** Criar um hook customizado para facilitar o uso do context.

```javascript
// src/context/CartContext.js
import { createContext, useState, useContext } from 'react';

const CartContext = createContext();

// Hook customizado
export function useCart() {
  const context = useContext(CartContext);
  
  if (!context) {
    throw new Error('useCart deve ser usado dentro de um CartProvider');
  }
  
  return context;
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => 
    sum + (item.price * item.quantity), 0
  );

  const itemCount = cart.reduce((count, item) => 
    count + item.quantity, 0
  );

  const value = {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    total,
    itemCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
```

```javascript
// src/components/ProductCard.js
// Agora é mais simples usar o context!
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  // Em vez de useContext(CartContext), usamos useCart()
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>R$ {product.price}</p>
      <button onClick={() => addToCart(product)}>
        Adicionar
      </button>
    </div>
  );
}

export default ProductCard;
```

---

## 📊 Exemplo Completo: App de E-commerce

Vamos criar uma aplicação completa integrando todos os conceitos:

```javascript
// src/context/AppContext.js
import { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser usado dentro de AppProvider');
  }
  return context;
}

export function AppProvider({ children }) {
  // Estado do usuário
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Estado do tema
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Estado do carrinho
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Estado de loading
  const [isLoading, setIsLoading] = useState(false);

  // Efeito para salvar tema
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // Efeito para salvar carrinho
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Funções de autenticação
  const login = async (email, password) => {
    setIsLoading(true);
    try {
      // Simular API
      await new Promise(resolve => setTimeout(resolve, 1000));
      const userData = {
        id: 1,
        name: 'João Silva',
        email: email
      };
      setUser(userData);
      setIsLoggedIn(true);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    clearCart();
  };

  // Funções do tema
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Funções do carrinho
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => 
    sum + (item.price * item.quantity), 0
  );

  const cartItemCount = cart.reduce((count, item) => 
    count + item.quantity, 0
  );

  const value = {
    // User
    user,
    isLoggedIn,
    login,
    logout,
    // Theme
    theme,
    toggleTheme,
    isDark: theme === 'dark',
    // Cart
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartItemCount,
    // Loading
    isLoading
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
```

```javascript
// src/App.js
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import LoginForm from './components/LoginForm';
import './App.css';

function App() {
  return (
    <AppProvider>
      <div className="app">
        <Header />
        <main>
          <LoginForm />
          <ProductList />
          <Cart />
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
```

```javascript
// src/components/Header.js
import { useApp } from '../context/AppContext';

function Header() {
  const { 
    user, 
    isLoggedIn, 
    logout, 
    theme, 
    toggleTheme, 
    cartItemCount 
  } = useApp();

  return (
    <header className="header">
      <div className="header-content">
        <h1>🛍️ E-Commerce</h1>
        
        <div className="header-actions">
          <button onClick={toggleTheme} className="btn-theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          
          <div className="cart-badge">
            🛒 <span className="badge">{cartItemCount}</span>
          </div>
          
          {isLoggedIn && (
            <div className="user-menu">
              <span>Olá, {user.name}</span>
              <button onClick={logout} className="btn-logout">
                Sair
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
```

```javascript
// src/components/LoginForm.js
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Loader from './Loader';

function LoginForm() {
  const { login, isLoggedIn, isLoading } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (isLoggedIn) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="login-form">
      <h2>Login</h2>
      <Loader loading={isLoading} message="Autenticando...">
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Entrar</button>
        </form>
      </Loader>
    </div>
  );
}

export default LoginForm;
```

```javascript
// src/components/ProductList.js
import { memo } from 'react';
import { useApp } from '../context/AppContext';

const ProductCard = memo(function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <span className="product-icon">{product.icon}</span>
      <h3>{product.name}</h3>
      <p className="product-price">R$ {product.price.toFixed(2)}</p>
      <button onClick={() => onAdd(product)} className="btn-add">
        Adicionar ao Carrinho
      </button>
    </div>
  );
});

function ProductList() {
  const { addToCart, isLoggedIn } = useApp();

  const products = [
    { id: 1, name: 'Notebook', price: 3500, icon: '💻' },
    { id: 2, name: 'Smartphone', price: 2000, icon: '📱' },
    { id: 3, name: 'Tablet', price: 1500, icon: '📲' },
    { id: 4, name: 'Smartwatch', price: 800, icon: '⌚' },
    { id: 5, name: 'Fone Bluetooth', price: 300, icon: '🎧' },
    { id: 6, name: 'Câmera', price: 2500, icon: '📷' }
  ];

  if (!isLoggedIn) {
    return (
      <div className="products-section">
        <h2>Produtos</h2>
        <p className="login-required">Faça login para ver os produtos</p>
      </div>
    );
  }

  return (
    <div className="products-section">
      <h2>Produtos Disponíveis</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAdd={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
```

```javascript
// src/components/Cart.js
import { useApp } from '../context/AppContext';

function Cart() {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    cartTotal, 
    cartItemCount,
    isLoggedIn 
  } = useApp();

  if (!isLoggedIn) return null;

  if (cart.length === 0) {
    return (
      <div className="cart-section">
        <h2>🛒 Carrinho</h2>
        <p className="empty-cart">Seu carrinho está vazio</p>
      </div>
    );
  }

  return (
    <div className="cart-section">
      <h2>🛒 Carrinho ({cartItemCount} {cartItemCount === 1 ? 'item' : 'itens'})</h2>
      
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <span className="item-icon">{item.icon}</span>
            <div className="item-info">
              <h4>{item.name}</h4>
              <p>R$ {item.price.toFixed(2)}</p>
            </div>
            
            <div className="quantity-controls">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="btn-qty"
              >
                -
              </button>
              <span className="quantity">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="btn-qty"
              >
                +
              </button>
            </div>
            
            <p className="item-subtotal">
              R$ {(item.price * item.quantity).toFixed(2)}
            </p>
            
            <button 
              onClick={() => removeFromCart(item.id)}
              className="btn-remove"
              title="Remover item"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div className="cart-footer">
        <h3>Total: R$ {cartTotal.toFixed(2)}</h3>
        <div className="cart-actions">
          <button onClick={clearCart} className="btn-clear">
            Limpar Carrinho
          </button>
          <button className="btn-checkout">
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
```

---

## 🎓 Resumo da Aula

### ✅ O que aprendemos:

1. **Context API Básico**
   - `createContext()` - criar contextos
   - `Context.Provider` - fornecer dados
   - `useContext()` - consumir dados

2. **Custom Providers**
   - Componentes que gerenciam estado
   - Lógica centralizada
   - Múltiplas funções e valores

3. **Rendering Condicional**
   - Operador ternário
   - Operador &&
   - If/else tradicional
   - Renderização de classes e estilos

4. **Otimização**
   - `React.memo` - memorizar componentes
   - `useMemo` - memorizar valores
   - `useCallback` - memorizar funções
   - Quando usar (e quando não usar!)

### 🎯 Boas Práticas

```javascript
// ✅ BOM
- Usar Context para dados globais (user, theme, cart)
- Criar hooks customizados (useCart, useAuth)
- Dividir contexts por responsabilidade
- Memo apenas quando necessário

// ❌ EVITAR
- Context para tudo (substitui props desnecessariamente)
- Um único context gigante
- Memo em todos os componentes
- Ignorar o custo de performance do memo
```

---

## 📚 Recursos Adicionais

### Documentação Oficial

- [React Context](https://react.dev/reference/react/createContext)
- [useContext Hook](https://react.dev/reference/react/useContext)
- [React.memo](https://react.dev/reference/react/memo)
- [useMemo](https://react.dev/reference/react/useMemo)
- [useCallback](https://react.dev/reference/react/useCallback)

### Próximos Passos
- Implementar o Cart Context no seu projeto final
- Adicionar tratamento de erros
- Implementar persistência com localStorage
- Explorar bibliotecas de estado (Redux, Zustand)

---

## 🚀 Atividade do Projeto Final

### Cart Context - Requisitos

1. Criar `src/context/CartContext.js`
2. Implementar `CartProvider` com:
   - Array de produtos no carrinho
   - Função `addToCart(product)`
   - Função `removeFromCart(productId)`
   - Função `updateQuantity(productId, quantity)`
   - Função `clearCart()`
   - Cálculo de `total` e `itemCount`

3. Integrar no `App.js`
4. Consumir em componentes necessários
5. Adicionar persistência com localStorage
