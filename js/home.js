const validPin = 1234;
const transactionData = [];

// function to get input values

function getInputVAlueNumber(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  const inputFieldValueNumber = parseInt(inputFieldValue);

  return inputFieldValueNumber;
}

function getInputValue(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  return inputFieldValue;
}

//  function to get innerText
function getInnerText(id) {
  const element = document.getElementById(id);
  const elementValue = element.innerText;
  const elementValueNumber = parseInt(elementValue);

  return elementValueNumber;
}

// function to set innerText
function setInnerText(value) {
  const availableBalanceElement = document.getElementById("available-balance");
  availableBalanceElement.innerText = value;
}

// function to toggle
function handleToggle(id) {
  const forms = document.getElementsByClassName("form");

  for (const form of forms) {
    form.style.display = "none";
  }

  document.getElementById(id).style.display = "block";
}

// function  to toggle btn
function handleBtnToggle(id) {
  const formBtns = document.getElementsByClassName("form-btn");

  for (const btn of formBtns) {
    btn.classList.remove(
      "border-[#0874f2]",
      "bg-blue-50",
      "text-blue-500",
      "text-bold"
    );

    btn.classList.add("border-gray-300");
  }

  document.getElementById(id).classList.remove("border-gray-300");

  document
    .getElementById(id)
    .classList.add(
      "border-[#0874f2]",
      "bg-blue-50",
      "text-blue-500",
      "text-bold"
    );
}

// add money feature
document.getElementById("add-money").addEventListener("click", function (e) {
  e.preventDefault();
  const bank = document.getElementById("bank").value;
  const accountNumber = document.getElementById("account-number").value;
  const amount = getInputVAlueNumber("add-amount");

  const pin = getInputVAlueNumber("add-pin");

  const availableBalance = getInnerText("available-balance");
  if (accountNumber.length < 11) {
    alert("please provide valid account number");
    return;
  }

  if (pin !== validPin) {
    alert("Please provide valid pin number");
    return;
  }

  const totalNewAvailableBalance = amount + availableBalance;

  setInnerText(totalNewAvailableBalance);

  const data = {
    name: "Add Money",
    date: new Date().toLocaleTimeString(),
  };

  transactionData.push(data);
  console.log(transactionData);
});

//  cash out money feature
document.getElementById("withdraw-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const amount = getInputVAlueNumber("withdraw-amount");

  const availableBalance = getInnerText("available-balance");

  if (amount <= 0 || amount > availableBalance) {
    alert("invalid amount");
    return
  }

  const agentNumber = document.getElementById("agent-number").value;

  const agentPin = getInputVAlueNumber("agent-pin");

  if (agentNumber.length < 11) {
    alert("please provide valid agent number");
    return;
  }

  if (agentPin !== validPin) {
    alert("Please provide valid pin number");
    return;
  }
  const totalNewAvailableBalance = availableBalance - amount;
  setInnerText(totalNewAvailableBalance);

  const data = {
    name: "Add Money",
    date: new Date().toLocaleTimeString(),
  };

  transactionData.push(data);
  console.log(transactionData);
});

document
  .getElementById("transaction-btn")
  .addEventListener("click", function () {
    const transactionContainer = document.getElementById(
      "transaction-container"
    );
    transactionContainer.innerText = "";
    for (const data of transactionData) {
      const div = document.createElement("div");
      div.innerHTML = ` <div class="bg-white rounded-xl p-3 flex justify-between items-center mt-3">
            <div class="flex items-center">
              <div class="  p-3 rounded-full bg-[#f4f5f7]">
                <img src="./assets/wallet1.png" alt="" class="mx-auto" />
              </div>
              <div class="ml-3">
                <h1>${data.name}</h1>
              <p>${data.date}</p>
              </div>
            </div>
            <i class="fa-solid fa-ellipsis-vertical cursor-pointer"></i>
          </div>`;
      transactionContainer.appendChild(div);
    }
  });

// toggle feature
// system 3
document.getElementById("add-btn").addEventListener("click", function (e) {
  handleToggle("add-money-parent");

  handleBtnToggle("add-btn");
});

document.getElementById("cash-out-btn").addEventListener("click", function (e) {
  handleToggle("cash-out-parent");

  handleBtnToggle("cash-out-btn");
});

document
  .getElementById("transfer-button")
  .addEventListener("click", function (e) {
    handleToggle("transfer-money-parent");

    handleBtnToggle("transfer-button");
  });
document
  .getElementById("get-bonus-btn")
  .addEventListener("click", function (e) {
    handleToggle("get-bonus-parent");

    handleBtnToggle("get-bonus-btn");
  });
document.getElementById("pay-btn").addEventListener("click", function (e) {
  handleToggle("pay-bill-parent");

  handleBtnToggle("pay-btn");
});
document
  .getElementById("transaction-btn")
  .addEventListener("click", function (e) {
    handleToggle("transaction-parent");

    handleBtnToggle("transaction-btn");
  });

// system two
// document
//   .getElementById("transfer-button")
//   .addEventListener("click", function (e) {
//     const forms = document.getElementsByClassName("form");

//     for (const form of forms) {
//       form.style.display = "none";
//     }

//     document.getElementById("transfer-money-parent").style.display = "block";
//     handleToggle("transfer-money-parent");
//   });

// system one
// document.getElementById("add-btn").addEventListener("click", function () {
//   document.getElementById("cash-out-parent").style.display = "none";
//   document.getElementById("add-money-parent").style.display = "block";
//   document.getElementById("transfer-money-parent").style.display = "none";
// });
// document.getElementById("cash-out-btn").addEventListener("click", function () {
//   document.getElementById("add-money-parent").style.display = "none";
//   document.getElementById("cash-out-parent").style.display = "block";
//     document.getElementById("transfer-money-parent").style.display = "none";
// });

// document.getElementById("transfer-button").addEventListener("click", function () {
//   document.getElementById("add-money-parent").style.display = "none";
//   document.getElementById("cash-out-parent").style.display = "none";
//   document.getElementById("transfer-money-parent").style.display = "block";
// });
