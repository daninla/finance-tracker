// 1) Юніон-тип фінансової мети: лише ці чотири значення
type SavingsGoal = "vacation" | "car" | "house" | "education";

// 2) Інформація про місячний бюджет
interface Budget {
  income: number;
  expenses: number;
  goal: SavingsGoal;
}

// Record змушує TypeScript перевіряти, що кожна мета має назву
const goalNames: Record<SavingsGoal, string> = {
  vacation: "Відпустка",
  car: "Автомобіль",
  house: "Житло",
  education: "Навчання",
};

// 3) Функція розрахунку: приймає об'єкт бюджету, повертає рядок
function calculateSavings(budget: Budget): string {
  const remainder = budget.income - budget.expenses;
  const goalName = goalNames[budget.goal];

  if (remainder > 0) {
    return `Чудово! Щомісяця ви можете відкладати ${remainder.toFixed(2)} грн на мету «${goalName}».`;
  }
  return `На жаль, на мету «${goalName}» грошей для заощаджень не залишається.`;
}

// Перевірка, що рядок із форми справді є фінансовою метою
function isSavingsGoal(value: string): value is SavingsGoal {
  return Object.prototype.hasOwnProperty.call(goalNames, value);
}

// Робота з DOM: знаходимо елемент і перевіряємо його тип
function getElement<T extends HTMLElement>(id: string, type: new () => T): T {
  const element = document.getElementById(id);
  if (!(element instanceof type)) {
    throw new Error(`Не знайдено елемент #${id}`);
  }
  return element;
}

const form = getElement("budget-form", HTMLFormElement);
const incomeInput = getElement("income", HTMLInputElement);
const expensesInput = getElement("expenses", HTMLInputElement);
const goalSelect = getElement("goal", HTMLSelectElement);
const result = getElement("result", HTMLParagraphElement);

form.addEventListener("submit", (event) => {
  event.preventDefault(); // не перезавантажуємо сторінку

  const goal = goalSelect.value;
  const income = incomeInput.valueAsNumber;
  const expenses = expensesInput.valueAsNumber;

  if (!isSavingsGoal(goal) || !Number.isFinite(income) || !Number.isFinite(expenses)) {
    result.textContent = "Заповніть усі поля коректно.";
    result.className = "error";
    return;
  }

  const budget: Budget = { income, expenses, goal };

  result.textContent = calculateSavings(budget);
  result.className = budget.income - budget.expenses > 0 ? "success" : "error";
});
