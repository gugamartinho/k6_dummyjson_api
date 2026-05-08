# K6 Load Tests

Testes de carga e performance usando k6 para a API DummyJSON Products.

## Arquivos

- **get_products_test.js** - Teste de carga com ramp-up/ramp-down progressivo
- **get_products_extended.js** - Testes mais detalhados com múltiplos endpoints
- **.github/workflows/k6-load-tests.yml** - CI workflow com integração com k6 Cloud
- **.github/workflows/k6-tests-local.yml** - CI workflow local sem dependências externas

## Instalação Local

```bash
# macOS (com Homebrew)
brew install k6

# Linux (Debian/Ubuntu)
sudo apt-key adv --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
echo "deb https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update
sudo apt-get install k6

# Windows
choco install k6
```

## Executar Testes Localmente

```bash
# Teste básico com ramp-up
k6 run get_products_test.js

# Teste estendido com múltiplos cenários
k6 run get_products_extended.js

# Com output detalhado
k6 run -o json=results.json get_products_test.js

# Com threshold customizado
k6 run --vus 10 --duration 30s get_products_extended.js
```

## Configuração CI/CD

### Opção 1: Local (.github/workflows/k6-tests-local.yml)

Recomendado para começar. Não requer credenciais externas.

```bash
git push
# GitHub Actions executará automaticamente os testes
```

### Opção 2: Com k6 Cloud (.github/workflows/k6-load-tests.yml)

Para usar a integração com k6 Cloud:

1. Criar conta em https://cloud.k6.io
2. Obter token em Settings → API Token
3. Adicionar secret no GitHub:
   - Settings → Secrets and variables → Actions
   - Nome: `K6_CLOUD_TOKEN`
   - Valor: seu token

## Métricas Analisadas

- **http_req_duration** - Tempo de resposta HTTP
  - p(95) < 500ms (95% das requisições)
  - p(99) < 1000ms (99% das requisições)
- **http_req_failed** - Taxa de erro < 10%
- **Checks** - Validações customizadas (status, conteúdo, etc)

## Cenários de Teste

### get_products_test.js
- 10 VUs → 50 VUs → Manter → Ramp-down
- Validação de status 200
- Validação de tempo de resposta
- Validação de conteúdo

### get_products_extended.js
- 5 VUs por 30s
- GET /products (listar)
- GET /products/:id (detalhes)
- GET /products/search (busca)
