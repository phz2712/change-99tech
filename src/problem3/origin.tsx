// Assume necessary imports here

interface WalletBalance {
  currency: string;
  amount: number;
	// missing blockchain property
}

// there are some keys same as WalletBalance but added formatted we can extend it
interface FormattedWalletBalance {
  currency: string;
  amount: number;
  formatted: string;
}

interface Props extends BoxProps {
	// add specific props here or use BoxProps directly
}
const WalletPage: React.FC<Props> = (props: Props) => {// don't need to use duplicate Props type here
  const { children, ...rest } = props; // children is not used in this component, and Props can be simplified
  const balances = useWalletBalances();
  const prices = usePrices();

	// convert getPriority to object map for better scalability and move to outside component
	const getPriority = (blockchain: any ): number => { // not using any type for blockchain, it can be string
	  switch (blockchain) {
	    case 'Osmosis':
	      return 100
	    case 'Ethereum':
	      return 50
	    case 'Arbitrum':
	      return 30
	    case 'Zilliqa':
	      return 20
	    case 'Neo':
	      return 20
	    default:
	      return -99
	  }
	}

  const sortedBalances = useMemo(() => {
    return balances.filter((balance: WalletBalance) => {
			// getPriority should be called once per balance
		  const balancePriority = getPriority(balance.blockchain);
		  if (lhsPriority > -99) { // should be balancePriority
					// should improve logic here for more simple
		     if (balance.amount <= 0) {
		       return true;
		     }
		  }
		  return false
		}).sort((lhs: WalletBalance, rhs: WalletBalance) => {
			const leftPriority = getPriority(lhs.blockchain);
		  const rightPriority = getPriority(rhs.blockchain);
			// should simplify sorting logic
		  if (leftPriority > rightPriority) {
		    return -1;
		  } else if (rightPriority > leftPriority) {
		    return 1;
		  }
    });
  }, [balances, prices]); // prices is not used in the memo

  const formattedBalances = sortedBalances.map((balance: WalletBalance) => {
    return {
      ...balance,
      formatted: balance.amount.toFixed()
    }
  })

	// should be using formattedBalances here
  const rows = sortedBalances.map((balance: FormattedWalletBalance, index: number) => {
    const usdValue = prices[balance.currency] * balance.amount;
    return (
      <WalletRow 
        className={classes.row}
        key={index} // better to use unique id if available
        amount={balance.amount}
        usdValue={usdValue}
        formattedAmount={balance.formatted}
      />
    )
  })

  return (
    <div {...rest}>
      {rows}
    </div>
  )
}