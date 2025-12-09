const Car = require('../models/Car')

const determineCategory = (text) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('bmw')) 
        return 'BMW';
    if (lowerText.includes('audi')) 
        return 'Audi';
    if (lowerText.includes('mercedes') || lowerText.includes('benz')) 
        return 'Mercedes';
    return 'Other';
}

exports.getAllCars = async (req, res) => {
    try {
        const cars = await Car.find().sort({ createdAt: -1 });
        res.json(cars);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createCar = async (req, res) => {
    try {
        const { title, description, price } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Car name!!!' });
        }

        const category = determineCategory(title);

        const car = new Car({
            title,
            description,
            price: price || 0,
            category
        });

        const savedCar = await car.save();
        res.status(201).json(savedCar);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteCar = async (req, res) => {
    try {
        const { id } = req.params;
        await Car.findByIdAndDelete(id);
        res.json({ message: 'Car delete' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
