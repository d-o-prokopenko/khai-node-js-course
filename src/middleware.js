function logRequest(req, res, next) {
    console.log(`Received a ${req.method} request to ${req.url}`);
    next();
}

function blockSpecialBrand(req, res, next) {
    if (req.params.brand === 'Brand C') {
        res.status(403).send('Unavailable Brand');
    } else {
        next();
    }
}

function checkIdIsNumber(req, res, next) {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
        return res.status(400).send('Invalid ID format. ID must be a number.');
    }

    next();
}

module.exports = { logRequest, blockSpecialBrand, checkIdIsNumber };