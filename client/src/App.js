import React, { useState, useEffect } from 'react';
import CarForm from './components/CarForm';
import CarColumn from './components/CarColumn';
import './App.css';

function App() {
  const [cars, setCars] = useState([]);


  useEffect(() => {
    fetch('/api/cars')
      .then(res => res.json())
      .then(data => setCars(data))
      .catch(err => console.error(err));
  }, []);

  const addCar = async (carData) => {
    try {
      const res = await fetch('/api/cars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(carData),
      });
      const newCar = await res.json();
      setCars([newCar, ...cars]);
    } catch (err) {
      console.error('ERROR (ADD)', err);
    }
  };

  const deleteCar = async (id) => {
    try {
      await fetch(`/api/cars/${id}`, { method: 'DELETE' });
      setCars(cars.filter((c) => c._id !== id));
    } catch (err) {
      console.error('ERROR (DELETE)', err);
    }
  };


  const getCarsByCategory = (cat) => cars.filter(c => c.category === cat);

  return (
    <div className="app-container">
      <header>
        <h1>Car manager</h1>
      </header>

      <CarForm onAddCar={addCar} />

      <div className="garage-grid">
        <CarColumn
          categoryName="Mercedes"
          cars={getCarsByCategory('Mercedes')}
          onDelete={deleteCar}
        />
        <CarColumn
          categoryName="BMW"
          cars={getCarsByCategory('BMW')}
          onDelete={deleteCar}
        />
        <CarColumn
          categoryName="Audi"
          cars={getCarsByCategory('Audi')}
          onDelete={deleteCar}
        />
        <CarColumn
          categoryName="Other"
          cars={getCarsByCategory('Other')}
          onDelete={deleteCar}
        />
      </div>
    </div>
  );
}

export default App;
