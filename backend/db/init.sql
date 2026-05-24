SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE trains (
  id INT AUTO_INCREMENT PRIMARY KEY,
  number VARCHAR(20) NOT NULL,
  departure_city VARCHAR(100) NOT NULL,
  arrival_city VARCHAR(100) NOT NULL,
  departure_time DATETIME NOT NULL,
  duration VARCHAR(50) NOT NULL
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  train_id INT NOT NULL,
  wagon_number INT NOT NULL,
  seat_number INT NOT NULL,
  passenger_name VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_bookings_train
    FOREIGN KEY (train_id)
    REFERENCES trains(id)
    ON DELETE CASCADE
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO trains (
  number,
  departure_city,
  arrival_city,
  departure_time,
  duration
)
VALUES
('043К', 'Київ', 'Львів', '2026-05-25 08:30:00', '6 год 20 хв'),
('081Л', 'Львів', 'Одеса', '2026-05-26 21:10:00', '10 год 40 хв'),
('715К', 'Львів', 'Київ', '2026-05-25 06:45:00', '5 год 10 хв'),
('091О', 'Одеса', 'Київ', '2026-05-27 14:20:00', '7 год 30 хв'),
('120Л', 'Львів', 'Харків', '2026-05-28 18:00:00', '12 год 15 хв'),
('007К', 'Київ', 'Чернівці', '2026-05-29 23:15:00', '9 год 40 хв'),
('050Д', 'Дніпро', 'Львів', '2026-05-30 16:40:00', '14 год 05 хв'),
('105Х', 'Харків', 'Одеса', '2026-05-31 09:50:00', '11 год 25 хв'),
('221У', 'Ужгород', 'Київ', '2026-06-01 20:30:00', '11 год 50 хв'),
('014С', 'Київ', 'Суми', '2026-06-02 07:10:00', '5 год 35 хв'),
('099Л', 'Львів', 'Дніпро', '2026-06-03 13:25:00', '15 год 00 хв'),
('032К', 'Київ', 'Івано-Франківськ', '2026-06-04 19:45:00', '9 год 20 хв')