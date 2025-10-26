
import React from 'react';
import { Expense, Category } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import Insights from './components/Insights';

const App: React.FC = () => {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('expenses', []);

  const addExpense = (expense: Omit<Expense, 'id' | 'date'>) => {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setExpenses(prevExpenses => [newExpense, ...prevExpenses]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prevExpenses => prevExpenses.filter(expense => expense.id !== id));
  };

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200">
      <div className="container mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
        <Header />
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-8">
            <ExpenseForm onAddExpense={addExpense} />
            <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
          </div>
          <div className="space-y-8">
             <div className="lg:sticky lg:top-8 space-y-8">
                <Summary expenses={expenses} />
                <Insights expenses={expenses} />
             </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
