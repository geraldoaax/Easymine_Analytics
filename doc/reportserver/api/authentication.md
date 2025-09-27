# Autenticação - Report Server

## Visão Geral

A autenticação no Report Server utiliza tokens JWT para autorizar acesso aos relatórios. Este documento detalha o processo de autenticação e autorização.

## Fluxo de Autenticação

### 1. Login do Usuário

```javascript
// Login inicial no sistema
const login = async credentials => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })

  const { token, refreshToken } = await response.json()

  // Armazenar tokens
  localStorage.setItem('authToken', token)
  localStorage.setItem('refreshToken', refreshToken)
}
```

### 2. Autenticação em Requisições

```javascript
// Interceptor para adicionar token automaticamente
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

### 3. Renovação Automática

```javascript
// Interceptor para renovar token expirado
axios.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      const newToken = await refreshAuthToken()
      if (newToken) {
        error.config.headers.Authorization = `Bearer ${newToken}`
        return axios.request(error.config)
      }
    }
    return Promise.reject(error)
  }
)
```

## Permissões de Relatórios

### Níveis de Acesso

- **Viewer**: Apenas visualização
- **Analyst**: Visualização + exportação
- **Manager**: Tudo + filtros avançados
- **Admin**: Acesso total

### Validação de Permissões

```javascript
// Verificar se usuário pode acessar relatório
const canAccessReport = (reportPath, userPermissions) => {
  return (
    userPermissions.reports.includes(reportPath) ||
    userPermissions.modules.includes(getModuleFromPath(reportPath))
  )
}
```

## Configuração de Segurança

### Headers de Segurança

```javascript
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Strict-Transport-Security': 'max-age=31536000',
}
```

### CORS

```javascript
// Configuração CORS para Report Server
const corsOptions = {
  origin: ['http://localhost:3000', 'https://easymine.com.br'],
  credentials: true,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Authorization', 'Content-Type'],
}
```
