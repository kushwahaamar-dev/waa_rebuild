import { http, createConfig } from "wagmi";
import { base } from "wagmi/chains";
import { coinbaseWallet, injected } from "wagmi/connectors";

export { WAA_MEMBERSHIP_CONTRACT } from "@/lib/membership";

export const wagmiConfig = createConfig({
    chains: [base],
    connectors: [
        injected({ shimDisconnect: true }),
        coinbaseWallet({ appName: "WAA Merch", appLogoUrl: "https://waatech.xyz/images/logo.png" }),
    ],
    transports: { [base.id]: http() },
    ssr: true,
});
