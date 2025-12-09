import React from 'react';
import CarColumnView from './CarColumnView';

const CarColumn = ({ categoryName, cars, onDelete }) => {
    return (
        <CarColumnView
            categoryName={categoryName}
            cars={cars}
            onDelete={onDelete}
        />
    );
};

export default CarColumn;
