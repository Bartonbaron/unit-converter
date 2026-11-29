/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const inputBox = document.getElementById("input-box")
const convertBtn = document.getElementById("convert-btn")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")
const messageLabel = document.getElementById("message-label")

convertBtn.addEventListener("click", function() {
    const rawValue = inputBox.value.trim()
    const valueToConvert = Number(rawValue)

    if (rawValue === "" | Number.isNaN(valueToConvert) || valueToConvert < 0) {
        messageLabel.textContent = "Please enter a real, positive number"
        return
    }

    messageLabel.textContent = ""

    const meterToFeet = valueToConvert * 3.281
    const literToGallon = valueToConvert * 0.264
    const kilogramToPound = valueToConvert * 2.204
    const feetToMeter = valueToConvert / 3.281
    const gallonToLiter = valueToConvert / 0.264
    const poundToKilogram = valueToConvert / 2.204
    
    lengthEl.textContent = `${valueToConvert} meters = ${meterToFeet.toFixed(3)} feet | ${valueToConvert} feet = ${feetToMeter.toFixed(3)} meters`
    volumeEl.textContent = `${valueToConvert} liters = ${literToGallon.toFixed(3)} gallons | ${valueToConvert} gallons = ${gallonToLiter.toFixed(3)} liters`
    massEl.textContent = `${valueToConvert} kilos = ${kilogramToPound.toFixed(3)} pounds | ${valueToConvert} pounds = ${poundToKilogram.toFixed(3)} kilos`
})