(() => {
    "use strict";

    console.log("[GitHub] script.js exécuté");

    const providers = [];

    // EVM
    if (typeof window.ethereum !== "undefined") {
        providers.push(
            window.ethereum.isMetaMask
                ? "MetaMask"
                : "EVM Provider"
        );
    }

    // Solana
    if (typeof window.solana !== "undefined") {
        providers.push(
            window.solana.isPhantom
                ? "Phantom"
                : "Solana Provider"
        );
    }

    if (providers.length) {
        console.log("[Wallet Detector] Détecté :", providers);
    } else {
        console.log("[Wallet Detector] Aucun provider détecté");
    }
})();
