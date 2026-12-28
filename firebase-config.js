// Number / UPI yahan chhupe (encoded) roop me hain. Badalna ho to Chrome me F12 → Console me likhein:
//   btoa([..."naya number ya UPI"].reverse().join(''))
// aur jo code mile use dec("...") ke andar paste karein.
const dec = (s) => atob(s).split('').reverse().join('');

// Trial khatam hone par customer ko dikhne wala aapka contact (mobile / WhatsApp)
window.CONTACT = dec("MjQ3NzAwNTAwOA==");

// Payment: apni UPI ID aur daam bharein. price 0 wala plan nahi dikhega.
// link: Cashfree dashboard me us daam ka Payment Link / Payment Form banakar yahan paste karein (khali bhi chhod sakte hain).
window.PAY = {
  worker: "",         // Cloudflare Worker ka URL (automatic payment). Khali = sirf manual
  upi: dec("ZXB5dGludUAyODAyOVk4STVVME4wWDJFUFRBUkFIQg=="),
  upiName: "SNC Print",
  plans: [
    { days: 30,  price: 35, link: "" },
    { days: 365, price: 365, link: "" }
  ]
};

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBH9QAe6mDprcFsK8gJTkanDGMhgeUpRJs",
  authDomain: "sncprint.firebaseapp.com",
  projectId: "sncprint",
  appId: "1:410956126619:web:cc1f74e1eadf0b91ee693e"
};
