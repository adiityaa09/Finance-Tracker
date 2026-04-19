import { useTransactions } from '../hooks/useTransactions';
import { ExpensePieChart, IncomeVsExpenseChart } from '../components/Charts';

const Analytics = () => {
  const { transactions } = useTransactions();

  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
  
  const pieData = Object.keys(expensesByCategory).map(key => ({
    name: key,
    value: expensesByCategory[key]
  })).sort((a, b) => b.value - a.value);

  const monthlyDataMap = transactions.reduce((acc, curr) => {
    const month = new Date(curr.date).toLocaleString('default', { month: 'short', year: 'numeric' });
    if (!acc[month]) acc[month] = { name: month, income: 0, expense: 0 };
    acc[month][curr.type] += curr.amount;
    return acc;
  }, {});

  const sortedBarData = Object.values(monthlyDataMap).sort((a, b) => new Date(a.name) - new Date(b.name));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Financial Analytics</h1>

      {transactions.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-[500px]">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Expenses Breakdown</h2>
            <div className="flex-1 w-full h-full pb-4">
              <ExpensePieChart data={pieData} />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-[500px]">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Income vs Expense Trend</h2>
            <div className="flex-1 w-full h-full pb-4">
              <IncomeVsExpenseChart data={sortedBarData} />
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-12 rounded-xl text-center shadow-sm border border-gray-100">
           <h3 className="text-lg font-medium text-gray-800">No data to analyze</h3>
           <p className="text-gray-500 mt-2">Add some transactions to see your financial analytics here.</p>
        </div>
      )}
    </div>
  );
};
export default Analytics;
