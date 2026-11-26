
// Vehicle Details
let vehicles = [
    {
        name: "toyota innova",
        type: "car",
        price: 1250000,
        year: 2010,
        image: "https://www.team-bhp.com/sites/default/files/styles/check_extra_large_for_review/public/inn1.jpeg",
        seller: "Rahul",
        phone: "9876543210"
    },
    {
        name: "Mitsubishi Pajero",
        type: "car",
        price: 950000,
        year: 2022,
        image: "https://www.team-bhp.com/sites/default/files/styles/check_high_res/public/pajero-sport-1.jpeg",
        seller: "Arjun",
        phone: "9876543211"
    },
    {
        name: "YAMAHA RX-Z",
        type: "bike",
        price: 380000,
        year: 2002,
        image: "https://i.pinimg.com/736x/70/53/6d/70536d87b62602ed9abe4fb82b119eed.jpg",
        seller: "Kiran",
        phone: "9876543212"
    },
    {
        name: "SUZUKI SHOGUN",
        type: "bike",
        price: 350000,
        year: 1998,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv4jAESyjOU2pOOJKAa5NapyT-4mKGGMDpyIaWewGO5Q&s=10",
        seller: "Vijay",
        phone: "9876543213"
    },
    {
        name: "NISAAN R32",
        type: "car",
        price: 6500000,
        year: 2003,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjfyzNWVDRGdvBd8wAd0jcCe2NkKyGWhk7_U6C1ZnoQi1lzCWSV0cvj3L2&s=10",
        seller: "Ramesh",
        phone: "9876543214"
    },
    {
        name: "KTM Duke 200",
        type: "bike",
        price: 240000,
        year: 2021,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDOextTALIxX1Pr-rs3mngT8ZLVaFU64535MnIMlnBlutZbX0mTU24dtPF&s=10",
        seller: "Manoj",
        phone: "9876543215"
    }
];


// Display Vehicles
function displayVehicles(vehicleArray) {

    const container = document.getElementById("vehicleContainer");

    container.innerHTML = "";

    if (vehicleArray.length === 0) {
        container.innerHTML = "<p>No vehicles found.</p>";
        return;
    }

    vehicleArray.forEach(vehicle => {

        const card = document.createElement("div");

        card.className = "vehicle-card";

        const image = document.createElement("img");
        image.src = vehicle.image;
        image.alt = vehicle.name;

        const info = document.createElement("div");
        info.className = "vehicle-info";

        const name = document.createElement("h3");
        name.textContent = vehicle.name;

        const type = document.createElement("p");
        type.textContent = "Type: " + vehicle.type.toUpperCase();

        const year = document.createElement("p");
        year.textContent = "Year: " + vehicle.year;

        const price = document.createElement("div");
        price.className = "vehicle-price";
        price.textContent = "₹" + vehicle.price.toLocaleString("en-IN");

        const seller = document.createElement("p");
        seller.textContent = "Seller: " + vehicle.seller;

        const contact = document.createElement("button");
        contact.textContent = "Contact Seller";

        contact.addEventListener("click", function () {
            alert(
                "Seller: " + vehicle.seller +
                "\nContact: " + vehicle.phone
            );
        });

        info.appendChild(name);
        info.appendChild(type);
        info.appendChild(year);
        info.appendChild(price);
        info.appendChild(seller);
        info.appendChild(contact);

        card.appendChild(image);
        card.appendChild(info);

        container.appendChild(card);

    });
}


// Search and Filter Vehicles
function searchVehicles() {

    const searchText = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const category = document
        .getElementById("categoryFilter")
        .value;

    const filteredVehicles = vehicles.filter(vehicle => {

        const matchesName = vehicle.name
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            category === "all" || vehicle.type === category;

        return matchesName && matchesCategory;

    });

    displayVehicles(filteredVehicles);
}


// Show Sell Form
function showSellForm() {

    const form = document.getElementById("sellForm");

    form.style.display = "block";

    form.scrollIntoView({
        behavior: "smooth"
    });

}


// Add New Vehicle
function addVehicle() {

    const name = document.getElementById("vehicleName").value.trim();
    const type = document.getElementById("vehicleType").value;
    const price = Number(document.getElementById("vehiclePrice").value);
    const year = Number(document.getElementById("vehicleYear").value);
    const image = document.getElementById("vehicleImage").value.trim();
    const seller = document.getElementById("sellerName").value.trim();
    const phone = document.getElementById("sellerPhone").value.trim();

    const currentYear = new Date().getFullYear();

    if (
        !name ||
        !price ||
        price <= 0 ||
        !Number.isInteger(year) ||
        year < 1900 ||
        year > currentYear ||
        !image ||
        !seller ||
        !/^\d{10}$/.test(phone)
    ) {
        alert("Please enter valid details in all fields.");
        return;
    }

    vehicles.push({
        name: name,
        type: type,
        price: price,
        year: year,
        image: image,
        seller: seller,
        phone: phone
    });

    displayVehicles(vehicles);

    alert("Vehicle added successfully!");

    // Clear Form
    document.getElementById("vehicleName").value = "";
    document.getElementById("vehiclePrice").value = "";
    document.getElementById("vehicleYear").value = "";
    document.getElementById("vehicleImage").value = "";
    document.getElementById("sellerName").value = "";
    document.getElementById("sellerPhone").value = "";

    document.getElementById("sellForm").style.display = "none";

}


// Login Button
function showLogin() {

    alert("Login feature will be available soon!");

}


// Load Vehicles When Website Opens
displayVehicles(vehicles);
