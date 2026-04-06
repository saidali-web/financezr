// =============================================
//  FinVault — Mock Transaction Data
//  js/data.js
// =============================================

const CATEGORY_COLORS = {
  Food:          '#e76f51',
  Transport:     '#2a9d8f',
  Shopping:      '#e9c46a',
  Entertainment: '#f4a261',
  Healthcare:    '#e63946',
  Utilities:     '#457b9d',
  Salary:        '#4ade80',
  Freelance:     '#38bdf8',
  Investment:    '#a78bfa',
  Other:         '#94a3b8',
};

let transactions = [
  { id: 1,  date: '2024-01-05', desc: 'Salary Deposit',      cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 2,  date: '2024-01-08', desc: 'Grocery Store',        cat: 'Food',          type: 'expense', amount: 180  },
  { id: 3,  date: '2024-01-12', desc: 'Netflix Subscription', cat: 'Entertainment', type: 'expense', amount: 18   },
  { id: 4,  date: '2024-01-15', desc: 'Electric Bill',        cat: 'Utilities',     type: 'expense', amount: 95   },
  { id: 5,  date: '2024-01-20', desc: 'Freelance Project',    cat: 'Freelance',     type: 'income',  amount: 1200 },
  { id: 6,  date: '2024-01-25', desc: 'Uber Ride',            cat: 'Transport',     type: 'expense', amount: 32   },
  { id: 7,  date: '2024-01-28', desc: 'Pharmacy',             cat: 'Healthcare',    type: 'expense', amount: 55   },
  { id: 8,  date: '2024-02-01', desc: 'Salary Deposit',       cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 9,  date: '2024-02-05', desc: 'Restaurant Dinner',    cat: 'Food',          type: 'expense', amount: 75   },
  { id: 10, date: '2024-02-10', desc: 'Amazon Shopping',      cat: 'Shopping',      type: 'expense', amount: 240  },
  { id: 11, date: '2024-02-14', desc: 'Gym Membership',       cat: 'Healthcare',    type: 'expense', amount: 45   },
  { id: 12, date: '2024-02-18', desc: 'Stock Dividend',       cat: 'Investment',    type: 'income',  amount: 320  },
  { id: 13, date: '2024-02-22', desc: 'Internet Bill',        cat: 'Utilities',     type: 'expense', amount: 60   },
  { id: 14, date: '2024-02-26', desc: 'Bus Pass',             cat: 'Transport',     type: 'expense', amount: 28   },
  { id: 15, date: '2024-03-01', desc: 'Salary Deposit',       cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 16, date: '2024-03-07', desc: 'Grocery Store',        cat: 'Food',          type: 'expense', amount: 210  },
  { id: 17, date: '2024-03-12', desc: 'Clothing Purchase',    cat: 'Shopping',      type: 'expense', amount: 175  },
  { id: 18, date: '2024-03-15', desc: 'Doctor Visit',         cat: 'Healthcare',    type: 'expense', amount: 90   },
  { id: 19, date: '2024-03-20', desc: 'Freelance Project',    cat: 'Freelance',     type: 'income',  amount: 800  },
  { id: 20, date: '2024-03-25', desc: 'Spotify Premium',      cat: 'Entertainment', type: 'expense', amount: 10   },
  { id: 21, date: '2024-03-28', desc: 'Water Bill',           cat: 'Utilities',     type: 'expense', amount: 35   },
  { id: 22, date: '2024-04-01', desc: 'Salary Deposit',       cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 23, date: '2024-04-08', desc: 'Fuel',                 cat: 'Transport',     type: 'expense', amount: 55   },
  { id: 24, date: '2024-04-12', desc: 'Online Course',        cat: 'Entertainment', type: 'expense', amount: 120  },
  { id: 25, date: '2024-04-18', desc: 'Restaurant',           cat: 'Food',          type: 'expense', amount: 90   },
  { id: 26, date: '2024-04-22', desc: 'Stock Dividend',       cat: 'Investment',    type: 'income',  amount: 280  },
  { id: 27, date: '2024-04-28', desc: 'Phone Bill',           cat: 'Utilities',     type: 'expense', amount: 50   },
  { id: 28, date: '2024-04-30', desc: 'Bookstore',            cat: 'Shopping',      type: 'expense', amount: 45   },
  { id: 29, date: '2024-05-01', desc: 'Salary Deposit',       cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 30, date: '2024-05-06', desc: 'Grocery Store',        cat: 'Food',          type: 'expense', amount: 195  },
  { id: 31, date: '2024-05-11', desc: 'Freelance Project',    cat: 'Freelance',     type: 'income',  amount: 1500 },
  { id: 32, date: '2024-05-16', desc: 'Gadget Purchase',      cat: 'Shopping',      type: 'expense', amount: 380  },
  { id: 33, date: '2024-05-21', desc: 'Cinema Tickets',       cat: 'Entertainment', type: 'expense', amount: 35   },
  { id: 34, date: '2024-05-26', desc: 'Gas Bill',             cat: 'Utilities',     type: 'expense', amount: 40   },
  { id: 35, date: '2024-06-01', desc: 'Salary Deposit',       cat: 'Salary',        type: 'income',  amount: 5200 },
  { id: 36, date: '2024-06-07', desc: 'Restaurant',           cat: 'Food',          type: 'expense', amount: 110  },
  { id: 37, date: '2024-06-13', desc: 'Electronics',          cat: 'Shopping',      type: 'expense', amount: 420  },
  { id: 38, date: '2024-06-18', desc: 'Health Insurance',     cat: 'Healthcare',    type: 'expense', amount: 120  },
  { id: 39, date: '2024-06-22', desc: 'Stock Dividend',       cat: 'Investment',    type: 'income',  amount: 410  },
  { id: 40, date: '2024-06-27', desc: 'Electric Bill',        cat: 'Utilities',     type: 'expense', amount: 88   },
];

let nextId = 41;
