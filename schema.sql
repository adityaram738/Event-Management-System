CREATE DATABASE IF NOT EXISTS eventhub_db;
USE eventhub_db;

CREATE TABLE IF NOT EXISTS Venue (
    venue_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    capacity INT NOT NULL DEFAULT 100
);

CREATE TABLE IF NOT EXISTS Event (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) DEFAULT 'TECHNOLOGY
    description TEXT,
    date DATE NOT NULL,
    event_time VARCHAR(50) DEFAULT '10:00 AM',
    registration_deadline DATE,
    venue_id INT,
    fee DECIMAL(10,2) DEFAULT 0.00,
    status ENUM('Published', 'Draft') DEFAULT 'Published',
    FOREIGN KEY (venue_id) REFERENCES Venue(venue_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS Customer (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    usn VARCHAR(50) UNIQUE NOT NULL,
    department VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS Admin (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS Booking (
    booking_id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    customer_id INT NOT NULL,
    booking_date DATE DEFAULT (CURRENT_DATE),
    status ENUM('Confirmed', 'Pending', 'Cancelled') DEFAULT 'Confirmed',
    UNIQUE KEY unique_student_event (event_id, customer_id),
    FOREIGN KEY (event_id) REFERENCES Event(event_id) ON DELETE CASCADE,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Payment (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    amount DECIMAL(10,2) DEFAULT 0.00,
    payment_date DATE DEFAULT (CURRENT_DATE),
    payment_status ENUM('Completed', 'Pending', 'Refunded') DEFAULT 'Completed',
    FOREIGN KEY (booking_id) REFERENCES Booking(booking_id) ON DELETE CASCADE
);

DELIMITER //
CREATE TRIGGER after_booking_insert
AFTER INSERT ON Booking
FOR EACH ROW
BEGIN
    DECLARE event_fee DECIMAL(10,2);
    SELECT IFNULL(fee, 0.00) INTO event_fee FROM Event WHERE event_id = NEW.event_id;
    INSERT INTO Payment (booking_id, amount, payment_date, payment_status)
    VALUES (NEW.booking_id, event_fee, CURRENT_DATE, 'Completed');
END //
DELIMITER ;

DELIMITER //
CREATE PROCEDURE RegisterStudentForEvent(
    IN p_event_id INT,
    IN p_customer_id INT,
    OUT p_result VARCHAR(100)
)
BEGIN
    DECLARE v_capacity INT DEFAULT 100;
    DECLARE v_booked INT DEFAULT 0;
    DECLARE v_exists INT DEFAULT 0;

    SELECT COUNT(*) INTO v_exists
    FROM Booking
    WHERE event_id = p_event_id AND customer_id = p_customer_id AND status != 'Cancelled';

    IF v_exists > 0 THEN
        SET p_result = 'ALREADY_REGISTERED';
    ELSE
        SELECT IFNULL(v.capacity, 100) INTO v_capacity
        FROM Event e LEFT JOIN Venue v ON e.venue_id = v.venue_id
        WHERE e.event_id = p_event_id;

        SELECT COUNT(*) INTO v_booked
        FROM Booking
        WHERE event_id = p_event_id AND status != 'Cancelled';

        IF v_booked >= v_capacity THEN
            SET p_result = 'EVENT_FULL';
        ELSE
            INSERT INTO Booking (event_id, customer_id, booking_date, status)
            VALUES (p_event_id, p_customer_id, CURRENT_DATE, 'Confirmed');
            SET p_result = 'SUCCESS';
        END IF;
    END IF;
END //
DELIMITER ;

INSERT IGNORE INTO Venue (venue_id, name, location, capacity) VALUES
(1, 'Main Auditorium', 'Block A Ground Floor', 300),
(2, 'Design Lab', 'Innovation Wing 2nd Floor', 60),
(3, 'Open Air Theatre', 'Central Campus', 500),
(4, 'College Ground', 'North Campus', 400),
(5, 'Computer Centre', 'CS Block 1st Floor', 120),
(6, 'Seminar Hall', 'Admin Block', 150);

INSERT IGNORE INTO Event (event_id, title, category, description, date, event_time, venue_id, fee, status) VALUES
(1, 'Tech Innovation Summit', 'TECHNOLOGY', 'Explore emerging technologies, AI and the future of innovation.', '2026-12-18', '10:00 AM', 1, 0.00, 'Published'),
(2, 'UI/UX Design Workshop', 'WORKSHOP', 'Learn the foundations of user-centred design through hands-on activities.', '2026-12-20', '2:00 PM', 2, 100.00, 'Published'),
(3, 'Campus Cultural Fest', 'CULTURAL', 'A celebration of music, dance, creativity and campus community.', '2026-12-22', '5:00 PM', 3, 0.00, 'Published'),
(4, 'Inter-Department Football', 'SPORTS', 'Bring your team spirit and cheer for your department.', '2026-12-24', '9:00 AM', 4, 50.00, 'Published'),
(5, 'CodeSprint Hackathon', 'TECHNOLOGY', 'Collaborate, build a prototype and turn your ideas into solutions.', '2027-01-08', '8:30 AM', 5, 150.00, 'Published'),
(6, 'Career Readiness Session', 'WORKSHOP', 'Get practical guidance on resumes, interviews and career planning.', '2027-01-12', '11:00 AM', 6, 0.00, 'Published');
