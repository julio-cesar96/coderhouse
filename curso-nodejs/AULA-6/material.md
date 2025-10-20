# Arquitetura em Camadas e Padrões de Design no Backend

## 🎯 Objetivos da Aula
- Entender o conceito de **arquitetura em camadas**  
- Aprender a dividir responsabilidades no backend  
- Aplicar padrões de design no **Express.js**  
- Criar um **servidor modularizado** e escalável  
- Integrar com **MongoDB** para persistência real  

---

## 📌 O que é Arquitetura em Camadas?
A **arquitetura em camadas** é um padrão de design onde a aplicação é dividida em partes independentes (camadas), cada uma com sua **responsabilidade clara**.

👉 Benefícios:
- Organização do código  
- Clareza na manutenção  
- Reuso de componentes  
- Escalabilidade  

---

## 🧱 Camadas Base

1. **Persistência (Model/DAO)**  
   - Conecta-se ao banco de dados, arquivos ou memória  
   - Deve realizar apenas **operações CRUD**  
   - Exemplo: buscar, salvar, atualizar, remover dados  

2. **Negócio (Controller/Service)**  
   - Contém as **regras de negócio** da aplicação  
   - Pode chamar a camada de persistência  
   - Não acessa dados diretamente  

3. **Renderização (View)**  
   - Responsável apenas por **exibir dados**  
   - Pode ser feita com **template engines**, **React**, ou **APIs JSON**  

---

## 🔧 Camadas Adicionais para Node.js

- **Routing**  
  Contém os arquivos de rotas (`express.Router`), organiza os endpoints.  

- **Service**  
  Camada intermediária entre controller e persistência, para desacoplamento.  

---

## 📂 Estrutura de Pastas Exemplo

```
project/
├── src/
│   ├── routes/
│   │   └── toy.routes.js
│   ├── controllers/
│   │   └── toy.controller.js
│   ├── services/
│   │   └── toy.service.js
│   ├── dao/
│   │   └── toy.dao.js
│   ├── models/
│   │   └── toy.model.js
│   ├── config/
│   │   └── db.js
│   └── app.js
└── package.json
```

---

## 🚀 Exemplo Prático: Loja de Brinquedos

### 1. Servidor Express

```js
// src/app.js
import express from "express";
import toyRouter from "./routes/toy.routes.js";
import connectDB from "./config/db.js";

const app = express();
app.use(express.json());

// Conectar ao MongoDB
connectDB();

// Rotas
app.use("/toys", toyRouter);

// Servidor
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000 🚀");
});
```

---

### 2. Conexão MongoDB (Singleton)

```js
// src/config/db.js
import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    console.log("Já conectado ao MongoDB");
    return;
  }
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = true;
    console.log("MongoDB conectado:", conn.connection.host);
  } catch (error) {
    console.error("Erro de conexão MongoDB:", error.message);
    process.exit(1);
  }
};

export default connectDB;
```

---

### 3. Model (Schema do Mongoose)

```js
// src/models/toy.model.js
import mongoose from "mongoose";

const toySchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
});

export default mongoose.model("Toy", toySchema);
```

---

### 4. DAO (Acesso a Dados)

```js
// src/dao/toy.dao.js
import Toy from "../models/toy.model.js";

export const findAll = async () => {
  return await Toy.find();
};

export const save = async (toy) => {
  const newToy = new Toy(toy);
  return await newToy.save();
};
```

---

### 5. Service

```js
// src/services/toy.service.js
import * as toyDAO from "../dao/toy.dao.js";

export const getAllToys = () => {
  return toyDAO.findAll();
};

export const createToy = (toy) => {
  return toyDAO.save(toy);
};
```

---

### 6. Controller

```js
// src/controllers/toy.controller.js
import * as toyService from "../services/toy.service.js";

export const getAllToys = async (req, res) => {
  const toys = await toyService.getAllToys();
  res.json(toys);
};

export const createToy = async (req, res) => {
  const { name, price } = req.body;
  const newToy = await toyService.createToy({ name, price });
  res.status(201).json(newToy);
};
```

---

### 7. Router

```js
// src/routes/toy.routes.js
import { Router } from "express";
import * as toyController from "../controllers/toy.controller.js";

const router = Router();

router.get("/", toyController.getAllToys);
router.post("/", toyController.createToy);

export default router;
```

---

## 🧩 Padrões de Design no Backend

### 1. **Chain of Responsibility** → Middlewares
```js
app.use((req, res, next) => {
  console.log(`[LOG] ${req.method} - ${req.url}`);
  next();
});
```

### 2. **Decorator** → Extensão de `req` e `res`
```js
app.use((req, res, next) => {
  req.requestTime = Date.now();
  next();
});
```

### 3. **Proxy (Routing Pattern)** → Routers do Express
```js
app.use("/users", userRouter);
app.use("/toys", toyRouter);
```

### 4. **Singleton** → Conexão com banco de dados
```js
class Database {
  constructor() {
    if (!Database.instance) {
      Database.instance = this;
      this.connection = "Fake DB connection";
    }
    return Database.instance;
  }
}

const db1 = new Database();
const db2 = new Database();
console.log(db1 === db2); // true
```

---

## ⚡ Exercício Prático (Hands-on)

1. Crie um CRUD completo para **usuários**:  
   - `GET /users` → lista usuários  
   - `POST /users` → cria usuário  
   - `PUT /users/:id` → atualiza usuário  
   - `DELETE /users/:id` → remove usuário  

2. Separe em camadas:  
   - Router  
   - Controller  
   - Service  
   - DAO (com MongoDB)  

---

## 📖 Links Úteis
- [Refactoring Guru – Design Patterns](https://refactoring.guru/design-patterns)  
- [Arquitetura MVC - EngSoft Moderna](https://engsoftmoderna.info/cap7.html)  
- [Documentação Express](https://expressjs.com/pt-br/)  
- [Mongoose](https://mongoosejs.com/)  

---

👉 **Resumo Final:**  
Arquitetura em camadas organiza seu backend em **responsabilidades claras**, e os **padrões de design** permitem reaproveitar soluções já testadas. Isso deixa o código **limpo, escalável e fácil de manter**.


---

## 👨‍💻 Exemplo Completo: CRUD de Usuários com MongoDB

Aqui está um exemplo completo com todas as operações CRUD para a entidade **User**.

### 1. Model (Schema do Usuário)

```js
// src/models/user.model.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
});

export default mongoose.model("User", userSchema);
```

---

### 2. DAO

```js
// src/dao/user.dao.js
import User from "../models/user.model.js";

export const findAll = async () => {
  return await User.find();
};

export const findById = async (id) => {
  return await User.findById(id);
};

export const save = async (user) => {
  const newUser = new User(user);
  return await newUser.save();
};

export const update = async (id, userData) => {
  return await User.findByIdAndUpdate(id, userData, { new: true });
};

export const remove = async (id) => {
  return await User.findByIdAndDelete(id);
};
```

---

### 3. Service

```js
// src/services/user.service.js
import * as userDAO from "../dao/user.dao.js";

export const getAllUsers = () => {
  return userDAO.findAll();
};

export const getUserById = (id) => {
  return userDAO.findById(id);
};

export const createUser = (user) => {
  return userDAO.save(user);
};

export const updateUser = (id, userData) => {
  return userDAO.update(id, userData);
};

export const deleteUser = (id) => {
  return userDAO.remove(id);
};
```

---

### 4. Controller

```js
// src/controllers/user.controller.js
import * as userService from "../services/user.service.js";

export const getAllUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
};

export const getUserById = async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  if (!user) return res.status(404).json({ message: "Usuário não encontrado" });
  res.json(user);
};

export const createUser = async (req, res) => {
  const { name, email, age } = req.body;
  const newUser = await userService.createUser({ name, email, age });
  res.status(201).json(newUser);
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const updatedUser = await userService.updateUser(id, req.body);
  if (!updatedUser) return res.status(404).json({ message: "Usuário não encontrado" });
  res.json(updatedUser);
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const deletedUser = await userService.deleteUser(id);
  if (!deletedUser) return res.status(404).json({ message: "Usuário não encontrado" });
  res.json({ message: "Usuário removido com sucesso" });
};
```

---

### 5. Router

```js
// src/routes/user.routes.js
import { Router } from "express";
import * as userController from "../controllers/user.controller.js";

const router = Router();

router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);
router.post("/", userController.createUser);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

export default router;
```

---

### 6. Registro no Servidor

```js
// src/app.js
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import toyRouter from "./routes/toy.routes.js";
import userRouter from "./routes/user.routes.js";

dotenv.config();
const app = express();
app.use(express.json());

// Conexão com MongoDB
connectDB();

// Rotas
app.use("/toys", toyRouter);
app.use("/users", userRouter);

// Servidor
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000 🚀");
});
```

---

✅ Agora temos um CRUD completo de usuários com integração ao **MongoDB**, seguindo a arquitetura em camadas.


---

## 📝 Exercícios Guiados – CRUD com Arquitetura em Camadas

### 🚀 Objetivo
Fixar os conceitos de **arquitetura em camadas** e **padrões de design** criando novas funcionalidades em cima do projeto já desenvolvido.

---

### 🔹 Exercício 1 – Listar usuários por idade mínima
- **Descrição:** Crie um endpoint `GET /users/min-age/:age` que retorne todos os usuários com idade maior ou igual ao valor informado.
- **Dicas:**
  - Adicione uma nova função no `user.dao.js` para filtrar usuários pelo campo `age` usando o **Mongoose**.
  - Exemplo de query:  
    ```js
    User.find({ age: { $gte: idadeMinima } })
    ```
  - Propague essa função pelo `service` e `controller`.

---

### 🔹 Exercício 2 – Evitar e-mails duplicados
- **Descrição:** Modifique o cadastro de usuário (`POST /users`) para impedir que dois usuários tenham o mesmo e-mail.
- **Dicas:**
  - Antes de salvar um novo usuário, verifique se o e-mail já existe (`User.findOne({ email })`).
  - Se existir, retorne `400 - Bad Request` com uma mensagem clara.
  - Caso contrário, permita o cadastro.

---

### 🔹 Exercício 3 – Paginação de usuários
- **Descrição:** Crie um endpoint `GET /users/page/:page` que traga resultados paginados (ex.: 5 usuários por página).
- **Dicas:**
  - Use `.skip()` e `.limit()` no **Mongoose**.
  - Exemplo:  
    ```js
    User.find().skip((page - 1) * 5).limit(5)
    ```
  - Retorne também no JSON o número da página atual e a quantidade de resultados.

---

### 🔹 Exercício 4 – CRUD de Produtos
- **Descrição:** Crie uma nova entidade `Product` com os campos:
  - `name` (string)
  - `price` (number)
  - `category` (string)
- **Tarefas:**
  1. Criar `product.model.js` (schema do Mongoose).
  2. Implementar **DAO**, **Service**, **Controller** e **Router**.
  3. Expor as rotas em `/products`:
     - `GET /products`
     - `GET /products/:id`
     - `POST /products`
     - `PUT /products/:id`
     - `DELETE /products/:id`

---

### 🔹 Exercício 5 – Middleware de Log
- **Descrição:** Implemente um middleware que registre cada requisição em um arquivo `logs.txt`.
- **Regras:**
  - Salvar método (`GET`, `POST`, etc.), endpoint acessado e horário.
  - Usar o módulo `fs` do Node.js.
  - Middleware deve ser aplicado globalmente no `app.js`.

---

### 📌 Desafio Extra – Autenticação JWT
- **Descrição:** Implemente autenticação com JWT em duas etapas:
  1. Criar rota `POST /auth/login` que gere um token para o usuário autenticado.
  2. Criar um middleware `authMiddleware.js` que valide o token em rotas protegidas (`/users`, `/products`).

---

