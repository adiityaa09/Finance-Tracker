import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { useTransactions } from './useTransactions';

export const useBudget = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useBudget must be used within a FinanceProvider');
  }

  const { budget, setBudget } = context;
  const { totalExpenses } = useTransactions();

  const monthlyBudget = budget.monthlyBudget;
  const remainingBudget = monthlyBudget - totalExpenses;
  const percentageUsed = monthlyBudget > 0 ? (totalExpenses / monthlyBudget) * 100 : 0;

  return {
    monthlyBudget,
    setBudget,
    remainingBudget,
    percentageUsed
  };
};
