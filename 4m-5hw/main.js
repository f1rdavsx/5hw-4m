
    document.getElementById("convertBtn").addEventListener("click", async function () {
      const amount = document.getElementById("amount").value;
      const from = document.getElementById("fromCurrency").value;
      const to = document.getElementById("toCurrency").value;

      if (!amount || isNaN(amount)) {
        alert("Please enter a valid amount.");
        return;
      }

      try {
        const response = await fetch(`https://api.exchangerate.host/latest?base=${from}&symbols=${to}`);
        if (!response.ok) throw new Error("Failed to fetch exchange rate");
        const data = await response.json();

        const rate = data.rates[to];
        const converted = (amount * rate).toFixed(2);


        document.getElementById("result").innerText = `${amount} ${from} = ${converted} ${to}`;
        document.getElementById("rateInfo").innerText = `1 ${from} = ${rate.toFixed(4)} ${to}`;


        const historyItem = document.createElement("li");
        historyItem.innerText = `${amount} ${from} = ${converted} ${to} (по курсу ${rate.toFixed(4)})`;
        document.getElementById("history").appendChild(historyItem);

      } catch (error) {
        document.getElementById("result").innerText = "Error fetching exchange rate.";
        document.getElementById("rateInfo").innerText = "";
        console.error(error);
      }
    });
