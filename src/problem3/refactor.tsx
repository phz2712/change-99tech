type Blockchain = 'Osmosis' | 'Ethereum' | 'Arbitrum' | 'Zilliqa' | 'Neo';

interface WalletBalance {
  currency: string;
  amount: number;
	blockchain: Blockchain;
}
interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

const PRIORITY_MAP: Record<Blockchain, number> = {
	Osmosis: 100,
	Ethereum: 50,
	Arbitrum: 30,
	Zilliqa: 20,
	Neo: 20
}

const PRIORITY_DEFAULT = -99;

const getPriority = (blockchain: Blockchain): number => {
	return PRIORITY_MAP[blockchain] ?? PRIORITY_DEFAULT;
}

const useFormattedWalletBalances = (balances: WalletBalance[]): FormattedWalletBalance[] => {
	return useMemo(() => {
		return balances.filter((balance: WalletBalance) => {
			const balancePriority = getPriority(balance.blockchain);
			return balancePriority > PRIORITY_DEFAULT && balance.amount > 0;
		}).sort((lhs: WalletBalance, rhs: WalletBalance) => {
			const leftPriority = getPriority(lhs.blockchain);
			const rightPriority = getPriority(rhs.blockchain);
			// Simplified sorting logic and combined with amount sorting
			return rightPriority - leftPriority || rhs.amount - lhs.amount;
		}).map((balance: WalletBalance) => ({
			...balance,
			formatted: balance.amount.toFixed()
		}));
	}, [balances]);
}

const WalletPage: React.FC<BoxProps> = (props) => {
  const balances = useWalletBalances();
  const prices = usePrices();

	const formattedBalances = useFormattedWalletBalances(balances);

  const rows = formattedBalances.map((balance) => {
    const usdValue = prices[balance.currency] * balance.amount;
    return (
      <WalletRow 
        className={classes.row}
        key={`${balance.blockchain}-${balance.currency}`}
        amount={balance.amount}
        usdValue={usdValue}
        formattedAmount={balance.formatted}
      />
    )
  });

  return (
    <div {...props}>
      {rows}
    </div>
  )
}