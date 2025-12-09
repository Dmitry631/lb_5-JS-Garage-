import React from 'react';

const CarFormView = ({ title, setTitle, price, setPrice, description, setDescription, handleSubmit }) => {
    return (
        <form onSubmit={handleSubmit} className="car-form">
            <div className="form-row">
                <input
                    type="text"
                    placeholder="Car name"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="form-name-input"
                />
                <input
                    type="number"
                    placeholder="Price ($)"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="form-price-input"
                />
            </div>
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Description (year...)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="form-description-input"
                />
            </div>
            <button type="submit" className="add-btn">ADD to garage</button>
        </form>
    );
};

export default CarFormView;
