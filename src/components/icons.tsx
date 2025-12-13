import { cn } from "@/lib/utils";

const IconWrapper = ({ className, children }: { className?: string; children: React.ReactNode }) => (
    <div className={cn("relative inline-block h-12 w-12", className)}>
        {children}
    </div>
);

export const BitcoinIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="btc-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F7931A" />
                    <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
            </defs>
            <path d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" fill="url(#btc-gradient)" />
            <path d="M20.311 18.25C20.803 17.758 21.06 17.07 21.012 16.326C21.042 15.586 20.796 14.887 20.311 14.375C19.46 13.516 18.107 13 16.596 13H14V10H12V13H11V19H12V22H14V19H16.885C18.257 19 19.46 18.75 20.311 18.25ZM14 17V15H16.596C17.476 15 18.156 15.244 18.513 15.6C18.878 15.956 18.999 16.438 18.91 16.92C18.978 17.412 18.846 17.893 18.487 18.24C18.138 18.577 17.518 18.81 16.885 18.81L14 18.809V17Z" fill="white" />
        </svg>
    </IconWrapper>
);

export const EthereumIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="eth-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8A92B2" />
                    <stop offset="100%" stopColor="#627EEA" />
                </linearGradient>
            </defs>
            <path d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" fill="url(#eth-gradient)" />
            <path d="M16.022 4L15.877 5.76L16.022 17.45L23.95 12.6L16.022 4Z" fill="white" fillOpacity="0.6" />
            <path d="M16.022 4L8.1 12.6L16.022 17.45V4Z" fill="white" />
            <path d="M16.022 18.82L8.1 13.97L16.022 28V18.82Z" fill="white" />
            <path d="M16.022 28V18.82L23.95 13.97L16.022 28Z" fill="white" fillOpacity="0.6" />
            <path d="M16.022 17.45L23.95 12.6L16.022 8.77V17.45Z" fill="white" fillOpacity="0.2" />
            <path d="M8.1 12.6L16.022 17.45V8.77L8.1 12.6Z" fill="white" fillOpacity="0.6" />
        </svg>
    </IconWrapper>
);

export const TetherIcon = ({ className }: { className?: string }) => (
    <IconWrapper className={className}>
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="usdt-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#26A17B" />
                    <stop offset="100%" stopColor="#50AF95" />
                </linearGradient>
            </defs>
            <path d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" fill="url(#usdt-gradient)" />
            <path d="M16 23C19.866 23 23 19.866 23 16C23 12.134 19.866 9 16 9C12.134 9 9 12.134 9 16C9 19.866 12.134 23 16 23Z" fill="white" />
            <path d="M17.843 14.545H14.157V12H20V14.545H17.843V20H15.686V14.545H17.843Z" fill="#26A17B" />
        </svg>
    </IconWrapper>
);
