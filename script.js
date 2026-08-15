// ==UserScript==
// @name         Crypto Send Tool
// @version      1.0
// @match        *://*/*
// ==/UserScript==

(() => {
    'use strict';

    const TO = '0xTON_ADRESSE_ICI';

    const box = document.createElement('div');

    box.innerHTML = `
        <div style="display:flex;gap:8px;align-items:center">
            <input id="cryptoAmount"
                   type="text"
                   placeholder="Montant en ETH"
                   style="padding:8px;width:140px">

            <button id="cryptoSend"
                    style="padding:8px 14px;cursor:pointer">
                Envoyer
            </button>
        </div>
    `;

    Object.assign(box.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: '999999',
        background: '#111',
        color: '#fff',
        padding: '12px',
        borderRadius: '8px'
    });

    document.body.appendChild(box);

    document
        .getElementById('cryptoSend')
        .addEventListener('click', async () => {

            try {
                if (!window.ethereum) {
                    alert('Aucun wallet EVM détecté.');
                    return;
                }

                const amount = document
                    .getElementById('cryptoAmount')
                    .value
                    .trim();

                if (!amount || !/^\d+(\.\d+)?$/.test(amount)) {
                    alert('Montant invalide.');
                    return;
                }

                const accounts = await window.ethereum.request({
                    method: 'eth_requestAccounts'
                });

                const from = accounts[0];

                const value = BigInt(
                    Math.round(Number(amount) * 1e18)
                ).toString(16);

                const txHash = await window.ethereum.request({
                    method: 'eth_sendTransaction',
                    params: [{
                        from,
                        to: TO,
                        value: '0x' + value
                    }]
                });

                console.log('[Crypto Tool] Transaction:', txHash);

                alert(`Transaction envoyée : ${txHash}`);

            } catch (error) {
                console.error('[Crypto Tool]', error);
                alert(error?.message || 'Transaction annulée.');
            }
        });
})();
