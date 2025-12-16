import { floors, productValues, updateValue } from "../js/Data.js";

// Function to update item count based on selected product and place
function updateItemCount() {
    const selectedProduct = document.getElementById('productSelect').value;
    const selectedPlace = document.getElementById('placeSelect').value;
    const placeIndex = floors.indexOf(selectedPlace);

    if (placeIndex !== -1 && productValues[selectedProduct]) {
        const value = productValues[selectedProduct][placeIndex];
        document.getElementById('itemCount').value = value;
    } else {
        document.getElementById('itemCount').value = 0;
    }
}

// Function to show alert box
function showAlert(message, color) {
    const alertBox = document.createElement('div');
    alertBox.textContent = message;
    alertBox.style.position = 'fixed';
    alertBox.style.top = '20px';
    alertBox.style.left = '20px';
    alertBox.style.backgroundColor = color;
    alertBox.style.color = 'white';
    alertBox.style.padding = '15px 30px';
    alertBox.style.borderRadius = '5px';
    alertBox.style.boxShadow = '0 0 10px ' + color;
    alertBox.style.zIndex = '1000';
    alertBox.style.backgroundColor = 'rgba(0, 255, 0, 0.7)'; // Transparent background
    document.body.appendChild(alertBox);

    setTimeout(() => {
        alertBox.remove();
        window.location.href = 'main.html'; // Redirect to the main page
    }, 3000);
}

// Event listeners for product and place selection changes
document.getElementById('productSelect').addEventListener('change', updateItemCount);
document.getElementById('placeSelect').addEventListener('change', updateItemCount);

// Event listener for submit button to update value and store in local storage
document.getElementById('submitBtn').addEventListener('click', () => {
    const selectedProduct = document.getElementById('productSelect').value;
    const selectedPlace = document.getElementById('placeSelect').value;
    const itemCount = parseInt(document.getElementById('itemCount').value, 10);
    if (selectedProduct && selectedPlace && !isNaN(itemCount)) {
        updateValue(selectedProduct, selectedPlace, itemCount);
        const storageData = {
            product: selectedProduct,
            place: selectedPlace,
            itemCount: itemCount
        };
        localStorage.setItem('productData', JSON.stringify(storageData));
        showAlert('Items Modified', 'green');
    } else {
        showAlert('Please select valid product, place and count', 'red');
    }
});

// Event listener for add button to increment item count
document.getElementById('addBtn').addEventListener('click', () => {
    const itemCount = document.getElementById('itemCount');
    let currentNumber = parseInt(itemCount.value, 10);
    if (!isNaN(currentNumber)) {
        currentNumber += 1;
        itemCount.value = currentNumber;
    }
});

// Event listener for remove button to decrement item count
document.getElementById('removeBtn').addEventListener('click', () => {
    const itemCount = document.getElementById('itemCount');
    let currentNumber = parseInt(itemCount.value, 10);
    if (!isNaN(currentNumber)) {
        currentNumber -= 1;
        if (currentNumber < 0) {
            currentNumber = 0;
        }
        itemCount.value = currentNumber;
    }
    console.log(currentNumber);
});

function getLocalStorageData() {
    const storedData = localStorage.getItem('productData');
    if (storedData) {
        return JSON.parse(storedData);
    }
    return null;
}

// Function to go back to the previous page
function goBack() {
    history.back();
}
