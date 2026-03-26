class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
    }

    delete() {
        if (this.currentOperand === '0') return;
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand = this.currentOperand.toString() + number;
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '0';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    alert('Division par zéro impossible !');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
    }

    square() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const result = current * current;
        this.currentOperand = result.toString();
    }

    squareRoot() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        if (current < 0) {
            alert('Racine carrée d\'un nombre négatif impossible !');
            return;
        }
        const result = Math.sqrt(current);
        this.currentOperand = result.toString();
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.currentOperand;
        if (this.operation != null) {
            this.previousOperandElement.innerText = `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = this.previousOperand;
        }
    }
}

// Initialisation de la calculatrice
const previousOperandElement = document.getElementById('previous0operand');
const currentOperandElement = document.getElementById('current0perand');

const calculator = new Calculator(previousOperandElement, currentOperandElement);

// Gestionnaires d'événements pour les boutons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        // Gestion des nombres
        if (button.classList.contains('number')) {
            const number = button.getAttribute('data-number');
            if (number) {
                calculator.appendNumber(number);
                calculator.updateDisplay();
            }
        }
        
        // Gestion des opérateurs
        if (button.classList.contains('operator')) {
            let operator = button.getAttribute('data-operator');
            if (!operator) {
                operator = button.getAttribute('data-action');
            }
            if (operator === 'subtract') {
                operator = '-';
            }
            if (operator) {
                calculator.chooseOperation(operator);
                calculator.updateDisplay();
            }
        }
        
        // Gestion du bouton égal
        if (button.classList.contains('equals')) {
            calculator.compute();
            calculator.updateDisplay();
        }
        
        // Gestion du bouton clear (AC)
        if (button.classList.contains('clear')) {
            calculator.clear();
            calculator.updateDisplay();
        }
        
        // Gestion du bouton delete (DEL)
        if (button.classList.contains('delete')) {
            calculator.delete();
            calculator.updateDisplay();
        }
        
        // Gestion du bouton décimal
        if (button.classList.contains('decimal')) {
            calculator.appendNumber('.');
            calculator.updateDisplay();
        }
        
        // Gestion du bouton racine carrée
        if (button.classList.contains('racine')) {
            calculator.squareRoot();
            calculator.updateDisplay();
        }
        
        // Gestion du bouton carré
        if (button.classList.contains('carre')) {
            calculator.square();
            calculator.updateDisplay();
        }
    });
});

// Gestion du clavier
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        calculator.appendNumber(key);
        calculator.updateDisplay();
    }
    
    if (key === '.' || key === ',') {
        calculator.appendNumber('.');
        calculator.updateDisplay();
    }
    
    if (key === '+' || key === '-' || key === '*' || key === '/') {
        calculator.chooseOperation(key);
        calculator.updateDisplay();
    }
    
    if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculator.compute();
        calculator.updateDisplay();
    }
    
    if (key === 'Escape') {
        calculator.clear();
        calculator.updateDisplay();
    }
    
    if (key === 'Backspace') {
        calculator.delete();
        calculator.updateDisplay();
    }
    
    if (key === 's' || key === 'S') {
        calculator.squareRoot();
        calculator.updateDisplay();
    }
    
    if (key === '^' || key === '²') {
        calculator.square();
        calculator.updateDisplay();
    }
});

// Correction des IDs dans le HTML (car il y a des erreurs dans les data-attributes)
// Ajout de l'initialisation pour les boutons qui ont des data-attributes incorrects
document.querySelectorAll('[data-numer]').forEach(button => {
    const number = button.getAttribute('data-numer');
    if (number && !button.getAttribute('data-number')) {
        button.setAttribute('data-number', number);
    }
});

document.querySelectorAll('[data-aaction]').forEach(button => {
    const action = button.getAttribute('data-aaction');
    if (action === 'delete') {
        button.classList.add('delete');
    }
});

// Réinitialisation de l'affichage
calculator.updateDisplay();
// Enregistrement du Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('Service Worker enregistré avec succès:', registration);
        
        // Vérifier les mises à jour
        registration.update();
        
        // Gérer les mises à jour
        registration.onupdatefound = () => {
          const installingWorker = registration.installing;
          installingWorker.onstatechange = () => {
            if (installingWorker.state === 'installed') {
              if (navigator.serviceWorker.controller) {
                // Nouvelle version disponible
                console.log('Nouvelle version disponible, actualisez la page');
                // Optionnel: Afficher une notification à l'utilisateur
                const updateNotification = document.createElement('div');
                updateNotification.className = 'update-notification';
                updateNotification.innerHTML = 'Une mise à jour est disponible. Actualisez la page.';
                updateNotification.onclick = () => window.location.reload();
                document.body.appendChild(updateNotification);
                setTimeout(() => updateNotification.remove(), 5000);
              } else {
                console.log('Application installée pour la première fois');
              }
            }
          };
        };
      })
      .catch(error => {
        console.log('Erreur lors de l\'enregistrement du Service Worker:', error);
      });
  });
}