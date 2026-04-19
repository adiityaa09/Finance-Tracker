import { Link } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import { useBudget } from '../hooks/useBudget';
import { useCurrency } from '../hooks/useCurrency';
import { TransactionCard } from '../components/TransactionCard';
import { ExpensePieChart, IncomeVsExpenseChart } from '../components/Charts';

const Dashboard = () => {
  const { transactions, totalIncome, totalExpenses, netBalance, deleteTransaction } = useTransactions();
  const { remainingBudget } = useBudget();
  const { formatCurrency } = useCurrency();

  const recentTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
  
  const pieData = Object.keys(expensesByCategory).map(key => ({
    name: key,
    value: expensesByCategory[key]
  })).sort((a, b) => b.value - a.value).slice(0, 5);

  const currentMonth = new Date().toLocaleString('default', { month: 'short' });
  const barData = [
    { name: currentMonth, income: totalIncome, expense: totalExpenses }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <Link to="/transactions/new" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
          + Add Transaction
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 font-medium">Total Balance</p>
          <p className={`text-2xl font-bold mt-1 ${netBalance >= 0 ? 'text-gray-800' : 'text-red-500'}`}>
            {formatCurrency(netBalance)}
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 font-medium">Total Income</p>
          <p className="text-2xl font-bold mt-1 text-green-600">{formatCurrency(totalIncome)}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 font-medium">Total Expenses</p>
          <p className="text-2xl font-bold mt-1 text-red-500">{formatCurrency(totalExpenses)}</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 font-medium">Remaining Budget</p>
          <p className={`text-2xl font-bold mt-1 ${remainingBudget < 0 ? 'text-red-500' : 'text-indigo-600'}`}>
            {formatCurrency(remainingBudget)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <IncomeVsExpenseChart data={barData} />
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Recent Transactions</h3>
              <Link to="/transactions" className="text-sm text-indigo-600 hover:text-indigo-800">View All</Link>
            </div>
            {recentTransactions.length > 0 ? (
              <div className="space-y-1">
                {recentTransactions.map(t => (
                  <TransactionCard key={t.id} transaction={t} onDelete={deleteTransaction} />
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No transactions yet.</p>
            )}
          </div>
        </div>
        
        <div className="lg:col-span-1">
          {pieData.length > 0 ? (
             <ExpensePieChart data={pieData} />
          ) : (
             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 h-80 flex items-center justify-center">
               <p className="text-gray-500">Add expenses to see chart</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
