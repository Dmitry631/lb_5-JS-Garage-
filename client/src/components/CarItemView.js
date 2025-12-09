import React from 'react';

const CarItemView = ({ car, onDelete, isExpanded, toggleExpand }) => {
    return (
        <div
            className={`car-card ${isExpanded ? 'expanded' : ''}`}
            onClick={toggleExpand}
        >
            <div className="car-header">
                <h4 className="car-title" title={car.title}>
                    {car.title}
                </h4>

                {car.price > 0 && (
                    <span className="car-price">
                        ${car.price.toLocaleString()}
                    </span>
                )}
            </div>

            <div className="car-body">
                {car.description && (
                    <p className="car-desc">
                        {car.description}
                    </p>
                )}
            </div>

            <span className="car-date">
                {new Date(car.createdAt).toLocaleDateString()}
            </span>

            <button
                className="delete-btn"
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete(car._id);
                }}
            >
                &times;
            </button>
        </div>
    );
};

export default CarItemView;
