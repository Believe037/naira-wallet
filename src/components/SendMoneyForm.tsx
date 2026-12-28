import { useState } from 'react';
import { formatNaira } from '../utils/money';

const SendMoneyForm = ({ balanceInKobo }: { balanceInKobo: number }) => {
  const [bank, setBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [narration, setNarration] = useState('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [step, setStep] = useState<'form' | 'confirm'>('form');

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
  const amountInKobo = Math.round(naira * 100);

  if (amount === '') {
    amountError = 'Please enter an amount';
  } else if (Number.isNaN(naira) || naira <= 0) {
    amountError = 'Amount must be a valid number';
  } else if (amountInKobo > balanceInKobo) {
    amountError = 'Insufficient balance';
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    if (bankError !== '' || accountNumberError !== '' || amountError !== '') {
      return;
    }

    setStep('confirm');
  };

  if (step === 'confirm') {
    return (
      <div className="send-money-form">
        <h2>Confirm transfer</h2>
        <p>
          You're about to send {formatNaira(amountInKobo)} to {accountNumber} at{' '}
          {bank}.
        </p>
        {narration !== '' && <p>Narration: {narration}</p>}
        <button type="button" onClick={() => setStep('form')}>
          Edit
        </button>
        <button type="button">Confirm &amp; Send</button>
      </div>
    );
  }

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
          <option value="Access Bank">Access Bank</option>
          <option value="First Bank">First Bank</option>
          <option value="GTBank">GTBank</option>
          <option value="Moniepoint">Moniepoint</option>
          <option value="OPay">OPay</option>
          <option value="UBA">UBA</option>
          <option value="Zenith Bank">Zenith Bank</option>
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
        {submitted && amountError !== '' && (
          <p className="field__error">{amountError}</p>
        )}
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
