import { useState } from 'react';

const SendMoneyForm = ({ balanceInKobo }: { balanceInKobo: number }) => {
  const [bank, setBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [narration, setNarration] = useState('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  let bankError = '';
  if (bank === '') {
    bankError = 'Please select a bank';
  }

  let accountNumberError = '';
  if (accountNumber.length !== 10) {
    accountNumberError = 'Account number must be 10 digits';
  }

  let amountError = '';
  const naira = Number(amount);

  if (amount === '') {
    amountError = 'Please enter an amount';
  } else if (Number.isNaN(naira)  || naira <= 0) {
    amountError = 'Amount must be a valid number';
  } else if (Math.round(naira * 100) > balanceInKobo) {
    amountError = 'Insufficient balance';
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    if (bankError !== '' || accountNumberError !== '' || amountError !== '') {
      return;
    }

    const amountInKobo = Math.round(naira * 100);
    console.log('Send Money Form Submitted:', {
      bank,
      accountNumber,
      amountInKobo,
      narration,
    });
  };

  return (
    <form className="send-money-form" onSubmit={handleSubmit}>
      <h2>Send Money</h2>
      <p>Fill in the details below to send money.</p>

      <div className="field">
        <label htmlFor="bank">Bank</label>
        <select
          id="bank"
          name="bank"
          value={bank}
          onChange={(e) => setBank(e.target.value)}
        >
          <option value="">Select a bank</option>
          <option value="access">Access Bank</option>
          <option value="first">First Bank</option>
          <option value="gtbank">GTBank</option>
          <option value="moniepoint">Moniepoint</option>
          <option value="opay">OPay</option>
          <option value="uba">UBA</option>
          <option value="zenith">Zenith Bank</option>
        </select>

        {submitted && bankError !== '' && (
          <p className="field__error">{bankError}</p>
        )}
      </div>
      <div className="field">
        <label htmlFor="account">Account Number</label>
        <input
          type="text"
          id="account"
          inputMode="numeric"
          maxLength={10}
          placeholder="Account number: 0123456789"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
        />
        {submitted && accountNumberError !== '' && (
          <p className="field__error">{accountNumberError}</p>
        )}
      </div>
      <div className="field">
        <label htmlFor="amount">Amount (₦)</label>
        <input
          type="text"
          id="amount"
          inputMode="decimal"
          placeholder="Amount: e.g. 5,000.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value.replace(/,/g, ''))}
        />
        {submitted && amountError !== '' && (<p className="field__error">{amountError}</p>)}
      </div>
      <div className="field">
        <label htmlFor="narration">Narration</label>
        <input
          type="text"
          id="narration"
          placeholder="Narration: e.g. Rent (optional)"
          value={narration}
          onChange={(e) => setNarration(e.target.value)}
        />
      </div>
      <button type="submit">Send</button>
    </form>
  );
};

export default SendMoneyForm;
