const express = require('express');
const router = express.Router();
const { getAllCars, createCar, deleteCar } = require('../controllers/carController');

router.route('/')
    .get(getAllCars)
    .post(createCar);

router.route('/:id')
    .delete(deleteCar);

module.exports = router;
