import path from 'node:path'
import fs from 'node:fs/promises'
import { sendResponse  } from './sendResponse.js'
import { getContentType } from './getContentType.js'

export async function serveStatic(req, res, baseDir) {
    const dirPath = path.join(baseDir, 'public')
    const filePath = path.join(dirPath,
        req.url === '/' ? 'index.html' : req.url
    )
    try{
        const content = await fs.readFile(filePath)
        const extention = path.extname(filePath)
        const contentType = getContentType(extention)
        sendResponse(res, 200, contentType, content)
    }
    catch (err){
        console.log(err)
    }
}