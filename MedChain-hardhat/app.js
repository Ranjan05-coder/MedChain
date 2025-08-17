let contract;

window.addEventListener("load", async () => {
  if (typeof window.ethereum !== "undefined") {
    window.web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: "eth_requestAccounts" });

    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
    contract = new web3.eth.Contract(contractABI, contractAddress);

    console.log("✅ Contract initialized:", contract);
    await new Promise((res) => setTimeout(res, 1000));
    displayManufacturerMedicines();
    displayAvailableMedicines();
  } else {
    alert("Please install MetaMask to use this DApp");
  }
});

async function registerManufacturer() {
  const accounts = await web3.eth.getAccounts();
  try {
    await contract.methods.register(1).send({ from: accounts[0] });
    alert("Manufacturer registered successfully!");
  } catch (error) {
    console.error("Registration failed:", error);
    alert("Failed to register manufacturer: " + error.message);
  }
}

async function createMedicine() {
  const name = document.getElementById("medicineName").value;
  const batch = document.getElementById("batchNo").value;
  const accounts = await web3.eth.getAccounts();

  try {
    const role = await contract.methods.getMyRole().call({ from: accounts[0] });
    console.log("Current Role (should be 1 for Manufacturer):", role);

    await contract.methods.createMedicine(name, batch).send({ from: accounts[0] });
    alert("Medicine added successfully!");
    displayManufacturerMedicines();
    document.getElementById("medicineName").value = "";
    document.getElementById("batchNo").value = "";

  } catch (error) {
    console.error("Add medicine failed:", error);
    alert("Failed to add medicine.");
  }
}

async function shipToDistributor() {
  const medicineId = document.getElementById("shipMedicineId").value;
  const distributor = document.getElementById("distributorAddress").value;
  const accounts = await web3.eth.getAccounts();

  try {
    await contract.methods.shipToDistributor(medicineId, distributor).send({ from: accounts[0] });
    alert("Medicine shipped to distributor successfully!");
  } catch (error) {
    console.error("Ship to distributor failed:", error);
    alert("Failed to ship to distributor.");
  }
}

async function registerAsDistributor() {
  const accounts = await web3.eth.getAccounts();
  try {
    await contract.methods.register(2).send({ from: accounts[0] });
    alert("Registered as Distributor successfully!");
  } catch (error) {
    console.error("Registration failed:", error);
    alert("Registration failed: " + error.message);
  }
}

async function buyFromManufacturer() {
  const medicineId = document.getElementById("buyId").value;
  const accounts = await web3.eth.getAccounts();
  try {
    await contract.methods.buyFromManufacturer(medicineId).send({ from: accounts[0] });
    alert("Bought medicine from Manufacturer");
  } catch (error) {
    console.error("Buying failed:", error);
    alert("Buying failed");
  }
}

async function shipToRetailer() {
  const medicineId = document.getElementById("shipId").value;
  const retailer = document.getElementById("retailerAddress").value;
  const accounts = await web3.eth.getAccounts();
  try {
    await contract.methods.shipToRetailer(medicineId, retailer).send({ from: accounts[0] });
    alert("Shipped to Retailer");
  } catch (error) {
    console.error("Shipping failed:", error);
    alert("Shipping failed");
  }
}

async function registerAsRetailer() {
  const accounts = await web3.eth.getAccounts();
  try {
    await contract.methods.register(3).send({ from: accounts[0] });
    alert("Registered as Retailer");
  } catch (error) {
    console.error("Registration failed:", error);
    alert("Registration failed: " + error.message);
  }
}

async function buyFromDistributor() {
  const medicineId = document.getElementById("buyRetailerId").value;
  const accounts = await web3.eth.getAccounts();
  try {
    await contract.methods.buyFromDistributor(medicineId).send({ from: accounts[0] });
    alert("Bought medicine from Distributor");
  } catch (error) {
    console.error("Buying failed:", error);
    alert("Buying failed");
  }
}

async function shipToUser() {
  const medicineId = document.getElementById("shipRetailerId").value;
  const customer = document.getElementById("customerAddress").value;
  const accounts = await web3.eth.getAccounts();
  try {
    await contract.methods.shipToUser(medicineId, customer).send({ from: accounts[0] });
    alert("Shipped to Customer");
  } catch (error) {
    console.error("Shipping failed:", error);
    alert("Shipping failed");
  }
}

async function registerUser() {
  const accounts = await web3.eth.getAccounts();
  try {
    await contract.methods.register(4).send({ from: accounts[0] });
    alert("Registered as User successfully!");
  } catch (error) {
    console.error("Registration failed:", error);
    alert("Registration failed: " + error.message);
  }
}

async function buyFromRetailer() {
  const medicineId = document.getElementById("buyUserId").value;
  const accounts = await web3.eth.getAccounts();
  try {
    await contract.methods.buyFromRetailer(medicineId).send({ from: accounts[0] });
    alert("Bought from Retailer");
  } catch (error) {
    console.error("Buying failed:", error);
    alert("Buying failed");
  }
}

async function getMedicineByUser() {
  const medicineId = document.getElementById("getUserMedId").value;
  try {
    const result = await contract.methods.getMedicine(medicineId).call();
    const statusText = ["None", "At Manufacturer", "At Distributor", "At Retailer", "Sold"];

    alert(
      `Name: ${result[0]}\nBatch: ${result[1]}\nManufacturer: ${result[2]}\nDistributor: ${result[3]}\nRetailer: ${result[4]}\nUser: ${result[5]}\nStatus: ${statusText[result[6]]}`
    );
  } catch (error) {
    console.error("Failed to fetch medicine:", error);
    alert("Failed to fetch medicine");
  }
}

async function getMedicineHistory() {
  const medicineId = document.getElementById("getHistoryId").value;
  try {
    const history = await contract.methods.getHistory(medicineId).call();
    if (history.length === 0) {
      alert("No history found for this Medicine ID.");
    } else {
      alert("History: " + history.join(" → "));
    }
  } catch (error) {
    console.error("Error fetching history:", error);
    alert("Error fetching history");
  }
}

function goBack() {
  window.history.back();
}

window.registerManufacturer = registerManufacturer;
window.registerAsDistributor = registerAsDistributor;
window.registerAsRetailer = registerAsRetailer;
window.registerUser = registerUser;
window.createMedicine = createMedicine;
window.shipToDistributor = shipToDistributor;
window.buyFromManufacturer = buyFromManufacturer;
window.shipToRetailer = shipToRetailer;
window.buyFromDistributor = buyFromDistributor;
window.shipToUser = shipToUser;
window.buyFromRetailer = buyFromRetailer;
window.getMedicineByUser = getMedicineByUser;
window.getMedicineHistory = getMedicineHistory;
window.goBack = goBack;

function getStatusText(statusCode) {
  const statusMap = ["None", "At Manufacturer", "At Distributor", "At Retailer", "Sold"];
  return statusMap[statusCode] || "Unknown";
}

async function displayManufacturerMedicines() {
  const accounts = await web3.eth.getAccounts();
  const currentUser = accounts[0];
  const medicineList = document.getElementById("manufacturerMedicineList");
  if (!medicineList) return;

  medicineList.innerHTML = "";
  const total = await contract.methods.medCount().call();

  for (let i = 0; i < total; i++) {
    const med = await contract.methods.getMedicine(i).call();
    const manufacturer = med[2];
    const name = med[0];
    const status = med[6];

    if (manufacturer && manufacturer.toLowerCase() === currentUser.toLowerCase()) {
      const div = document.createElement("div");
      div.textContent = `ID: ${i} | Name: ${name} | Status: ${getStatusText(status)}`;
      medicineList.appendChild(div);
    }
  }
}

async function displayAvailableMedicines() {
  const accounts = await web3.eth.getAccounts();
  const currentUser = accounts[0];
  const role = await contract.methods.getMyRole().call({ from: currentUser });

  let roleListId = "";
  let showCondition;

  if (role === "2") {
    roleListId = "distributorAvailableMedicines";
    showCondition = (status) => status === "1";
  } else if (role === "3") {
    roleListId = "retailerAvailableMedicines";
    showCondition = (status) => status === "2";
  } else if (role === "4") {
    roleListId = "userAvailableMedicines";
    showCondition = (status) => status === "3";
  } else {
    return;
  }

  const container = document.getElementById(roleListId);
  if (!container) return;
  container.innerHTML = "";

  const total = await contract.methods.medCount().call();

  for (let i = 0; i < total; i++) {
    const med = await contract.methods.getMedicine(i).call();
    const name = med[0];
    const status = med[6];
    const manufacturer = med[2];
    const distributor = med[3];
    const retailer = med[4];

    if (showCondition(status.toString())) {
      const div = document.createElement("div");
      let extra = "";
      if (role === "2") extra = ` | Manufacturer: ${manufacturer}`;
      if (role === "3") extra = ` | Distributor: ${distributor}`;
      if (role === "4") extra = ` | Retailer: ${retailer}`;
      div.textContent = `ID: ${i} | Name: ${name} | Status: ${getStatusText(status)}${extra}`;
      container.appendChild(div);
    }
  }
}
