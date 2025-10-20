# Padrões no React: HOC e Render Props

## 📚 Índice

1. [Introdução](#introdução)
2. [HOC (Higher-Order Component)](#hoc-higher-order-component)
3. [Render Props](#render-props)
4. [Comparação entre os Padrões](#comparação-entre-os-padrões)
5. [Quando Usar Cada Padrão](#quando-usar-cada-padrão)
6. [Exemplos Práticos](#exemplos-práticos)

---

## Introdução

Tanto **HOC** quanto **Render Props** são padrões de design no React que permitem a reutilização de lógica entre componentes. Ambos resolvem problemas similares, mas com abordagens diferentes.

---

## HOC (Higher-Order Component)

### O que é?

Um **Higher-Order Component** é uma função que recebe um componente e retorna um novo componente com funcionalidades adicionais. É um padrão baseado na natureza composicional do React.

### Estrutura Básica

```javascript
function withLogging(WrappedComponent) {
  return function ComponentWithLogging(props) {
    // Lógica adicional aqui
    useEffect(() => {
      console.log(`Componente ${WrappedComponent.name} foi montado`);
      
      return () => {
        console.log(`Componente ${WrappedComponent.name} será desmontado`);
      };
    }, []);

    // Renderiza o componente original com todas as props
    return <WrappedComponent {...props} />;
  };
}
```

### Como Funciona?

1. **Recebe um componente** como parâmetro (`WrappedComponent`)
2. **Cria um novo componente** (`ComponentWithLogging`)
3. **Adiciona funcionalidades** (neste caso, logging)
4. **Renderiza o componente original** repassando todas as props
5. **Retorna** o novo componente aprimorado

### Exemplo de Uso

```javascript
// Componente simples
function UserProfile({ name, email }) {
  return (
    <div>
      <h3>Perfil do Usuário</h3>
      <p>Nome: {name}</p>
      <p>Email: {email}</p>
    </div>
  );
}

// Aplicando o HOC
const UserProfileWithLogging = withLogging(UserProfile);

// Usando o componente aprimorado
<UserProfileWithLogging name="João Silva" email="joao@exemplo.com" />
```

### Vantagens do HOC

- ✅ Reutilização de lógica em múltiplos componentes
- ✅ Separação de responsabilidades
- ✅ Composição de múltiplos HOCs
- ✅ Não altera o componente original

### Desvantagens do HOC

- ❌ Pode criar "wrapper hell" (muitos componentes aninhados)
- ❌ Props podem conflitar entre HOCs
- ❌ Dificulta o debugging (muitos componentes intermediários)

### Casos de Uso Comuns

- **withAuth**: Adiciona verificação de autenticação
- **withLoading**: Adiciona estado de carregamento
- **withErrorBoundary**: Adiciona tratamento de erros
- **withTheme**: Injeta tema/estilo global
- **withAnalytics**: Adiciona rastreamento de eventos

---

## Render Props

### O que é?

**Render Props** é uma técnica onde um componente recebe uma função como prop, e essa função retorna elementos React. O componente chama essa função passando dados, permitindo que o código externo decida o que renderizar.

### Estrutura Básica

```javascript
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Chama a função render passando os dados
  return render(position);
}
```

### Como Funciona?

1. **Componente gerencia a lógica** (estado, efeitos, eventos)
2. **Recebe uma função via prop** (geralmente chamada `render` ou `children`)
3. **Executa a função passando dados** como argumentos
4. **Renderiza o resultado** retornado pela função

### Exemplo de Uso

```javascript
// Usando o componente com Render Props
<MouseTracker
  render={(position) => (
    <div>
      <p>Posição do Mouse:</p>
      <p>X: {position.x}</p>
      <p>Y: {position.y}</p>
    </div>
  )}
/>
```

### Variação com Children

Uma variação comum é usar `children` como função:

```javascript
function Counter({ children }) {
  const [count, setCount] = useState(0);

  return children({
    count,
    increment: () => setCount(count + 1),
    decrement: () => setCount(count - 1)
  });
}

// Uso
<Counter>
  {({ count, increment, decrement }) => (
    <div>
      <p>Contagem: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  )}
</Counter>
```

### Vantagens do Render Props

- ✅ Máxima flexibilidade no que renderizar
- ✅ Compartilhamento explícito de dados
- ✅ Fácil de entender o fluxo de dados
- ✅ Sem problemas de conflito de props

### Desvantagens do Render Props

- ❌ Pode criar "callback hell" quando aninhados
- ❌ Sintaxe mais verbosa
- ❌ Pode causar re-renderizações desnecessárias

### Casos de Uso Comuns

- **DataProvider**: Compartilha dados de API
- **MouseTracker**: Rastreia posição do mouse
- **WindowSize**: Detecta tamanho da janela
- **FormManager**: Gerencia estado de formulários
- **Toggle**: Gerencia estado aberto/fechado

---

## Comparação entre os Padrões

| Aspecto | HOC | Render Props |
|---------|-----|--------------|
| **Sintaxe** | Composição via função | Função como prop |
| **Flexibilidade** | Menos flexível | Mais flexível |
| **Legibilidade** | Pode ficar confuso | Mais explícito |
| **Performance** | Melhor (menos re-renders) | Requer atenção |
| **Composição** | Fácil de compor múltiplos | Pode ficar verboso |
| **TypeScript** | Mais complexo | Mais simples |

---

## Quando Usar Cada Padrão

### Use HOC quando:

- Você quer adicionar a **mesma funcionalidade** a vários componentes
- A lógica é **independente da renderização**
- Você precisa de **composição simples** (múltiplos HOCs)
- Exemplos: autenticação, logging, analytics

### Use Render Props quando:

- Você precisa de **flexibilidade total** na renderização
- A lógica está **intimamente ligada** ao que será renderizado
- Você quer **controle explícito** sobre os dados compartilhados
- Exemplos: componentes de UI complexos, gerenciadores de estado

### Alternativa Moderna: Custom Hooks

Com React Hooks, muitos casos de uso de HOC e Render Props podem ser simplificados:

```javascript
// Hook customizado (alternativa moderna)
function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return position;
}

// Uso (muito mais simples!)
function MyComponent() {
  const position = useMousePosition();
  return <div>X: {position.x}, Y: {position.y}</div>;
}
```

---

## Exemplos Práticos

### Exemplo 1: HOC com Autenticação

```javascript
function withAuth(WrappedComponent) {
  return function AuthenticatedComponent(props) {
    const { user, loading } = useAuth(); // Hook customizado

    if (loading) {
      return <div>Carregando...</div>;
    }

    if (!user) {
      return <Navigate to="/login" />;
    }

    return <WrappedComponent {...props} user={user} />;
  };
}

// Uso
const ProtectedDashboard = withAuth(Dashboard);
```

### Exemplo 2: Render Props com Formulário

```javascript
function Form({ children }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setValues({ ...values, [name]: value });
  };

  const handleSubmit = (callback) => (e) => {
    e.preventDefault();
    callback(values);
  };

  return children({
    values,
    errors,
    handleChange,
    handleSubmit
  });
}

// Uso
<Form>
  {({ values, handleChange, handleSubmit }) => (
    <form onSubmit={handleSubmit((data) => console.log(data))}>
      <input
        value={values.name || ''}
        onChange={(e) => handleChange('name', e.target.value)}
      />
      <button type="submit">Enviar</button>
    </form>
  )}
</Form>
```

### Exemplo 3: Combinando Padrões

```javascript
// HOC para adicionar logging
const withLogging = (Component) => {
  return (props) => {
    useEffect(() => {
      console.log('Componente montado:', Component.name);
    }, []);
    return <Component {...props} />;
  };
};

// Render Props para gerenciar dados
function DataProvider({ url, children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [url]);

  return children({ data, loading });
}

// Combinando ambos
const DataProviderWithLogging = withLogging(DataProvider);

// Uso
<DataProviderWithLogging url="/api/users">
  {({ data, loading }) => (
    loading ? <div>Carregando...</div> : <UserList users={data} />
  )}
</DataProviderWithLogging>
```

---

## Conclusão

Tanto **HOC** quanto **Render Props** são padrões poderosos para reutilização de lógica no React. Embora os **Custom Hooks** tenham se tornado a abordagem preferida para muitos casos de uso, entender esses padrões é fundamental para:

- Trabalhar com código legado
- Entender bibliotecas populares
- Escolher a melhor abordagem para cada situação
- Ser um desenvolvedor React mais completo

**Dica Final**: Sempre priorize a simplicidade e legibilidade do código. Use Custom Hooks quando possível, e recorra a HOC ou Render Props apenas quando fizer sentido para o seu caso específico.

---

## Recursos Adicionais

- [Documentação Oficial React - HOC](https://react.dev/reference/react/Component#alternatives)
- [Documentação Oficial React - Render Props](https://react.dev/learn/passing-props-to-a-component)
- [React Patterns](https://reactpatterns.com/)
- [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)