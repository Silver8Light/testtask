export interface BankAccount {
  id: string
  letter: string
  name: string
  masked: string
  type: 'wire' | 'plaid'
}

export interface Transfer {
  id: string
  date: string
  time: string
  type: 'Deposit' | 'Withdrawal'
  method: 'ACH' | 'Wire'
  account: string
  amount: number
  status: 'Pending' | 'Completed' | 'Rejected'
}

export const useMockData = () => {
  const wireAccounts: BankAccount[] = [
    { id: 'w1', letter: 'B', name: 'BMO Harris Bank', masked: '****6222', type: 'wire' },
  ]

  const plaidAccounts: BankAccount[] = [
    { id: 'p1', letter: 'B', name: 'Bank of America', masked: '****3456', type: 'plaid' },
    { id: 'p2', letter: 'C', name: 'Chase', masked: '****1122', type: 'plaid' },
  ]

  const transfers: Transfer[] = [
    { id: 't1', date: 'Nov 4, 2025', time: '12:15 PM', type: 'Deposit', method: 'ACH', account: '****3456', amount: 40000.00, status: 'Pending' },
    { id: 't2', date: 'Nov 3, 2025', time: '4:16 PM', type: 'Withdrawal', method: 'Wire', account: '****6222', amount: -8888.08, status: 'Completed' },
    { id: 't3', date: 'Nov 3, 2025', time: '3:23 PM', type: 'Withdrawal', method: 'Wire', account: '****6222', amount: -8888.08, status: 'Rejected' },
    { id: 't4', date: 'Nov 2, 2025', time: '10:00 AM', type: 'Deposit', method: 'Wire', account: '****6222', amount: 15000.00, status: 'Completed' },
    { id: 't5', date: 'Nov 1, 2025', time: '9:30 AM', type: 'Deposit', method: 'ACH', account: '****3456', amount: 5000.00, status: 'Completed' },
    { id: 't6', date: 'Oct 31, 2025', time: '2:45 PM', type: 'Withdrawal', method: 'ACH', account: '****1122', amount: -2500.00, status: 'Pending' },
  ]

  const chartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8', 'Week 9', 'Week 10', 'Week 11', 'Week 12'],
    values: [24000, 13000, 25000, 20000, 22000, 26000, 8000, 26000, 26000, 18000, 27000, 29000],
  }

  return { wireAccounts, plaidAccounts, transfers, chartData }
}
