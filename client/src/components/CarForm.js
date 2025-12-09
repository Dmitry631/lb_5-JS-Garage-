import React, { useState } from 'react';
import CarFormView from './CarFormView';

const CarForm = ({ onAddCar }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onAddCar({ title, description, price: Number(price) });

        setTitle('');
        setDescription('');
        setPrice('');
    };

    return (
        <CarFormView
            title={title}
            setTitle={setTitle}
            description={description}
            setDescription={setDescription}
            price={price}
            setPrice={setPrice}
            handleSubmit={handleSubmit}
        />
    );
};

export default CarForm;
