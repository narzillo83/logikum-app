export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(200).send('OK');

  const { message } = req.body || {};
  if (message && message.text && message.text.startsWith('/start')) {
    const chatId = message.chat.id;
    const token = process.env.BOT_TOKEN;

    await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        photo: 'https://logikum-app.vercel.app/banner.jpeg',
        caption:
          'Привет! Добро пожаловать в «Логикум» 👋\n\n' +
          'Выбирай нужную тему, разбирай правила в наглядной лаборатории, решай примеры, текстовые задачи и готовься к СОР/СОЧ. За каждые 10 правильных ответов в главе ты получишь звезду ★\n\n' +
          'Нажми кнопку ниже, чтобы начать занятие!',
        reply_markup: {
          inline_keyboard: [[
            {
              text: '🚀 Открыть Логикум',
              web_app: { url: 'https://logikum-app.vercel.app/' }
            }
          ]]
        }
      })
    });
  }

  return res.status(200).json({ ok: true });
}
