// This page is broken on purpose: the orders file is missing, and showHelp() does not exist
document.getElementById("load").onclick = async () => {
  await fetch("/api/user.json");
  const response = await fetch("/api/orders.json");
  if (!response.ok) {
    console.error("Could not load orders: " + response.status);
    document.getElementById("message").textContent = "Something went wrong";
    showHelp();
  }
};
