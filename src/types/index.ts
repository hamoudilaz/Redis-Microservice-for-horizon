export interface BroadcastedToken {
  listToken: boolean;
  tokenMint: string;
  tokenBalance: number;
  usdValue: number;
  logoURI: string;
  symbol: string;
  removed?: boolean;
}
