# SNC Print

## GitHub Pages par upload
1. Zip ko extract karein.
2. GitHub par repository kholein → Add file → Upload files → `index.html` aur `README.md` daalein → Commit changes.
3. Settings → Pages → Source: "Deploy from a branch" → Branch `main`, folder `/ (root)` → Save.
4. Thodi der baad site `https://<username>.github.io/<repo>/` par khulegi.

## Login
- Admin username: `admin` (password is file me nahi likha hai)
- Naye users "Naya account" se account bana sakte hain.

## Dhyan dein
Ye login sirf browser ke andar chalta hai (koi server/database nahi).
Accounts aur admin ki jodi hui services usi browser/device me save hoti hain,
aur jaankaar vyakti is login ko bypass kar sakta hai. Zaroori data ya paid
access ke liye server wala login (jaise Firebase Authentication) lagayein.
