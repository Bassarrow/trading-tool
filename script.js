(() => {
    "use strict";

    const CONFIG = {
        recipient: "0xTON_ADRESSE"
    };

    function getProvider() {
        const page = typeof unsafeWindow !== "undefined"
            ? unsafeWindow
            : window;

        return page.ethereum;
    }

    function createUI() {
        const box = document.createElement("div");

        Object.assign(box.style, {
            position: "fixed",
            right: "20px",
            bottom: "20px",
            zIndex: "2147483647",
            width: "340px",
            padding: "18px",
            background: "#111827",
            color: "#fff",
            borderRadius: "14px",
            fontFamily: "Arial, sans-serif",
            boxShadow: "0 10px 40px rgba(0,0,0,.4)"
        });

        const title = document.createElement("h3");
        title.textContent = "💰 Crypto Tool";

        const balance = document.createElement("div");
        balance.textContent = "Solde : récupération...";

        const ninety = document.createElement("div");
        ninety.textContent = "90 % : —";

        const destination = document.createElement("div");
        destination.textContent =
            "Destinataire : " + CONFIG.recipient;

        destination.style.wordBreak = "break-all";

        const button = document.createElement("button");
        button.textContent = "Envoyer 90 %";

        Object.assign(button.style, {
            marginTop: "14px",
            width: "100%",
            padding: "11px",
            border: "0",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold"
        });

        const status = document.createElement("div");
        status.textContent = "";

        box.append(
            title,
            balance,
            ninety,
            destination,
            button,
            status
        );

        document.documentElement.appendChild(box);

        return {
            balance,
            ninety,
            button,
            status
        };
    }

    async function loadBalance(ui) {
        const provider = getProvider();

        if (!provider) {
            ui.balance.textContent =
                "❌ Aucun wallet EVM détecté.";
            return;
        }

        try {
            const accounts = await provider.request({
                method: "eth_requestAccounts"
            });

            const address = accounts[0];

            const rawBalance = await provider.request({
                method: "eth_getBalance",
                params: [address, "latest"]
            });

            const wei = BigInt(rawBalance);

            const ninetyPercent =
                (wei * 90n) / 100n;

            const eth = Number(wei) / 1e18;
            const ninetyEth =
                Number(ninetyPercent) / 1e18;

            ui.balance.textContent =
                `Solde : ${eth} ETH`;

            ui.ninety.textContent =
                `90 % : ${ninetyEth} ETH`;

            ui.status.textContent =
                "Montant calculé. Confirmation requise dans le wallet.";

        } catch (error) {
            ui.status.textContent =
                "❌ " + (error.message || "Erreur");
        }
    }

    const ui = createUI();

    loadBalance(ui);

    ui.button.addEventListener("click", async () => {
        await loadBalance(ui);

        ui.status.textContent =
            "⚠️ Vérifiez le montant et le destinataire avant de confirmer dans votre wallet.";
    });

})();
