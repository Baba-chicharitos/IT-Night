CREATE DATABASE NDLI;
USE NDLI;

CREATE TABLE user_(
    id INT PRIMARY KEY AUTO_INCREMENT,
    login VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(50)  NOT NULL,
    name VARCHAR(50)  NOT NULL,
    pp VARCHAR(200) DEFAULT 'default.png',
    passiont VARCHAR(600) DEFAULT NULL,
    projet_perso VARCHAR(600) DEFAULT NULL,
    projet_professionel VARCHAR(600) DEFAULT NULL,
    reponse VARCHAR(500) DEFAULT NULL
)ENGINE=INNODB;

CREATE TABLE competence(
    id INT PRIMARY KEY AUTO_INCREMENT,
    label VARCHAR(120) UNIQUE
)ENGINE=INNODB;

CREATE TABLE langue(
    id INT PRIMARY KEY AUTO_INCREMENT,
    langue VARCHAR(140) UNIQUE
)ENGINE=INNODB;

CREATE TABLE langue_user(
    id_user INT,
    id_langue INT,
    PRIMARY KEY(id_user, id_langue),
    FOREIGN KEY(id_user) REFERENCES user_(id),
    FOREIGN KEY(id_langue) REFERENCES langue(id)
)ENGINE=INNODB;

CREATE TABLE competence_user(
    id_user INT,
    id_competence INT,
    PRIMARY KEY(id_user, id_competence),
    FOREIGN KEY(id_user) REFERENCES user_(id),
    FOREIGN KEY(id_competence) REFERENCES competence(id)
)ENGINE=INNODB;