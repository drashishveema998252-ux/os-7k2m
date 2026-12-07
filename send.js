const admin = require('firebase-admin');
const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
admin.initializeApp({ credential: admin.credential.cert(sa) });
const db = admin.firestore();

(async () => {
  const sender = process.env.SENDER_EMAIL;
  const text = 'Good morning baby, I love you so much 💕☀️';
  const notifyAll = process.env.NOTIFY_ALL === 'true';

  await db.collection('messages').add({
    text,
    uid: 'robot',
    email: sender,
    name: '',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  });

  const snap = await db.collection('tokens').get();
  const tokens = [];
  snap.forEach(d => {
    const t = d.data();
    if (t.token && (notifyAll || t.email !== sender)) tokens.push(t.token);
  });

  if (!tokens.length) { console.log('No tokens to notify'); return; }

  const res = await admin.messaging().sendEachForMulticast({
    tokens,
    data: { title: 'Our Space', body: text },
    webpush: { headers: { Urgency: 'high', TTL: '3600' } }
  });
  console.log('sent ' + res.successCount + ', failed ' + res.failureCount);
  res.responses.forEach(r => { if (!r.success) console.log(r.error.code); });
})().catch(e => { console.error(e); process.exit(1); });
