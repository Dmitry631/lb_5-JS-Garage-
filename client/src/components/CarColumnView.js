import React from 'react';
import CarItem from './CarItem'; 

const CarColumnView = ({ categoryName, cars, onDelete }) => {
    return (
        <div className="car-column">
            <h3>{categoryName} <span className="count">({cars.length})</span></h3>

            <div className="column-content">
                {cars.length === 0 ? (
                    <p className="empty-msg">Пусто</p>
                ) : (
                    cars.map((car) => (
                        <CarItem
                            key={car._id}
                            car={car}
                            onDelete={onDelete}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default CarColumnView;
