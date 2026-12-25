export type SendMoneyValues = {
  bank: string;
  accountNumber: string;
  amount: string;
  narration: string;
};

export type SendMoneyErrors = Partial<Record<keyof SendMoneyValues, string>>;

export function validateSendMoney(
  values: SendMoneyValues,
  balanceInKobo: number,
): SendMoneyErrors {
  const errors: SendMoneyErrors = {};

  // 1. Bank: if empty → errors.bank = '...'

  // 2. Account number: if not exactly 10 digits → errors.accountNumber = '...'
  //    Hint: /^\d{10}$/.test(values.accountNumber)

  // 3. Amount (check in this order, and stop at the first problem):
  //    - convert: const naira = Number(values.amount)
  //    - not a number, or <= 0 → 'Enter a valid amount'
  //    - more than 2 decimal places → hint: /^\d+(\.\d{1,2})?$/.test(values.amount)
  //    - Math.round(naira * 100) > balanceInKobo → 'Insufficient balance'

  // 4. Narration: longer than 50 characters → errors.narration = '...'

  return errors;
}
