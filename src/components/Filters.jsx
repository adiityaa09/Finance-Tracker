export const Filters = ({ filterCategory, setFilterCategory, filterType, setFilterType, sortOption, setSortOption }) => {
  const categories = ['All', 'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions'];

  return (
    <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
      <div>
        <label className="block text-xs text-gray-500 uppercase font-semibold mb-1">Type</label>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="w-32 border border-gray-300 rounded-md text-sm py-1.5 focus:ring-indigo-500 focus:border-indigo-500">
          <option value="All">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div>
        <label className="block text-xs text-gray-500 uppercase font-semibold mb-1">Category</label>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="w-40 border border-gray-300 rounded-md text-sm py-1.5 focus:ring-indigo-500 focus:border-indigo-500">
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-xs text-gray-500 uppercase font-semibold mb-1">Sort By</label>
        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} className="w-48 border border-gray-300 rounded-md text-sm py-1.5 focus:ring-indigo-500 focus:border-indigo-500">
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-high">Amount: High to Low</option>
          <option value="amount-low">Amount: Low to High</option>
        </select>
      </div>
    </div>
  );
};
