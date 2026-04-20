const eventSource = new EventSource('/event')
const priceDisplay = document.getElementById('price-display')
const investBtn = document.getElementById('invest-btn')
const investAmount = document.getElementById('investment-amount')
const investSummary = document.getElementById('investment-summary')
const closeOk = document.getElementById('close-btn')
const dialog = document.querySelector('dialog')
const okButton = document.querySelector('dialog button')

eventSource.onmessage = (event) => {
    let price = Number(event.data)
    let indianDisplay = price.toLocaleString('en-IN',{
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })
    priceDisplay.innerText = `${indianDisplay}`
}

eventSource.onerror = (error) => {
    console.error("SSE connection failed.", error)
    priceDisplay.innerText = `Connecting...`
}

okButton.addEventListener('click', () => {
        dialog.close()
    })

investBtn.addEventListener('click', async (e) => {
    e.preventDefault()

    const purchaseAmount = Number(investAmount.value)
    const priceText = priceDisplay.innerText
    const currentPrice = Number(priceText.replace(/[^0-9.-]+/g,""))

    if(purchaseAmount <= 0){
        alert('Please Enter a valid amount.')
        return
    }

    const quantityInGram = (purchaseAmount / currentPrice).toFixed(4)

    console.log(`Investing ₹${purchaseAmount} to get ${quantityInGram}gms of gold.`)

    const response = await fetch('/purchase', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            amount: purchaseAmount,
            price: currentPrice,
            quantity: quantityInGram
        })
    })
    const result = await response.json()
    investSummary.innerText = `You just bought ${quantityInGram}gms of gold for ₹${purchaseAmount}`
    document.querySelector('dialog').showModal()

})