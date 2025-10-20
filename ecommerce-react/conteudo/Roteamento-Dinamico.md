# Roteiro de Aula: Navegação e Roteamento em React

## 📋 Objetivos da Aula

- Organizar a aplicação React com navegabilidade
- Configurar rotas e navegação entre componentes
- Entender o sistema de eventos do React
- Projetar componentes orientados a eventos

---

## 🗂️ Parte 1: Organizando a Aplicação e React Router

### 1.1 Introdução ao React Router

**Conceitos-chave:**

- SPA (Single Page Application) e navegação sem reload
- Rotas dinâmicas vs estáticas
- Componentes principais: `BrowserRouter`, `Routes`, `Route`, `Link`

**Instalação:**

```bash
npm install react-router-dom
```

### 1.2 Configuração Básica

### Exemplo 1: Estrutura básica de rotas

```jsx
// App.jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import TodoList from './components/TodoList';
import NotFound from './components/NotFound';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/todos">Lista de Tarefas</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todos" element={<TodoList />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

### Exemplo 2: Componentes básicos

```jsx
// Home.jsx
function Home() {
  return (
    <div>
      <h1>Bem-vindo à sua aplicação!</h1>
      <p>Navegue para ver suas tarefas</p>
    </div>
  );
}

export default Home;
```

```jsx
// TodoList.jsx
function TodoList() {
  const todos = [
    { id: 1, title: 'Aprender React Router' },
    { id: 2, title: 'Criar rotas dinâmicas' },
    { id: 3, title: 'Dominar eventos sintéticos' }
  ];

  return (
    <div>
      <h2>Minhas Tarefas</h2>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
```

### 1.3 Microdesafio: Criando Rotas Básicas

**Objetivo:** Adicionar rotas para Home e TodoList com navegação

**Passos:**

1. Instalar react-router-dom
2. Criar componente Home
3. Configurar Routes e Route
4. Adicionar BrowserRouter como wrapper
5. Criar menu de navegação com Link

---

## 🔗 Parte 2: Navegação com Parâmetros

### 2.1 Rotas Dinâmicas e useParams

**Conceitos:**

- Parâmetros de URL (`:id`, `:category`)
- Hook `useParams()` para capturar parâmetros
- Navegação programática

#### Exemplo 3: Rotas dinâmicas para produtos

```jsx
// App.jsx
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import CategoryContainer from './components/CategoryContainer';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Todos os Produtos</Link>
        <Link to="/category/electronics">Eletrônicos</Link>
        <Link to="/category/clothing">Roupas</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/item/:id" element={<ItemDetailContainer />} />
        <Route path="/category/:categoryId" element={<CategoryContainer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Exemplo 4: Usando useParams

```jsx
// ItemDetailContainer.jsx
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

function ItemDetailContainer() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula busca de dados
    setLoading(true);
    setTimeout(() => {
      const mockProduct = {
        id: id,
        name: `Produto ${id}`,
        description: 'Descrição detalhada do produto',
        price: 99.90,
        image: `https://via.placeholder.com/300?text=Produto+${id}`
      };
      setProduct(mockProduct);
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} />
      <p>{product.description}</p>
      <p>R$ {product.price}</p>
    </div>
  );
}

export default ItemDetailContainer;
```

### Exemplo 5: Lista com links dinâmicos

```jsx
// ItemListContainer.jsx
import { Link } from 'react-router-dom';

function ItemListContainer() {
  const products = [
    { id: 1, name: 'Notebook', category: 'electronics' },
    { id: 2, name: 'Mouse', category: 'electronics' },
    { id: 3, name: 'Camiseta', category: 'clothing' }
  ];

  return (
    <div>
      <h2>Catálogo de Produtos</h2>
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <Link to={`/item/${product.id}`}>Ver detalhes</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ItemListContainer;
```

### 2.2 Atividade Prática: Rotas Dinâmicas

**Objetivo:** Implementar rotas para produtos e categorias

**Passos:**

1. Criar rota `/item/:id` para detalhes
2. Criar rota `/category/:categoryId` para filtrar por categoria
3. Usar useParams para capturar parâmetros
4. Criar Links dinâmicos nos produtos

### 2.3 Navegação Avançada

### Exemplo 6: NavLink para estilos ativos

```jsx
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? 'active' : ''}
      >
        Home
      </NavLink>
      <NavLink 
        to="/category/electronics"
        className={({ isActive }) => isActive ? 'active' : ''}
      >
        Eletrônicos
      </NavLink>
    </nav>
  );
}
```

### Exemplo 7: Navegação programática com useNavigate

```jsx
import { useNavigate } from 'react-router-dom';

function ProductForm() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Processa o formulário
    // Redireciona após salvar
    navigate('/products');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Nome do produto" />
      <button type="submit">Salvar</button>
    </form>
  );
}
```

---

## ⚡ Parte 3: Eventos Sintéticos no React

### 3.1 Eventos em React

**Conceitos:**

- Eventos sintéticos vs eventos nativos do DOM
- Vantagens: compatibilidade cross-browser e performance
- Eventos inline no JSX
- Naming convention: `onEventName`

### Exemplo 8: Eventos básicos

```jsx
import { useState } from 'react';

function EventExamples() {
  const [clickCount, setClickCount] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleClick = () => {
    setClickCount(clickCount + 1);
  };

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div>
      <button onClick={handleClick}>
        Clicado {clickCount} vezes
      </button>

      <input 
        type="text" 
        value={inputValue}
        onChange={handleChange}
        placeholder="Digite algo"
      />
      <p>Você digitou: {inputValue}</p>

      <div 
        onMouseMove={handleMouseMove}
        style={{ height: '200px', border: '1px solid black' }}
      >
        Mouse: X={mousePos.x}, Y={mousePos.y}
      </div>
    </div>
  );
}
```

### 3.2 Manipulação Avançada de Eventos

### Exemplo 9: Input com onChange

```jsx
import { useState } from 'react';

function FormWithValidation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Validação em tempo real
    if (name === 'email' && !value.includes('@')) {
      setErrors(prev => ({
        ...prev,
        email: 'Email inválido'
      }));
    } else {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dados enviados:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Nome"
        />
      </div>
      
      <div>
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
        />
        {errors.email && <span style={{color: 'red'}}>{errors.email}</span>}
      </div>

      <div>
        <input
          name="age"
          type="number"
          value={formData.age}
          onChange={handleChange}
          placeholder="Idade"
        />
      </div>

      <button type="submit">Enviar</button>
    </form>
  );
}
```

### 3.3 Atividade: Máscara de Input

**Objetivo:** Criar input que não permite vogais

### Exemplo 10: Máscara de input

```jsx
import { useState } from 'react';

function InputMask() {
  const [value, setValue] = useState('');
  const [message, setMessage] = useState('');

  const handleKeyDown = (e) => {
    const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    
    if (vowels.includes(e.key)) {
      e.preventDefault();
      setMessage('Vogais não são permitidas!');
      setTimeout(() => setMessage(''), 2000);
    }
  };

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Digite sem vogais"
      />
      {message && <p style={{color: 'red'}}>{message}</p>}
      <p>Valor atual: {value}</p>
    </div>
  );
}
```

### 3.4 Outras Máscaras Úteis

#### Exemplo 11: Máscara de telefone

```jsx
function PhoneMask() {
  const [phone, setPhone] = useState('');

  const handleChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length <= 11) {
      value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
      value = value.replace(/(\d)(\d{4})$/, '$1-$2');
    }
    
    setPhone(value);
  };

  return (
    <input
      type="text"
      value={phone}
      onChange={handleChange}
      placeholder="(11) 99999-9999"
      maxLength={15}
    />
  );
}
```

---

## 🎯 Parte 4: Componentes Orientados a Eventos (30 min)

### 4.1 Padrão de Callback Props (10 min)

**Conceitos:**

- Comunicação filho → pai
- Funções como props
- Event handlers customizados

### Exemplo 12: Componente com callback

```jsx
// Componente Filho
function Counter({ onCountChange }) {
  const [count, setCount] = useState(0);

  const increment = () => {
    const newCount = count + 1;
    setCount(newCount);
    onCountChange(newCount); // Envia dados para o pai
  };

  const decrement = () => {
    const newCount = count - 1;
    setCount(newCount);
    onCountChange(newCount);
  };

  return (
    <div>
      <button onClick={decrement}>-</button>
      <span>{count}</span>
      <button onClick={increment}>+</button>
    </div>
  );
}

// Componente Pai
function ParentComponent() {
  const [totalCount, setTotalCount] = useState(0);

  const handleCountChange = (newCount) => {
    setTotalCount(newCount);
    console.log('Novo valor:', newCount);
  };

  return (
    <div>
      <h2>Total: {totalCount}</h2>
      <Counter onCountChange={handleCountChange} />
    </div>
  );
}
```

### 4.2 Exemplo Prático: Carrinho de Compras (20 min)

### Exemplo 13: Sistema de carrinho

```jsx
// ProductCard.jsx
function ProductCard({ product, onAddToCart }) {
  const handleClick = () => {
    onAddToCart(product);
  };

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>R$ {product.price}</p>
      <button onClick={handleClick}>Adicionar ao Carrinho</button>
    </div>
  );
}

// ShoppingCart.jsx
function ShoppingCart({ items, onRemoveItem }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h2>Carrinho ({items.length} itens)</h2>
      {items.map((item, index) => (
        <div key={index}>
          <span>{item.name}</span>
          <span>R$ {item.price}</span>
          <button onClick={() => onRemoveItem(index)}>Remover</button>
        </div>
      ))}
      <h3>Total: R$ {total.toFixed(2)}</h3>
    </div>
  );
}

// App.jsx
function App() {
  const [cartItems, setCartItems] = useState([]);

  const products = [
    { id: 1, name: 'Notebook', price: 2500 },
    { id: 2, name: 'Mouse', price: 50 },
    { id: 3, name: 'Teclado', price: 150 }
  ];

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const handleRemoveItem = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Loja Online</h1>
      <div className="products">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
      <ShoppingCart
        items={cartItems}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}
```

---

## 📦 Segunda Entrega: Navegue pelas Rotas

### Objetivos:

- ✅ Implementar navegação entre visualizações
- ✅ Desenvolver navegabilidade básica (catálogo → detalhe)
- ✅ Filtrar produtos por categoria

### Formato de Entrega:

- Link do último commit: `NaveguePelasRotas+SeuSobrenome`
- Opcional: GIF mostrando a navegação

### Exemplo 14: Estrutura completa para entrega

```jsx
// App.jsx - Estrutura completa
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import CategoryContainer from './components/CategoryContainer';
import NotFound from './components/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/category/:categoryId" element={<CategoryContainer />} />
        <Route path="/item/:id" element={<ItemDetailContainer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

---

## 💡 CoderTips: Dicas Para Ir Além

### 1. **Rotas Protegidas (Protected Routes)**

```jsx
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, isAuthenticated }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Uso:
<Route 
  path="/admin" 
  element={
    <ProtectedRoute isAuthenticated={user !== null}>
      <AdminPanel />
    </ProtectedRoute>
  } 
/>
```

### 2. **Layouts Compartilhados**

```jsx
import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet /> {/* Renderiza as rotas filhas */}
      </main>
      <Footer />
    </div>
  );
}

// Uso:
<Route path="/" element={<Layout />}>
  <Route index element={<Home />} />
  <Route path="products" element={<Products />} />
  <Route path="about" element={<About />} />
</Route>
```

### 3. **Breadcrumbs Dinâmicos**

```jsx
import { useLocation, Link } from 'react-router-dom';

function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  return (
    <nav>
      <Link to="/">Home</Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        return (
          <span key={name}>
            {' / '}
            {isLast ? (
              <span>{name}</span>
            ) : (
              <Link to={routeTo}>{name}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
```

### 4. **Query Parameters**

```jsx
import { useSearchParams } from 'react-router-dom';

function ProductSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const sort = searchParams.get('sort') || 'name';

  const handleSearch = (e) => {
    setSearchParams({ q: e.target.value, sort });
  };

  return (
    <div>
      <input 
        value={query} 
        onChange={handleSearch}
        placeholder="Buscar produtos..."
      />
      <p>Buscando por: {query}, ordenado por: {sort}</p>
    </div>
  );
}
```

### 5. **Debounce em Eventos**

```jsx
import { useState, useEffect } from 'react';

function SearchWithDebounce() {
  const [inputValue, setInputValue] = useState('');
  const [debouncedValue, setDebouncedValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 500); // 500ms de delay

    return () => clearTimeout(timer);
  }, [inputValue]);

  useEffect(() => {
    if (debouncedValue) {
      // Faz a busca apenas quando o usuário parar de digitar
      console.log('Buscando:', debouncedValue);
    }
  }, [debouncedValue]);

  return (
    <input
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      placeholder="Digite para buscar..."
    />
  );
}
```

### 6. **Scroll to Top ao Mudar de Rota**

```jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// No App.jsx:
<BrowserRouter>
  <ScrollToTop />
  <Routes>...</Routes>
</BrowserRouter>
```

### 7. **Lazy Loading de Rotas**

```jsx
import { lazy, Suspense } from 'react';

const Products = lazy(() => import('./components/Products'));
const About = lazy(() => import('./components/About'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Carregando...</div>}>
        <Routes>
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

### 8. **Validação de Formulário Completa**

```jsx
function AdvancedForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (name, value) => {
    switch (name) {
      case 'username':
        return value.length < 3 ? 'Mínimo 3 caracteres' : '';
      case 'email':
        return !/\S+@\S+\.\S+/.test(value) ? 'Email inválido' : '';
      case 'password':
        return value.length < 6 ? 'Mínimo 6 caracteres' : '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validate(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validate(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validate(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length === 0) {
      console.log('Formulário válido!', formData);
    } else {
      setErrors(newErrors);
      setTouched({ username: true, email: true, password: true });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {Object.keys(formData).map(field => (
        <div key={field}>
          <input
            name={field}
            type={field === 'password' ? 'password' : 'text'}
            value={formData[field]}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={field}
          />
          {touched[field] && errors[field] && (
            <span style={{color: 'red'}}>{errors[field]}</span>
          )}
        </div>
      ))}
      <button type="submit">Enviar</button>
    </form>
  );
}
```

### 9. **Custom Hook para localStorage**

```jsx
import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  }, [key, value]);

  return [value, setValue];
}

// Uso:
function CartWithPersistence() {
  const [cart, setCart] = useLocalStorage('cart', []);

  return (
    <div>
      <p>Itens no carrinho: {cart.length}</p>
      <button onClick={() => setCart([...cart, { id: Date.now() }])}>
        Adicionar item
      </button>
    </div>
  );
}
```

### 10. **Modal com Portal**

```jsx
import { createPortal } from 'react-dom';
import { useState } from 'react';

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '8px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <button onClick={onClose}>Fechar</button>
      </div>
    </div>,
    document.body
  );
}

// Uso:
function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsModalOpen(true)}>Abrir Modal</button>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Conteúdo do Modal</h2>
        <p>Este modal é renderizado fora da hierarquia do componente!</p>
      </Modal>
    </div>
  );
}
```

---

## 📚 Recomendações Finais

### ⚠️ Pontos de Atenção:

- **addEventListener** pode ser mais complexo - prefira eventos inline
- Não se preocupe em armazenar estado do carrinho ainda - veremos Context API na próxima semana
- Pesquise na documentação oficial: há várias formas de criar routers
- Crie uma rota com path `"*"` para página 404 - ajuda a diferenciar erros de navegação vs componentes

### 🎯 Para Praticar:

1. Crie uma aplicação de e-commerce completa com categorias e filtros
2. Adicione breadcrumbs e histórico de navegação
3. Implemente busca com query parameters
4. Crie formulários complexos com validação em tempo real
5. Adicione animações nas transições de rota

### 📖 Recursos:

- [React Router Docs](https://reactrouter.com/)
- [React Events](https://react.dev/learn/responding-to-events)
- [Synthetic Events](https://legacy.reactjs.org/docs/events.html)

---

## ✅ Resumo da Aula

✓ Organização da navegabilidade com React Router  
✓ Routing estático e dinâmico  
✓ react-router-dom: BrowserRouter, Routes, Route, Link  
✓ useParams para capturar parâmetros de URL  
✓ DOM e Synthetic events  
✓ Eventos em componentes e padrão de callbacks  
✓ Componentes orientados a eventos (pai ↔ filho)

---
