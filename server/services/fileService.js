const fs = require('fs')
const File = require('../models/file')
const config = require('config')


class FileService {
    createDir(file) {
        const filePatch = `${config.get('filePath')}//${file.user}//${file.path}`
        return new Promise(((resolve, reject) => {
            try {
                if(!fs.existsSync(filePatch)) {
                    fs.mkdirSync(filePatch)
                    return resolve({message: 'File was created'})
                } else {
                    return resolve({message: 'File already exists'})
                }
            } catch (e) {
                return reject({message: 'File error'})
            }
        }))


    }
}

module.exports = FileService