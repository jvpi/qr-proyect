const controller = {}

try {
    controller.inicio = function (req,res) {
        res.render('inicio')
    }
} catch (error) {
    
}

module.exports = controller;