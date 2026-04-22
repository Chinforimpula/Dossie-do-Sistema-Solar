# Dossiê do Sistema Solar

Aplicacao web desenvolvida para a atividade de Firebase Realtime Database com controle de acesso por perfis de usuario. O sistema utiliza autenticacao por e-mail e senha e separa as permissoes entre os cargos `admin` e `user`.

## Autoria

- Matheus dos Santos
- Matheus Vasconcelos

## Apresentacao

- Video no YouTube: https://youtu.be/hwXus3jZglI

## Objetivo

O projeto foi estruturado para demonstrar:

- modelagem de dados em arvore JSON no Realtime Database
- autenticacao de usuarios com Firebase Auth
- controle de leitura e escrita com Firebase Security Rules
- separacao de responsabilidades entre administradores e usuarios comuns

## Perfis de acesso

- `admin`: possui permissao para cadastrar, editar e remover planetas, alem de consultar os dados administrativos do sistema
- `user`: possui permissao para consultar os planetas cadastrados e manter dados pessoais associados a propria conta, como favoritos e descobertas

## Estrutura do banco

O banco foi organizado com os seguintes nos principais:

- `/users`
- `/planets`
- `/admin-data`

Estrutura resumida:

```json
{
  "users": {
    "uid": {
      "name": "Nome do usuario",
      "email": "email@exemplo.com",
      "role": "admin | user",
      "createdAt": 1770000000000,
      "favorites": {
        "planetId": {
          "name": "Terra",
          "savedAt": 1770000100000
        }
      },
      "discoveries": {
        "sagittarius-a": {
          "title": "Sagittarius A*",
          "discoveredAt": 1770000200000
        }
      }
    }
  },
  "planets": {
    "planetId": {
      "name": "Saturno",
      "tagline": "Gigante gasoso com aneis de gelo e poeira.",
      "overview": "Descricao principal do planeta",
      "order": 6,
      "diameterKm": 116460,
      "distanceFromSunMillionKm": 1433.5,
      "orbitalPeriodDays": 10759,
      "moons": 146,
      "averageTemperatureC": -140,
      "atmosphere": "Hidrogenio e helio",
      "primaryColor": "#d8b675",
      "secondaryColor": "#8c6c42",
      "symbol": "S",
      "updatedAt": 1770000030000,
      "createdAt": 1770000030000,
      "createdBy": "uid-do-admin"
    }
  },
  "admin-data": {
    "activity": {
      "logId": {
        "action": "planet_create",
        "description": "Saturno cadastrado pelo administrador.",
        "timestamp": 1770000035000,
        "actorUid": "uid-do-admin",
        "actorEmail": "admin@orbita.com"
      }
    }
  }
}
```

## Descricao dos nos

### `/users`

Armazena os dados de identificacao e perfil de cada usuario autenticado. O campo `role` define o nivel de acesso no sistema. Tambem podem ser armazenados dados pessoais vinculados ao proprio usuario, como favoritos e descobertas.

Campos principais:

- `name`: nome do usuario
- `email`: e-mail associado a autenticacao
- `role`: perfil de acesso (`admin` ou `user`)
- `createdAt`: data de criacao em timestamp

### `/planets`

Armazena os registros dos planetas exibidos no dossie. Cada item representa um planeta com seus dados descritivos, numericos e visuais.

Campos principais:

- `name`: nome do planeta
- `tagline`: frase curta de destaque
- `overview`: descricao textual principal
- `order`: ordem orbital
- `diameterKm`: diametro em quilometros
- `distanceFromSunMillionKm`: distancia media do Sol em milhoes de quilometros
- `orbitalPeriodDays`: periodo orbital em dias
- `moons`: quantidade de luas conhecidas
- `averageTemperatureC`: temperatura media em graus Celsius
- `atmosphere`: composicao atmosferica resumida
- `primaryColor` e `secondaryColor`: cores associadas a apresentacao visual
- `symbol`: simbolo curto do planeta
- `createdAt`, `updatedAt`, `createdBy`: metadados de controle

### `/admin-data`

Armazena informacoes restritas ao perfil administrativo. Neste projeto, esse no registra o historico de acoes executadas por administradores.

Campos principais em `/admin-data/activity`:

- `action`: tipo de operacao realizada
- `description`: descricao resumida da acao
- `timestamp`: momento do registro
- `actorUid`: identificador do usuario responsavel
- `actorEmail`: e-mail do usuario responsavel

## Regras de acesso

As regras do Firebase Realtime Database foram definidas para garantir separacao entre os perfis:

- usuarios autenticados podem ler os dados em `/planets`
- somente usuarios com `role = "admin"` podem escrever em `/planets`
- cada usuario pode ler os proprios dados em `/users/{uid}`
- administradores podem ler perfis de usuarios e acessar `/admin-data`
- o cadastro padrao da aplicacao cria usuarios com `role = "user"`
- dados pessoais do proprio usuario, como favoritos e descobertas, permanecem vinculados ao respectivo `uid`

## Arquivos principais

- [index.html](</d:/Firebase Realtime Database/index.html>)
- [styles.css](</d:/Firebase Realtime Database/styles.css>)
- [app.js](</d:/Firebase Realtime Database/app.js>)
- [firebase-config.js](</d:/Firebase Realtime Database/firebase-config.js>)
- [database.rules.json](</d:/Firebase Realtime Database/database.rules.json>)
- [database.seed.json](</d:/Firebase Realtime Database/database.seed.json>)

## Observacao

Enquanto o arquivo `firebase-config.js` nao estiver preenchido com as credenciais do projeto Firebase, a aplicacao opera em modo de demonstracao com dados locais para fins de interface.
