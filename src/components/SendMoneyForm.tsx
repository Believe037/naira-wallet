import { useState } from 'react';

const SendMoneyForm = () => {
  const [bank, setBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [narration, setNarration] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const amountInKobo = Math.round(parseFloat(amount) * 100); // Convert Naira to Kobo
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
          <option value="">Select Bank</option>
          <option value="access">Access Bank</option>
          <option value="first">First Bank</option>
          <option value="gtbank">GTBank</option>
          <option value="moniepoint">Moniepoint</option>
          <option value="opay">OPay</option>
          <option value="uba">UBA</option>
          <option value="zenith">Zenith Bank</option>
        </select>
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
          onChange={(e) => setAccountNumber(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="amount">Amount (₦)</label>
        <input
          type="text"
          id="amount"
          inputMode="decimal"
          placeholder="Amount: e.g. 5,000.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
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
