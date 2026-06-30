export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validateRegisterForm = ({ name, email, password }) => {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!email || !isValidEmail(email)) errors.email = 'Enter a valid email address';
  if (!password || password.length < 6) errors.password = 'Password must be at least 6 characters';
  return errors;
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  if (!email || !isValidEmail(email)) errors.email = 'Enter a valid email address';
  if (!password) errors.password = 'Password is required';
  return errors;
};

export const validateTransactionForm = ({ description, amount, categoryId, transactionDate }) => {
  const errors = {};
  if (!description || description.trim().length === 0) errors.description = 'Description is required';
  if (!amount || Number(amount) <= 0) errors.amount = 'Enter an amount greater than 0';
  if (!categoryId) errors.categoryId = 'Select a category';
  if (!transactionDate) errors.transactionDate = 'Select a date';
  return errors;
};

export const fmtCurrency = (n) => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
