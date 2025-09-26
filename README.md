# Frontend - Sistema de Autenticação React

## 📋 Descrição

Frontend desenvolvido em React para um sistema de autenticação completo com funcionalidades de registro, login, dashboard de usuário e gerenciamento de perfil. O projeto utiliza Material-UI para interface e Axios para comunicação com a API Laravel.

## 🚀 Funcionalidades

- **Autenticação Completa**
  - Registro de usuários
  - Login com validação
  - Sistema "Lembrar-me" (persistência de sessão)
  - Logout seguro
  - Proteção de rotas

- **Dashboard do Usuário**
  - Visualização de perfil
  - Edição de dados pessoais
  - Exclusão de conta
  - Upload de foto de perfil

- **Interface Moderna**
  - Design responsivo com Material-UI
  - Componentes reutilizáveis
  - Feedback visual para ações do usuário
  - Navegação intuitiva

## 🛠️ Tecnologias Utilizadas

- **React 19.1.1** - Framework principal
- **Material-UI 7.3.2** - Biblioteca de componentes
- **React Router DOM 7.8.2** - Roteamento
- **Axios 1.11.0** - Cliente HTTP
- **Emotion** - Styling engine do Material-UI

## 📁 Estrutura do Projeto

```
src/
├── components/           # Componentes reutilizáveis
│   ├── deleteUser/      # Modal de confirmação de exclusão
│   ├── editUser/        # Modal de edição de usuário
│   ├── forgetedpassword/ # Componente de recuperação de senha
│   └── ProtectedRoute.js # Componente de proteção de rotas
├── pages/               # Páginas da aplicação
│   ├── dashboard/       # Dashboard do usuário
│   ├── login/          # Página de login
│   └── register/       # Página de registro
├── services/           # Serviços de API
│   ├── api.js         # Configuração do Axios
│   └── authService.js # Serviços de autenticação
├── App.js             # Componente principal
└── index.js           # Ponto de entrada
```

## ⚙️ Instalação e Configuração

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Backend Laravel rodando

### Passos para instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd newprojeto/frontend
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure a URL da API**
   Crie um arquivo `.env` na raiz do projeto:
   ```env
   REACT_APP_API_URL=http://localhost:8000
   ```

4. **Inicie o servidor de desenvolvimento**
   ```bash
   npm start
   ```

5. **Acesse a aplicação**
   Abra [http://localhost:3000](http://localhost:3000) no navegador

## 🔧 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm build` - Cria build de produção
- `npm test` - Executa os testes
- `npm eject` - Ejeta a configuração do Create React App

## 🔐 Sistema de Autenticação

### Fluxo de Autenticação

1. **Registro**: Usuário cria conta com nome, email, usuário e senha
2. **Login**: Autenticação com usuário/senha + opção "Lembrar-me"
3. **Persistência**: 
   - Com "Lembrar-me": Token salvo no `localStorage` (30 dias)
   - Sem "Lembrar-me": Token salvo no `sessionStorage` (1 dia)
4. **Proteção**: Rotas protegidas verificam autenticação automaticamente

### Componentes de Autenticação

- **ProtectedRoute**: Componente que protege rotas privadas
- **authService**: Serviço centralizado para operações de autenticação
- **api.js**: Interceptor automático para adicionar token nas requisições

## 🎨 Componentes Principais

### Login (`/pages/login/`)
- Formulário de login com validação
- Checkbox "Lembrar-me"
- Redirecionamento automático se já logado
- Tratamento de erros

### Registro (`/pages/register/`)
- Formulário de registro completo
- Validação de senhas
- Confirmação de senha
- Link para login

### Dashboard (`/pages/dashboard/`)
- Visualização do perfil do usuário
- Modal de edição de dados
- Modal de confirmação de exclusão
- Botão de logout

### Modal de Edição (`/components/editUser/`)
- Formulário para editar nome, email e usuário
- Validação de campos
- Integração com API

## 🔄 Integração com Backend

### Endpoints Utilizados

- `POST /api/signup` - Registro de usuário
- `POST /api/login` - Login
- `GET /api/user` - Dados do usuário atual
- `PUT /api/user` - Atualização de dados
- `DELETE /api/user` - Exclusão de conta
- `POST /api/user` - Logout

### Configuração de CORS
O backend está configurado para aceitar requisições do frontend em `http://localhost:3000`.

## 🚀 Deploy

### Build de Produção
```bash
npm run build
```

### Variáveis de Ambiente para Produção
```env
REACT_APP_API_URL=https://sua-api.com
```

## 🐛 Solução de Problemas

### Erro de CORS
- Verifique se o backend está rodando
- Confirme a URL da API no `.env`
- Verifique configuração CORS no Laravel

### Token não persiste
- Verifique se o localStorage/sessionStorage está habilitado
- Confirme se o token está sendo retornado pela API

### Componente não carrega
- Reinicie o servidor de desenvolvimento
- Verifique imports/exports dos componentes

## 📝 Próximas Funcionalidades

- [ ] Recuperação de senha
- [ ] Upload de foto de perfil
- [ ] Notificações toast
- [ ] Loading states melhorados
- [ ] Testes unitários
- [ ] PWA (Progressive Web App)

## 👥 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para suporte, entre em contato através de:
- Email: seu-email@exemplo.com
- Issues do GitHub: [Link para issues]

---

**Desenvolvido com ❤️ usando React e Material-UI**