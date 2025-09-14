'use client';

import { OnchainKitProvider } from '@coinbase/onchainkit';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <OnchainKitProvider
      apiKey={process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY || 'demo-key'}
      chain={{
        id: 8453,
        name: 'Base',
        nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
        rpcUrls: {
          default: { http: ['https://mainnet.base.org'] },
        },
        blockExplorers: {
          default: { name: 'Basescan', url: 'https://basescan.org' },
        },
      } as any}
    >
      {children}
    </OnchainKitProvider>
  );
}
