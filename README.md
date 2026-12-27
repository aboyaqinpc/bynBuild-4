# AboYaqin TV

مشغّل قوائم M3U/M3U8 (مشروع Capacitor لأندرويد). لا يتضمن أي قنوات؛ أضف قائمتك المرخّصة من داخل التطبيق.

## المتطلبات
Node.js 20 أو أحدث، و Android Studio.

## البناء
    npm install
    npm run hls
    npx cap add android
    npm run sync
    npx cap open android

ثم من Android Studio: Build > Build APK.

## ملاحظات
- بعض الخوادم تمنع التشغيل داخل التطبيق (CORS).
- لأجهزة Android TV أضف LEANBACK_LAUNCHER وبانر في AndroidManifest.xml.
