# Formatos de Resposta - Report Server

## Estruturas de Dados

### Resposta Padrão de Sucesso

```json
{
  "success": true,
  "data": [...],
  "metadata": {
    "totalRecords": 150,
    "pageSize": 50,
    "currentPage": 1,
    "totalPages": 3
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Resposta de Erro

```json
{
  "success": false,
  "error": {
    "code": "INVALID_PARAMETERS",
    "message": "Parâmetros inválidos fornecidos",
    "details": {
      "invalidParams": ["StartDate", "EquipmentID"]
    }
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Dados Tabulares

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "equipment": "CAT 777",
      "production": 1250.5,
      "efficiency": 85.2,
      "date": "2024-01-15"
    }
  ],
  "columns": [
    {
      "field": "equipment",
      "title": "Equipamento",
      "type": "string",
      "sortable": true
    },
    {
      "field": "production",
      "title": "Produção (t)",
      "type": "number",
      "format": "decimal",
      "precision": 1
    }
  ]
}
```

### Dados para Gráficos

```json
{
  "success": true,
  "data": {
    "series": [
      {
        "name": "Produção",
        "data": [1250, 1380, 1150, 1420]
      }
    ],
    "categories": ["Jan", "Fev", "Mar", "Abr"],
    "chartType": "line"
  }
}
```

## Códigos de Status HTTP

| Código | Significado           | Quando Usar                    |
| ------ | --------------------- | ------------------------------ |
| 200    | OK                    | Requisição bem-sucedida        |
| 400    | Bad Request           | Parâmetros inválidos           |
| 401    | Unauthorized          | Token inválido/expirado        |
| 403    | Forbidden             | Sem permissão para o relatório |
| 404    | Not Found             | Relatório não existe           |
| 500    | Internal Server Error | Erro interno do servidor       |

## Tipos de Dados

### Números

```json
{
  "value": 1250.5,
  "formatted": "1.250,50",
  "unit": "toneladas"
}
```

### Datas

```json
{
  "value": "2024-01-15T10:30:00Z",
  "formatted": "15/01/2024 10:30",
  "format": "DD/MM/YYYY HH:mm"
}
```

### Status/Estados

```json
{
  "value": "ACTIVE",
  "label": "Ativo",
  "color": "#52c41a"
}
```
