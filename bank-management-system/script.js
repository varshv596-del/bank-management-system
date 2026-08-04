const bankForm = document.getElementById("bankForm");
const accountList = document.getElementById("accountList");
const search = document.getElementById("search");

let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

displayAccounts();

bankForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const account = {
        name: document.getElementById("name").value,
        number: document.getElementById("accountNumber").value,
        balance: document.getElementById("balance").value
    };

    accounts.push(account);

    localStorage.setItem("accounts", JSON.stringify(accounts));

    displayAccounts();

    bankForm.reset();
});function displayAccounts() {

    accountList.innerHTML = "";

    accounts.forEach((account, index) => {

        accountList.innerHTML += `
            <div class="account">
                <h3>${account.name}</h3>

                <p><strong>Account No:</strong> ${account.number}</p>

                <p><strong>Balance:</strong> ₹${account.balance}</p>

                <button class="action-btn deposit" onclick="depositMoney(${index})">
    Deposit ₹1000
</button>

<button class="action-btn withdraw" onclick="withdrawMoney(${index})">
    Withdraw ₹500
</button>

<button class="action-btn delete" onclick="deleteAccount(${index})">
    Delete
</button>
            </div>
        `;

    });

}function deleteAccount(index) {

    accounts.splice(index, 1);

    localStorage.setItem("accounts", JSON.stringify(accounts));

    displayAccounts();

}search.addEventListener("keyup", function () {

    const value = search.value.toLowerCase();

    const filteredAccounts = accounts.filter(account =>
        account.name.toLowerCase().includes(value) ||
        account.number.includes(value)
    );

    accountList.innerHTML = "";

    filteredAccounts.forEach((account, index) => {

        accountList.innerHTML += `
            <div class="account">
                <h3>${account.name}</h3>

                <p><strong>Account No:</strong> ${account.number}</p>

                <p><strong>Balance:</strong> ₹${account.balance}</p>

                <button onclick="deleteAccount(${index})">
                    Delete
                </button>
            </div>
        `;

    });

});function depositMoney(index) {
    accounts[index].balance = Number(accounts[index].balance) + 1000;

    localStorage.setItem("accounts", JSON.stringify(accounts));

    displayAccounts();
}

function withdrawMoney(index) {
    if (Number(accounts[index].balance) >= 500) {
        accounts[index].balance = Number(accounts[index].balance) - 500;

        localStorage.setItem("accounts", JSON.stringify(accounts));

        displayAccounts();
    } else {
        alert("Insufficient Balance!");
    }
}