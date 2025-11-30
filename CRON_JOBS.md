# Cron Jobs - Foto de Prato

Este documento descreve os cron jobs configurados no sistema e o sistema de notificações por email.

## Sistema de Notificações por Email

O sistema utiliza **Resend** para enviar notificações automáticas por email aos usuários.

### Notificações Configuradas

#### 1. 📸 Foto Processada (Automático)
- **Trigger**: Quando uma foto é otimizada com sucesso
- **Enviado para**: Email do usuário
- **Conteúdo**: Confirmação da otimização com link para download no dashboard
- **Edge Function**: `send-photo-processed-email`

#### 2. ⚠️ Limite de Plano Atingido (Automático)
- **Trigger**: Quando o usuário tenta enviar foto após atingir o limite
- **Enviado para**: Email do usuário
- **Conteúdo**: Aviso do limite atingido com opção de upgrade
- **Edge Function**: `send-plan-limit-email`

#### 3. 🔄 Lembrete de Renovação (Cron Job)
- **Trigger**: 3 dias antes da data de renovação mensal
- **Enviado para**: Email do usuário
- **Conteúdo**: Resumo do mês (fotos usadas, indicações) e lembrete da renovação
- **Edge Function**: `send-renewal-reminder-emails`
- **Frequência**: Diária às 9h UTC (6h BRT)

### Configurar Cron Job de Lembretes de Renovação

Para ativar os lembretes automáticos de renovação, execute o SQL abaixo no seu banco Supabase:

```sql
-- Agendar envio de lembretes de renovação diariamente às 9h (UTC)
SELECT cron.schedule(
  'send-renewal-reminders-daily',
  '0 9 * * *', -- Todos os dias às 9h UTC (6h BRT)
  $$
  SELECT
    net.http_post(
        url:='https://ckayvpgwtevhdzeoljdc.supabase.co/functions/v1/send-renewal-reminder-emails',
        headers:='{"Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNrYXl2cGd3dGV2aGR6ZW9samRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1MjQyNTMsImV4cCI6MjA4MDEwMDI1M30.Xa2ABBlQAE5lpdtb5tKt14Bxyptnr1Lc8sTzexWdCsg"}'::jsonb,
        body:=concat('{"time": "', now(), '"}')::jsonb
    ) as request_id;
  $$
);
```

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

### Testar Função de Email Manualmente

Para testar o envio de lembretes de renovação:

```bash
curl -X POST \
  https://ckayvpgwtevhdzeoljdc.supabase.co/functions/v1/send-renewal-reminder-emails \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNrYXl2cGd3dGV2aGR6ZW9samRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1MjQyNTMsImV4cCI6MjA4MDEwMDI1M30.Xa2ABBlQAE5lpdtb5tKt14Bxyptnr1Lc8sTzexWdCsg" \
  -H "Content-Type: application/json" \
  -d '{"time": "test"}'
```

## Extensões Necessárias

O sistema utiliza as seguintes extensões PostgreSQL:
- `pg_cron` - Para agendamento de tarefas
- `pg_net` - Para fazer requisições HTTP

Ambas já estão habilitadas no projeto.
