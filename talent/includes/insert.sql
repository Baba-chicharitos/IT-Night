CREATE USER 'app'@'localhost' IDENTIFIED BY 'Lugame@98';
GRANT SELECT, INSERT ON *.* TO 'app'@'localhost';
FLUSH PRIVILEGES;

USE NDLI;

INSERT INTO langue (langue) VALUES ('Afar'), ('Abkhaze'), ('Avestique'), ('Afrikaans'), ('Akan'), ('Amharique'), ('Aragonais'), ('Arabe'), ('Assamais'), ('Avar'), ('Aymara'),
('Azéri'), ('Bachkir'), ('Biélorusse'), ('Bulgare'), ('Bihari'), ('Bambara'), ('Bengali'), ('Tibétain'), ('Breton'), ('Bosniaque'), ('Catalan'), ('Tchétchène'), ('Chamorro'),
('Corse'),  ('Cree'), ('Tchèque'), ('Valaque / Moldave'), ('Gallois'), ('Danois'), ('Allemand'), ('Grec'), ('Anglais'), ('Espéranto'), ('Espagnol'), ('Estonien'), ('Basque'),
('Persan'), ('Foula'), ('Finnois'), ('Fidjien'), ('Féroïen'), ('Français'), ('Frison occidental'), ('Irlandais'), ('Gaélique écossais'), ('Galicien'), ('Guarani'), ('Gujarati'),
('Manx'), ('Haoussa'), ('Hébreu'), ('Hindi'), ('Hiri motu'), ('Croate'), ('Haïtien'), ('Hongrois'), ('Arménien'), ('Héréro'), ('Interlingua'), ('Indonésien'), ('Interlingue'),
('Igbo'), ('Inupiak'), ('Ido'), ('Islandais'), ('Italien'), ('Inuktitut'), ('Japonais'), ('Javanais'), ('Géorgien'), ('Kongo'), ('Kikuyu'), ('Kuanyama'), ('Kazakh'), ('Groenlandais'),
('Khmer central'), ('Kannada'), ('Coréen'), ('Kanouri'), ('Cachemiri'), ('Kurde'), ('Komi'), ('Cornique'), ('Kirghize'), ('Latin'), ('Luxembourgeois'), ('Ganda'), ('Limbourgeois'),
('Lingala'), ('Laotien'), ('Lituanien'), ('Luba-katanga'), ('Letton'), ('Malagasy'), ('Marshallais'), ('Māori'), ('Macédonien'), ('Malayalam'), ('Mongol'), ('Marathe'), ('Malais'),
('Maltais'), ('Birman'), ('Nauruan'), ('Navajo'), ('Ndébélé du Sud'), ('Ndonga'), ('Népalais'), ('Néerlandais'), ('Norvégien bokmål'), ('Norvégien nynorsk'), ('N’Ko'), ('Ossète'),
('Ojibwé'), ('Oromo'), ('Oriya'), ('Ossète digor'), ('Pendjabi'), ('Pali'), ('Polonais'), ('Pachto'), ('Portugais'), ('Quechua'), ('Reto-romanche'), ('Rundi'), ('Roumain'),
('Russe'), ('Kinyarwanda'), ('Sanskrit'), ('Sarde'), ('Sindhi'), ('Sami du Nord'), ('Sango'), ('Serbo-croate'), ('Cingalais'), ('Slovaque'), ('Slovène'), ('Samoan'), ('Shona'),
('Somali'), ('Albanais'), ('Serbe'), ('Swati'), ('Sotho du Sud'), ('Soudanais'), ('Suédois'), ('Swahili'), ('Tamil'), ('Télougou'), ('Tadjik'), ('Thaï'), ('Tigrigna'), ('Turkmène'),
('Tagalog'), ('Tswana'), ('Tonga'), ('Turc'), ('Tsonga'), ('Tatar'), ('Twi'), ('Tahïtien'), ('Ouïghour'), ('Ukrainien'), ('Ourdou'), ('Ouzbek'), ('Venda'), ('Vietnamien'), ('Volapük'),
('Valaque'), ('Wallon'), ('Wolof'), ('Xhosa'), ('Yiddish'), ('Yoruba'), ('Zhuang'), ('Chinois'), ('Zoulou');

INSERT INTO user_(login, password, name) VALUES ("admin", "admin", "administrateur");