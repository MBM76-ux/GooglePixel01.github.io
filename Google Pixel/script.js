// Step 1: Variables and Data Types

let projectName = "Google Pixel Store";   // String
let totalProducts = 3;                    // Number
let isAvailable = true;                   // Boolean
let phoneModels = ["Pixel 9", "Pixel 8", "Pixel Fold"]; // Array

let company = {                           // Object
    name: "Google",
    product: "Pixel",
    country: "China"
};


// Step 2: Display Variables using DOM
document.getElementById("projectName").innerHTML = projectName;
document.getElementById("totalProducts").innerHTML = totalProducts;

// Better Boolean Display
document.getElementById("availability").innerHTML = isAvailable ? "In Stock ✅" : "Out of Stock ❌";

// Array formatted nicely
document.getElementById("models").innerHTML = phoneModels.join(" | ");

// Object display improved
document.getElementById("companyInfo").innerHTML =
    `${company.name} - ${company.product} (${company.country})`;


// Step 3: Arrow Function (Improved Message)
const showSummary = () => {
    document.getElementById("result").innerHTML =
        `📱 Welcome to ${projectName}! <br>
We currently offer <b>${totalProducts}</b> amazing Pixel models:<br>
${phoneModels.join(", ")}.`;

};


// Step 4: Click Event
document.getElementById("summaryBtn").addEventListener("click", showSummary);