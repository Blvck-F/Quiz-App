# 🔥 Ultimate Quiz App

Bienvenue dans **Ultimate Quiz**, une application de quiz en React conçue pour tester vos connaissances à travers une série de questions chronométrées. Simple, rapide et interactive, cette application vous met au défi avec un compte à rebours, des réponses en temps réel, et un suivi de vos scores.

---

## ✨ Fonctionnalités

- 💡 Interface intuitive avec une page d’accueil simple et accrocheuse.
- 🧑‍🎓 Saisie du pseudo via un **modal** élégant avant de commencer le quiz.
- ⏱️ Timer de 15 secondes pour répondre à chaque question.
- ✅ Vérification immédiate de la bonne réponse avec feedback visuel.
- 📊 Résumé des résultats à la fin du quiz.
- 🔁 Option de **recommencer** le quiz.

---

## 🖥️ Aperçu du projet

### 🏠 Page d’accueil (Landing)
- Affiche un logo et un bouton **"Commencer"**.
- Clique sur le bouton pour faire apparaître un **modal** demandant le pseudo.

### 🪟 Modal
- Permet de saisir un pseudo.
- Stocke le pseudo dans le `localStorage` et redirige vers la page du quiz.

### ❓ Page Quiz (Home)
- Affiche les questions une à une avec 4 choix possibles.
- Un **timer de 15 secondes** bloque la question s’il atteint zéro.
- Donne un retour immédiat (bonne/mauvaise réponse) avec des couleurs :
  - ✅ Vert pour la bonne réponse
  - ❌ Rouge pour la mauvaise
- Passe à la question suivante après validation.

### 🏁 Page de fin (End)
- Affiche un message de félicitations avec le pseudo.
- Montre le nombre de bonnes réponses sur 15.
- Propose de recommencer le quiz.
