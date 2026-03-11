CREATE DATABASE ticket_booking;

USE ticket_booking;

CREATE TABLE users(
id BIGINT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
email VARCHAR(100) UNIQUE,
password VARCHAR(255),
role VARCHAR(20),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE theaters(
id BIGINT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
city VARCHAR(100),
latitude DOUBLE,
longitude DOUBLE
);

CREATE TABLE movies(
id BIGINT AUTO_INCREMENT PRIMARY KEY,
title VARCHAR(100),
description TEXT,
duration INT,
language VARCHAR(50),
poster_url VARCHAR(255)
);

CREATE TABLE shows(
id BIGINT AUTO_INCREMENT PRIMARY KEY,
movie_id BIGINT,
theater_id BIGINT,
show_time DATETIME,
price DOUBLE
);

CREATE TABLE seats(
id BIGINT AUTO_INCREMENT PRIMARY KEY,
show_id BIGINT,
seat_number VARCHAR(10),
status VARCHAR(20)
);

CREATE TABLE bookings(
id BIGINT AUTO_INCREMENT PRIMARY KEY,
user_id BIGINT,
show_id BIGINT,
total_amount DOUBLE,
booking_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE booked_seats(
id BIGINT AUTO_INCREMENT PRIMARY KEY,
booking_id BIGINT,
seat_number VARCHAR(10)
);

show tables;
select * from movie;
select * from theatre;