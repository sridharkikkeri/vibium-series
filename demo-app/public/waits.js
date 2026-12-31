// The button appears after 1 second, and can be used after 3 seconds
const state = document.getElementById("state");
setTimeout(() => {
  document.getElementById("place").innerHTML = '<button id="order" disabled>Place order</button>';
  state.textContent = "Checking stock...";
  console.warn("The stock service is slow");
  document.getElementById("order").onclick = () => { document.getElementById("result").textContent = "Order placed"; };
}, 1000);
setTimeout(() => { document.getElementById("order").disabled = false; state.textContent = "Ready"; }, 3000);
