import { EventEmitter } from 'node:events'

export const goldPriceEmitter = new EventEmitter()

let currentPrice = 16000


setInterval(()=> {
    let rateChange = Math.floor(Math.random() * 200 - 100)
    currentPrice += rateChange,
    goldPriceEmitter.emit('priceUpdate', currentPrice)
}, 3000)