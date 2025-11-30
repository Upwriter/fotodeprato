# Cron Jobs - Foto de Prato

Este documento descreve os cron jobs configurados no sistema.

## Reset Mensal de Uso

**Nome:** `reset-monthly-usage`  
**Frequência:** Todo dia 1 de cada mês à meia-noite (00:00)  
**Cron Schedule:** `0 0 1 * *`

### Função

Esta edge function reseta automaticamente:
- `photos_used_this_month` → 0 para todos os usuários
- `plan_renew_date` → primeiro dia do próximo mês

### Como Funciona

1. A função `reset-monthly-usage` é executada automaticamente pelo pg_cron
2. Busca todos os perfis no banco de dados
3. Reseta o contador de fotos para zero
4. Atualiza a data de renovação para o próximo mês
5. Registra logs detalhados de cada execução

### Monitoramento

Para verificar os logs da última execução:

```sql
-- Ver histórico de execuções do cron
SELECT * FROM cron.job_run_details 
WHERE jobname = 'reset-monthly-usage' 
ORDER BY start_time DESC 
LIMIT 10;
```

### Testar Manualmente

Para testar a função antes do dia 1:

```bash
# Via curl
curl -X POST \
  https://ckayvpgwtevhdzeoljdc.supabase.co/functions/v1/reset-monthly-usage \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNrYXl2cGd3dGV2aGR6ZW9samRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1MjQyNTMsImV4cCI6MjA4MDEwMDI1M30.Xa2ABBlQAE5lpdtb5tKt14Bxyptnr1Lc8sTzexWdCsg" \
  -H "Content-Type: application/json" \
  -d '{"time": "test"}'
```

Ou visualize os logs da edge function no Lovable Cloud → Functions → reset-monthly-usage.

### Gerenciar Cron Job

Para pausar o cron job temporariamente:

```sql
SELECT cron.unschedule('reset-monthly-usage');
```

Para reativar:

```sql
SELECT cron.schedule(
  'reset-monthly-usage',
  '0 0 1 * *',
  $$
  SELECT
    net.http_post(
      url:='https://ckayvpgwtevhdzeoljdc.supabase.co/functions/v1/reset-monthly-usage',
      headers:='{"Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNrYXl2cGd3dGV2aGR6ZW9samRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1MjQyNTMsImV4cCI6MjA4MDEwMDI1M30.Xa2ABBlQAE5lpdtb5tKt14Bxyptnr1Lc8sTzexWdCsg"}'::jsonb,
      body:=concat('{"time": "', now(), '"}')::jsonb
    ) as request_id;
  $$
);
```

### Listar Todos os Cron Jobs

```sql
SELECT * FROM cron.job;
```

## Extensões Necessárias

O sistema utiliza as seguintes extensões PostgreSQL:
- `pg_cron` - Para agendamento de tarefas
- `pg_net` - Para fazer requisições HTTP

Ambas já estão habilitadas no projeto.
