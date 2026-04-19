import { useState } from 'react';
import { useBudget } from '../hooks/useBudget';
import { BudgetCard } from '../components/BudgetCard';
import { useCurrency } from '../hooks/useCurrency';

const Budget = () => {
  const { monthlyBudget, setBudget, remainingBudget, percentageUsed } = useBudget();
  const { formatCurrency } = useCurrency();
  const [newBudget, setNewBudget] = useState(monthlyBudget || '');

  const handleSave = (e) => {
    e.preventDefault();
    setBudget({ monthlyBudget: Number(newBudget) });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Budget Tracker</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Set Monthly Budget</h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Budget Amount (₹)</label>
              <input
                type="number"
                value={newBudget}
                onChange={(e) => setNewBudget(e.target.value)}
                placeholder="0.00"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                required
                min="0"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
            >
              Save Budget
            </button>
          </form>
          <p className="mt-4 text-sm text-gray-500">
            Currently tracking against a budget of <span className="font-semibold text-gray-700">{formatCurrency(monthlyBudget)}</span>.
          </p>
        </div>

        <div>
           <BudgetCard 
             budget={monthlyBudget} 
             remaining={remainingBudget} 
             percentage={percentageUsed} 
           />
        </div>
      </div>
    </div>
  );
};
export default Budget;
