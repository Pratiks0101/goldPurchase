import http from 'node:http'
import fs from 'node:fs/promises'
import { serveStatic } from './utilities/serveStatic.js'
import { goldPriceEmitter } from './utilities/goldPriceEmitter.js';

const __dirname = import.meta.dirname

const PORT = 3001;

const server = http.createServer(async(req, res) => {
    if(req.url !== '/event' && req.url !== '/purchase'){
        await serveStatic(req, res, __dirname)
    }else if(req.url === '/event') {
        res.statusCode = 200
        res.setHeader('Content-Type', 'text/event-stream')
        res.setHeader('Cache-Control', 'no-cache')
        res.setHeader('Connection', 'keep-alive')
        
        const updateHnadler = (rateChange)=> {
        res.write(`data: ${rateChange}\n\n`)
        }
        goldPriceEmitter.on('priceUpdate', updateHnadler)

        req.on('close', () => {
            goldPriceEmitter.off('priceUpdate', updateHnadler)
            res.end()
        })
    }else if(req.url === '/purchase' && req.method === 'POST'){
        try {
            let body = ''

        for await(const chunk of req){
            body += chunk
        }

        const data = JSON.parse(body)

        const logEntry = {
            date: new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata'}),
            investedAmount: data.amount,
            goldRate: data.price,
            quantityInGram: data.quantity
        }

        await fs.appendFile('transation.log', JSON.stringify(logEntry) + '\n')
        res.writeHead(200, { "Content-Type": "application/json"})
        res.end(JSON.stringify({message: "Purchase logged successfully."}))
    }
    catch (err){
        console.error("Error Purchsing gold", err)
        res.writeHead(500)
        res.end(JSON.stringify({message: "Server Error."}))
    }
    }
})

server.listen(PORT, () => {
    console.log('Hello from server')
    
})

