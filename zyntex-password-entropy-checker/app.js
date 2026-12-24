const CHAR_POOLS = [
    { name: "lower",  regex: /[a-z]/,          size: 26 },
    { name: "upper",  regex: /[A-Z]/,          size: 26 },
    { name: "digit",  regex: /[0-9]/,          size: 10 },
    { name: "symbol", regex: /[^a-zA-Z0-9\s]/, size: 32 },
];

function main() {
    const password_entry = document.querySelector(".password-entry");
    const track = document.querySelector(".track");
    const fill = document.querySelector(".fill");
    const strengthLabel = document.querySelector(".strength-label");
    if (!password_entry || !track || !fill || !strengthLabel) return;

    password_entry.addEventListener('input', () => {
        let poolSize = 0; 
        const entered_password = password_entry.value;
        for (const pool of CHAR_POOLS) {
            const pool_contains = pool.regex.test(entered_password);
            if (pool_contains == true) {
                poolSize = poolSize + pool.size;
            }
        }
        const entropy =
            entered_password.length === 0 || poolSize === 0
                ? 0
                : entered_password.length * Math.log2(poolSize);
        const state = getStrengthState(entropy, entered_password.length);
        fill.style.width = `${state.percent}%`;
        track.setAttribute("aria-valuenow", String(state.percent));

        if (state.tier) {
            track.dataset.tier = state.tier;
        } else {
            delete track.dataset.tier;
        }

        strengthLabel.textContent =
            entered_password.length === 0
                ? state.text
                : `${state.text} (${entropy.toFixed(1)} bits)`;


    })
}

function getStrengthState(entropy, length) {
    if (length === 0) {
        return { tier: "", percent: 0, text: "Enter a password" };
    }
    if (entropy < 36) {
        return { tier: "weak", percent: 25, text: "weak" };
    }
    if (entropy < 60) {
        return { tier: "fair", percent: 50, text: "fair" };
    }
    if (entropy < 80) {
        return { tier: "good", percent: 75, text: "good" };
    }
    return { tier: "strong", percent: 100, text: "strong" };
}

main();