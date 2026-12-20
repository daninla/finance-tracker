// ===== Типи =====
type TransactionType = "income" | "expense";
type Category = "salary" | "food" | "transport" | "entertainment" | "other";

interface Transaction {
  id: string;
  amount: number;
  date: string; // формат РРРР-ММ-ДД
  type: TransactionType;
  category: Category;
}

// Дані нової операції: усе, крім id (його створює функція)
type NewTransaction = Omit<Transaction, "id">;

interface Report {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

// ===== Функції =====

// Додавання: повертає новий масив, початковий не змінюється
function addTransaction(transactions: Transaction[], data: NewTransaction): Transaction[] {
  const newTransaction: Transaction = { ...data, id: crypto.randomUUID() };
  return [...transactions, newTransaction];
}

// Сума операцій певного типу (округлення прибирає похибки дробів)
function sumByType(transactions: Transaction[], type: TransactionType): number {
  const sum = transactions
    .filter((t) => t.type === type)
    .reduce((total, t) => total + t.amount, 0);
  return Math.round(sum * 100) / 100;
}

// Звіт: доходи, витрати, баланс і попередження про овердрафт
function generateReport(transactions: Transaction[]): Report {
  const totalIncome = sumByType(transactions, "income");
  const totalExpense = sumByType(transactions, "expense");
  const balance = Math.round((totalIncome - totalExpense) * 100) / 100;

  if (balance < 0) {
    console.warn(`УВАГА! Перевищення ліміту (овердрафт): баланс ${balance} грн`);
  }

  return { totalIncome, totalExpense, balance };
}

// Фільтрація за категорією
function filterByCategory(transactions: Transaction[], category: Category): Transaction[] {
  return transactions.filter((t) => t.category === category);
}

// ===== Тестування =====
let transactions: Transaction[] = [];

transactions = addTransaction(transactions, { amount: 25000, date: "2026-12-01", type: "income", category: "salary" });
transactions = addTransaction(transactions, { amount: 1200, date: "2026-12-03", type: "expense", category: "food" });
transactions = addTransaction(transactions, { amount: 400, date: "2026-12-05", type: "expense", category: "transport" });
transactions = addTransaction(transactions, { amount: 850, date: "2026-12-10", type: "expense", category: "food" });
transactions = addTransaction(transactions, { amount: 1500, date: "2026-12-12", type: "expense", category: "entertainment" });

console.log("Звіт:", generateReport(transactions));
console.log("Операції категорії «food»:", filterByCategory(transactions, "food"));

// Перевірка овердрафту: велика витрата робить баланс від'ємним
console.log("\n--- Після великої витрати ---");
transactions = addTransaction(transactions, { amount: 30000, date: "2026-12-15", type: "expense", category: "other" });
console.log("Звіт:", generateReport(transactions));
