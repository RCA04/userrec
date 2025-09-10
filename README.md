# Backend - API Laravel com Sanctum

## 📋 Descrição

API REST desenvolvida em Laravel 12 com Laravel Sanctum para autenticação, fornecendo endpoints completos para gerenciamento de usuários. O sistema inclui registro, login, autenticação por token, CRUD de usuários e sistema de "lembrar-me" com tokens de longa duração.

## 🚀 Funcionalidades

- **Autenticação Robusta**
  - Registro de usuários com validação
  - Login com credenciais
  - Autenticação por token (Laravel Sanctum)
  - Sistema "Lembrar-me" (tokens de 30 dias vs 1 dia)
  - Logout seguro com revogação de token

- **Gerenciamento de Usuários**
  - CRUD completo de usuários
  - Upload de foto de perfil
  - Validação de dados
  - Exclusão segura de contas

- **API RESTful**
  - Endpoints padronizados
  - Respostas JSON consistentes
  - CORS configurado
  - Middleware de autenticação

## 🛠️ Tecnologias Utilizadas

- **Laravel 12.0** - Framework PHP
- **Laravel Sanctum 4.0** - Autenticação por API
- **PHP 8.2+** - Linguagem de programação
- **MySQL/SQLite** - Banco de dados
- **Composer** - Gerenciador de dependências

## ⚙️ Instalação e Configuração

### Pré-requisitos
- PHP 8.2 ou superior
- Composer
- MySQL/SQLite
- Extensões PHP: BCMath, Ctype, cURL, DOM, Fileinfo, JSON, Mbstring, OpenSSL, PCRE, PDO, Tokenizer, XML

### Passos para instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd newprojeto/userrec
   ```

2. **Instale as dependências**
   ```bash
   composer install
   ```

3. **Configure o ambiente**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Configure o banco de dados**
   Edite o arquivo `.env`:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=seu_banco
   DB_USERNAME=seu_usuario
   DB_PASSWORD=sua_senha
   ```

5. **Execute as migrações**
   ```bash
   php artisan migrate
   ```

6. **Inicie o servidor**
   ```bash
   php artisan serve
   ```

7. **Acesse a API**
   Base URL: `http://localhost:8000`

## 📡 Endpoints da API

### Autenticação Pública

#### POST `/api/signup`
Registra novo usuário
```json
{
  "name": "João Silva",
  "user": "joao123",
  "email": "joao@email.com",
  "password": "senha123",
  "photo": "arquivo_imagem" // opcional
}
```

#### POST `/api/login`
Autentica usuário
```json
{
  "user": "joao123",
  "password": "senha123",
  "remember": true // opcional
}
```

### Rotas Protegidas (Requer token)

#### GET `/api/user`
Retorna dados do usuário autenticado

#### PUT `/api/user`
Atualiza dados do usuário

#### DELETE `/api/user`
Exclui conta do usuário

#### POST `/api/user`
Logout (revoga token atual)

## 🔐 Sistema de Autenticação

### Laravel Sanctum
O projeto utiliza Laravel Sanctum para autenticação por token, oferecendo:
- Tokens de API seguros
- Controle de expiração
- Revogação de tokens
- Middleware de autenticação

### Sistema "Lembrar-me"
- **Com lembrar-me**: Token expira em 30 dias
- **Sem lembrar-me**: Token expira em 1 dia

## 🔒 Segurança

### Validações Implementadas
- **Registro**: Nome obrigatório, email único, usuário único, senha mínima 8 caracteres
- **Login**: Credenciais obrigatórias
- **Atualização**: Nome obrigatório, email válido
- **Upload**: Apenas imagens (jpg, jpeg, png, webp), máximo 2MB

### Middleware de Segurança
- `auth:sanctum` - Proteção de rotas
- CORS configurado para frontend

## 🚀 Deploy

### Produção
1. Configure variáveis de ambiente
2. Execute `composer install --optimize-autoloader --no-dev`
3. Execute `php artisan config:cache`
4. Execute `php artisan route:cache`
5. Configure servidor web (Apache/Nginx)

### Variáveis de Ambiente Importantes
```env
APP_ENV=production
APP_DEBUG=false
DB_CONNECTION=mysql
SANCTUM_STATEFUL_DOMAINS=seu-dominio.com
```

## 🐛 Solução de Problemas

### Erro de Token
- Verifique se o token está sendo enviado no header `Authorization`
- Confirme se o token não expirou
- Verifique configuração do Sanctum

### Erro de CORS
- Verifique configuração em `config/cors.php`
- Confirme domínios permitidos

### Erro de Upload
- Verifique permissões do diretório `storage`
- Execute `php artisan storage:link`

## 📝 Próximas Funcionalidades

- [ ] Rate limiting por IP
- [ ] Logs de auditoria
- [ ] Notificações por email
- [ ] Sistema de roles e permissões
- [ ] API de recuperação de senha
- [ ] Documentação com Swagger/OpenAPI
- [ ] Testes automatizados

## 👥 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

---

**Desenvolvido com ❤️ usando Laravel e Sanctum**