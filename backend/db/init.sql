CREATE TABLE trains (
  id INT AUTO_INCREMENT PRIMARY KEY,
  number VARCHAR(20) NOT NULL,
  departure_city VARCHAR(100) NOT NULL,
  arrival_city VARCHAR(100) NOT NULL,
  departure_time DATETIME NOT NULL,
  duration VARCHAR(50) NOT NULL
);

CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  train_id INT NOT NULL,
  wagon_number INT NOT NULL,
  seat_number INT NOT NULL,
  passenger_name VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO trains (
  number,
  departure_city,
  arrival_city,
  departure_time,
  duration
)
VALUES
('043К', 'Київ', 'Львів', '2026-05-25 08:30:00', '6 год 20 хв'),
('081Л', 'Львів', 'Одеса', '2026-05-26 21:10:00', '10 год 40 хв');