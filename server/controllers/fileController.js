const fileService = require('../services/fileService')
const User = require('../models/User')
const File = require('../models/File')
const config = require('../config/default.json')
const fs = require('fs')


class FileController {
    async createDir(req, res) {
        try {
            const {name, type, parent} = req.body
            const file = new File({name, type, parent, user:req.user.id})
            const parentFile = await File.findOne({_id: parent.id})
            if (!parentFile) {
                file.path = name
                await fileService.createDir(file)
            }else {
                file.path = `${parentFile.path}//${file.name}`
                await fileService.createDir(file)
                parentFile.childs.push(file.id)
                await parentFile.save()
            }

            await file.save()
            return res.json(file)


        }catch (e) {
            return res.status(400).json({message: 'Unable to create file'})
        }
    }

    async getFiles(req, res) {
        try {

        }catch (e){
            console.log(e)
            return res.status(500).json({ message: 'Can not get files'})
        }
    }

    async uploadFile(req,res){
        try{
            const file = req.files.file

            const parent = await File.findOne({user: req.user.id, _id: req.body.parent})
            const user = await User.findOne({_id: req.user.id})

            if( user.usedSpace = file.size > user.diskSpace) {
                return res.status(400).json({message: 'There no space on the disk'})
            }

            user.usedSpace = user.diskSpace + file.size

            let path;
            if(parent) {
                path = `${config.get('filePath')}//${user._id}//${parent.path}//${file.name}`
            } else {
                path = `${config.get('filePath')}//${user._id}//${file.name}`
            }

            if(fs.existsSync(path)) {
                return res.status(400).json({message: 'File already exists'})
            }
            file.mv(path)

            const type = file.name.split('.').pop()
            const dbFiel = new File({
                name: file.name,
                type,
                size: file.size,
                path: parent?.path,
                parent: parend?._id,
                user: user._id
            })

            await dbFiel.save()
            await user.save()

            res.json(dbFiel)


        }catch (e) {
            console.log(e)
            return res.status(400).json({message: 'Unable to upload file'})
        }
    }
}


module.exports = FileController