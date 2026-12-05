importScripts('https://www.gstatic.com/firebasejs/11.0.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.0.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyCfmiqXeDAGqeDFJzxhzGeVtb2tNPU9mq0",authDomain:"our-space-5ba59.firebaseapp.com",projectId:"our-space-5ba59",storageBucket:"our-space-5ba59.firebasestorage.app",messagingSenderId:"846606208210",appId:"1:846606208210:web:a24c7f11ca445f085a310b"});
const messaging=firebase.messaging();
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
messaging.onBackgroundMessage(p=>{
  if(p.notification)return;
  const d=p.data||{};
  self.registration.showNotification(d.title||'Our Space',{body:d.body||'',icon:'icon.svg'});
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus'in c)return c.focus()}
    return clients.openWindow('./');
  }));
});
