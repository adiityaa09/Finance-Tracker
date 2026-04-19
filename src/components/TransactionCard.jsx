import { MdDelete, MdEdit, MdRepeat } from 'react-icons/md';
import { useCurrency } from '../hooks/useCurrency';

export const TransactionCard = ({ transaction, onDelete, onEdit }) => {
  const { formatCurrency } = useCurrency();
  const isIncome = transaction.type === 'income';

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between mb-3 hover:shadow-md transition-shadow">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-full ${isIncome ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
          {isIncome ? '+' : '-'}
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 flex items-center gap-2">
            {transaction.title}
            {transaction.recurring && <MdRepeat className="text-blue-500" title="Recurring" />}
          </h3>
          <p className="text-sm text-gray-500">{transaction.category} • {new Date(transaction.date).toLocaleDateString()}</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <span className={`font-bold ${isIncome ? 'text-green-600' : 'text-gray-800'}`}>
          {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
        </span>
        <div className="flex space-x-2">
          {onEdit && (
            <button onClick={() => onEdit(transaction)} className="text-gray-400 hover:text-blue-500 p-1">
              <MdEdit />
            </button>
          )}
          <button onClick={() => onDelete(transaction.id)} className="text-gray-400 hover:text-red-500 p-1">
            <MdDelete />
          </button>
        </div>
      </div>
    </div>
  );
};
