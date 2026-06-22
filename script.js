let balance = 0;

let transactions = [];

const balanceText =
document.getElementById("balance");

const historyList =
document.getElementById("historyList");

const logo =
document.getElementById("logo");

const historyHeader =
document.getElementById("historyHeader");

const historyContent =
document.getElementById("historyContent");

const arrow =
document.getElementById("arrow");

logo.addEventListener("click", () => {

    logo.classList.add("active");

    setTimeout(() => {

        logo.classList.remove("active");

    }, 700);

});

document
.getElementById("depositBtn")
.addEventListener("click", depositMoney);

document
.getElementById("withdrawBtn")
.addEventListener("click", withdrawMoney);

function depositMoney(){

    let amount = Number(
        document.getElementById("depositInput").value
    );

    if(amount <= 0){

        alert("Enter a valid amount");
        return;
    }

    balance += amount;

    balanceText.textContent =
    balance.toFixed(2);

    addTransaction(
        "Deposit",
        amount
    );

    document.getElementById(
        "depositInput"
    ).value = "";
}

function withdrawMoney(){

    let amount = Number(
        document.getElementById("withdrawInput").value
    );

    if(amount <= 0){

        alert("Enter a valid amount");
        return;
    }

    if(amount > balance){

        alert("Insufficient Balance");
        return;
    }

    balance -= amount;

    balanceText.textContent =
    balance.toFixed(2);

    addTransaction(
        "Withdraw",
        amount
    );

    document.getElementById(
        "withdrawInput"
    ).value = "";
}

function addTransaction(type, amount){

    let text =
    `${type} : ₹${amount}`;

    transactions.unshift(text);

    if(transactions.length > 5){

        transactions.pop();
    }

    showHistory();
}

function showHistory(){

    historyList.innerHTML = "";

    if(transactions.length === 0){

        let li =
        document.createElement("li");

        li.textContent =
        "No Transactions Yet";

        historyList.appendChild(li);

        return;
    }

    transactions.forEach(item => {

        let li =
        document.createElement("li");

        li.textContent = item;

        historyList.appendChild(li);

    });
}

historyHeader.addEventListener("click", () => {

    historyContent.classList.toggle("show");

    arrow.classList.toggle("arrow-rotate");

});

showHistory();