const express = require('express')
const router = express.Router()

const {inicio} = require('../controller/index.js')


router.get('/',inicio)

module.exports = router;