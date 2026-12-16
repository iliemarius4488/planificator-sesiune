# Planificator de sesiune

Aplicație web care împarte capitolele rămase pe zilele de până la examen.

- numărătoare inversă și progres pe fiecare materie
- lista „Ce înveți azi”, recalculată zilnic
- grafic cu încărcarea pe 14 zile
- temă luminoasă/întunecată, date salvate în browser (localStorage)

Tehnologii: React, Vite, Recharts, canvas-confetti.

## Rulare locală (Node.js 22 sau mai nou)

    npm install
    npm run dev     # http://localhost:5173
    npm test        # testele pentru logica planului

## Publicare pe GitHub Pages

1. Creează un repository gol pe GitHub.
2. În folderul proiectului:

       git init
       git add .
       git commit -m "Prima versiune"
       git branch -M main
       git remote add origin https://github.com/UTILIZATOR/REPO.git
       git push -u origin main

3. În repository: Settings > Pages > Source: **GitHub Actions**.
4. Dacă prima rulare din tab-ul Actions a eșuat (Pages nu era activat), apasă **Re-run all jobs**.

## Domeniu propriu

În Settings > Pages > Custom domain scrii domeniul, apoi adaugi la firma de la care l-ai cumpărat înregistrările DNS din documentația GitHub Pages.
