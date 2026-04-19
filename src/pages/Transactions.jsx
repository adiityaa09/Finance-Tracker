import { useState, useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { useDebounce } from '../hooks/useDebounce';
import { TransactionCard } from '../components/TransactionCard';
import { SearchBar } from '../components/SearchBar';
import { Filters } from '../components/Filters';
import { Link } from 'react-router-dom';

const Transactions = () => {
  const { transactions, deleteTransaction } = useTransactions();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortOption, setSortOption] = useState('date-desc');

  const debouncedSearch = useDebounce(searchQuery, 300);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
                            (t.notes && t.notes.toLowerCase().includes(debouncedSearch.toLowerCase()));
      const matchesType = filterType === 'All' || t.type === filterType;
      const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
      
      return matchesSearch && matchesType && matchesCategory;
    }).sort((a, b) => {
      if (sortOption === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (sortOption === 'date-asc') return new Date(a.date) - new Date(b.date);
      if (sortOption === 'amount-high') return b.amount - a.amount;
      if (sortOption === 'amount-low') return a.amount - b.amount;
      return 0;
    });
  }, [transactions, debouncedSearch, filterType, filterCategory, sortOption]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Transactions</h1>
        <Link to="/transactions/new" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
          + Add Transaction
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <Filters 
          filterType={filterType} setFilterType={setFilterType}
          filterCategory={filterCategory} setFilterCategory={setFilterCategory}
          sortOption={sortOption} setSortOption={setSortOption}
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 min-h-[50vh]">
        {filteredTransactions.length > 0 ? (
          <div className="space-y-2">
            {filteredTransactions.map(t => (
              <TransactionCard key={t.id} transaction={t} onDelete={deleteTransaction} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 py-12">
            <p className="text-lg">No transactions found.</p>
            <p className="text-sm mt-1">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default Transactions;
