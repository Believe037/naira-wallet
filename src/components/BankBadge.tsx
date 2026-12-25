
type BankBadgeProps = {
    bankName: string;
    isVerified?: boolean;
}

const BankBadge = ({ bankName, isVerified = false }: BankBadgeProps) => {
    return (
        <div className="bank-badge">
            <span className="bank-name">{bankName}</span>
            {isVerified && <span className="verified">✔ Verified</span>}
        </div>
    );
};

export default BankBadge;