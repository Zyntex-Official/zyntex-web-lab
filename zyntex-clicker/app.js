let clicks = 0;
const clicks_class = document.getElementsByClassName("clicks")[0];
const button = document.getElementsByClassName("btn")[0];

if (localStorage.getItem("clicks") != null) {
    clicks = parseInt(localStorage.getItem("clicks"), 10) || 0;  
}

function main() {
    clicks_class.textContent = `Clicks: ${clicks}`; 
    button.addEventListener('click', () => {
        clicks++;
        clicks_class.textContent = `Clicks: ${clicks}`;
        localStorage.setItem("clicks", clicks);
    })
}

main();