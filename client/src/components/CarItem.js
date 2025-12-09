import React, { useState } from 'react';
import CarItemView from './CarItemView';

const CarItem = ({ car, onDelete }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleExpand = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <CarItemView
            car={car}
            onDelete={onDelete}
            isExpanded={isExpanded}
            toggleExpand={toggleExpand}
        />
    );
};

export default CarItem;
