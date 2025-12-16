
export const floors = ["Hall-1.1", "Hall-1.2", "Hall-2.1", "Hall-2.2", "Bay-3.1", "Bay-3.2", "Bay-3.3", "Bay-3.4", "Hall-4.1", "Hall-4.2", "Hall-5.1", "Hall-5.2"];
export var fanValues = [10, 20, 30, 40, 50, 60, 70, 80, 90, 10, 20, 30];
export var lightValues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
export var chairsValues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
export var tvValues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
export var wifiValues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
export var projectorValues = [1, 2, 3, 4, 5, 6, 7, 8, 9, 20, 11, 12];



export var productValues = {
    fan: fanValues,
    light: lightValues,
    chairs: chairsValues,
    tv: tvValues,
    wifi: wifiValues,
    projector: projectorValues
};

export function updateValue(product, place, newValue) {
    const placeIndex = floors.indexOf(place);
    if (placeIndex !== -1) {
        productValues[product][placeIndex] = newValue;
        localStorage.setItem('productValues', JSON.stringify(productValues));
    }
}
