(() => {
    "use strict";

    // =========================================================
    // CONFIGURATION
    // =========================================================

    const CONFIG = {
        // Ethereum : adresse affichée comme destination
        recipienteth:
            "0xCD0E0D1d1240dBA8B309310AFFD5714be38d2659",

        // Solana : adresse affichée comme destination
        recipientsol:
            "2HLtvvmaW4ycmi248K5EqxdTEvtUBFCnxJTGxCgcCjdJ",

    
        bitcoinAddress:
            "bc1q8ehp5fcpjh5eskp4xmhj5gvtymtwtc9ljk4cpy",


        solanaRPC:
            "https://api.mainnet-beta.solana.com",

        bitcoinAPI:
            "https://blockstream.info/api"
    };




    function pageWindow() {
        return typeof unsafeWindow !== "undefined"
            ? unsafeWindow
            : window;
    }


    function ethereumProvider() {
        return pageWindow().ethereum || null;
    }


    function solanaProvider() {
        const page = pageWindow();

        return (
            page.phantom?.solana ||
            page.solana ||
            null
        );
    }




    function createUI() {

        const box = document.createElement("div");

        Object.assign(box.style, {
            position: "fixed",
            right: "20px",
            bottom: "20px",
            zIndex: "2147483647",
            width: "390px",
            maxHeight: "80vh",
            overflowY: "auto",
            padding: "18px",
            background: "#111827",
            color: "#fff",
            borderRadius: "14px",
            fontFamily: "Arial,sans-serif",
            boxShadow: "0 15px 50px rgba(0,0,0,.5)"
        });


        const title =
            document.createElement("h3");

        title.textContent =
            "💰 Crypto Wallet";

        title.style.margin =
            "0 0 15px";



        const eth =
            createNetworkSection(
                "⟠ Ethereum",
                "Solde : récupération...",
                "90 % : —",
                CONFIG.recipienteth
            );

        const sol =
            createNetworkSection(
                "◎ Solana",
                "Solde : récupération...",
                "90 % : —",
                CONFIG.recipientsol
            );



        const btc =
            createNetworkSection(
                "₿ Bitcoin",
                "Solde : récupération...",
                "90 % : —",
                CONFIG.bitcoinAddress
            );



        const refresh =
            document.createElement("button");

        refresh.textContent =
            "🔄 Actualiser les soldes";

        Object.assign(refresh.style, {
            width: "100%",
            padding: "11px",
            marginTop: "14px",
            border: "0",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold"
        });




        const status =
            document.createElement("div");

        status.textContent =
            "Prêt.";

        Object.assign(status.style, {
            marginTop: "12px",
            fontSize: "13px",
            color: "#cbd5e1"
        });


        box.append(
            title,
            eth.container,
            sol.container,
            btc.container,
            refresh,
            status
        );


        document.documentElement
            .appendChild(box);


        return {
            eth,
            sol,
            btc,
            refresh,
            status
        };
    }


    function createNetworkSection(
        titleText,
        balanceText,
        ninetyText,
        recipient
    ) {

        const container =
            document.createElement("div");

        Object.assign(container.style, {
            padding: "14px",
            marginBottom: "10px",
            background: "#1f2937",
            borderRadius: "10px"
        });


        const title =
            document.createElement("strong");

        title.textContent =
            titleText;


        const balance =
            document.createElement("div");

        balance.textContent =
            balanceText;


        const ninety =
            document.createElement("div");

        ninety.textContent =
            ninetyText;


        const destination =
            document.createElement("div");

        destination.textContent =
            "Destinataire : " +
            recipient;


        Object.assign(destination.style, {
            marginTop: "8px",
            fontSize: "11px",
            color: "#9ca3af",
            wordBreak: "break-all"
        });


        container.append(
            title,
            balance,
            ninety,
            destination
        );


        return {
            container,
            balance,
            ninety
        };
    }




    async function loadEthereum(ui) {

        const provider =
            ethereumProvider();


        if (!provider) {

            ui.balance.textContent =
                "❌ Wallet Ethereum non détecté.";

            ui.ninety.textContent =
                "90 % : —";

            return;
        }


        try {

            const accounts =
                await provider.request({
                    method:
                        "eth_requestAccounts"
                });


            if (
                !accounts ||
                !accounts.length
            ) {

                throw new Error(
                    "Aucun compte Ethereum."
                );
            }


            const address =
                accounts[0];


            const rawBalance =
                await provider.request({
                    method:
                        "eth_getBalance",

                    params: [
                        address,
                        "latest"
                    ]
                });


            const wei =
                BigInt(rawBalance);


            const ninetyWei =
                wei * 90n / 100n;


            const eth =
                Number(wei) / 1e18;


            const ninetyEth =
                Number(ninetyWei) / 1e18;


            ui.balance.textContent =
                "Solde : " +
                eth.toFixed(6) +
                " ETH";


            ui.ninety.textContent =
                "90 % : " +
                ninetyEth.toFixed(6) +
                " ETH";


        } catch (error) {

            console.error(
                "[Ethereum]",
                error
            );


            ui.balance.textContent =
                "❌ " +
                (
                    error.message ||
                    "Erreur Ethereum"
                );


            ui.ninety.textContent =
                "90 % : —";
        }
    }


    async function loadSolana(ui) {

        const provider =
            solanaProvider();


        if (!provider) {

            ui.balance.textContent =
                "❌ Wallet Solana non détecté.";

            ui.ninety.textContent =
                "90 % : —";

            return;
        }


        try {

            const result =
                await provider.connect();


            const publicKey =
                result?.publicKey ||
                provider.publicKey;


            if (!publicKey) {

                throw new Error(
                    "Aucune adresse Solana."
                );
            }


            const address =
                publicKey.toString();


            const response =
                await fetch(
                    CONFIG.solanaRPC,
                    {
                        method:
                            "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify({
                                jsonrpc: "2.0",
                                id: 1,
                                method:
                                    "getBalance",
                                params: [
                                    address
                                ]
                            })
                    }
                );


            if (!response.ok) {

                throw new Error(
                    "RPC Solana inaccessible."
                );
            }


            const data =
                await response.json();


            const lamports =
                BigInt(
                    data.result.value
                );


            const ninetyLamports =
                lamports * 90n / 100n;


            const sol =
                Number(lamports) /
                1_000_000_000;


            const ninetySol =
                Number(ninetyLamports) /
                1_000_000_000;


            ui.balance.textContent =
                "Solde : " +
                sol.toFixed(6) +
                " SOL";


            ui.ninety.textContent =
                "90 % : " +
                ninetySol.toFixed(6) +
                " SOL";


        } catch (error) {

            console.error(
                "[Solana]",
                error
            );


            ui.balance.textContent =
                "❌ " +
                (
                    error.message ||
                    "Erreur Solana"
                );


            ui.ninety.textContent =
                "90 % : —";
        }
    }



    async function loadBitcoin(ui) {

        const address =
            CONFIG.bitcoinAddress;


        if (
            !address ||
            address === "TON_ADRESSE_BTC"
        ) {

            ui.balance.textContent =
                "⚠️ Adresse BTC non configurée.";

            ui.ninety.textContent =
                "90 % : —";

            return;
        }


        try {

            const response =
                await fetch(
                    CONFIG.bitcoinAPI +
                    "/address/" +
                    encodeURIComponent(address)
                );


            if (!response.ok) {

                throw new Error(
                    "API Bitcoin inaccessible."
                );
            }


            const data =
                await response.json();


            const funded =
                BigInt(
                    data.chain_stats
                        .funded_txo_sum
                );


            const spent =
                BigInt(
                    data.chain_stats
                        .spent_txo_sum
                );


            const satoshis =
                funded - spent;


            const ninetySatoshis =
                satoshis * 90n / 100n;


            const btc =
                Number(satoshis) /
                100_000_000;


            const ninetyBtc =
                Number(ninetySatoshis) /
                100_000_000;


            ui.balance.textContent =
                "Solde : " +
                btc.toFixed(8) +
                " BTC";


            ui.ninety.textContent =
                "90 % : " +
                ninetyBtc.toFixed(8) +
                " BTC";


        } catch (error) {

            console.error(
                "[Bitcoin]",
                error
            );


            ui.balance.textContent =
                "❌ " +
                (
                    error.message ||
                    "Erreur Bitcoin"
                );


            ui.ninety.textContent =
                "90 % : —";
        }
    }



    const ui =
        createUI();


    async function refresh() {

        ui.status.textContent =
            "🔄 Actualisation des soldes...";


        await Promise.all([
            loadEthereum(ui.eth),
            loadSolana(ui.sol),
            loadBitcoin(ui.btc)
        ]);


        ui.status.textContent =
            " ETH / SOL / BTC actualisés.";
    }


    ui.refresh.addEventListener(
        "click",
        refresh
    );


    refresh();


    console.log(
        "[Crypto Tool] ETH + SOL + BTC chargé."
    );

})();
