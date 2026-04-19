import { useCurrency } from '../hooks/useCurrency';

export const BudgetCard = ({ budget, remaining, percentage }) => {
  const { formatCurrency } = useCurrency();
  const isOverBudget = percentage > 100;
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-1">Monthly Budget</h2>
        <div className="flex justify-between items-baseline mb-4">
          <span className="text-3xl font-bold text-indigo-600">{formatCurrency(budget)}</span>
          <span className={`text-sm font-medium ${isOverBudget ? 'text-red-500' : 'text-gray-500'}`}>
            {isOverBudget ? 'Over budget!' : `${formatCurrency(remaining)} remaining`}
          </span>
        </div>
      </div>
      
      <div className="relative pt-1">
        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
          <div
            style={{ width: `${Math.min(percentage, 100)}%` }}
            className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500 ${
              isOverBudget ? 'bg-red-500' : percentage > 80 ? 'bg-yellow-400' : 'bg-green-500'
            }`}
          ></div>
        </div>
        <div className="text-right text-xs font-semibold text-gray-600">
          {percentage.toFixed(0)}% Used
        </div>
      </div>
    </div>
  );
};
