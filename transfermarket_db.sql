
-- Transfermarket DB - Luís Tozzi

CREATE DATABASE IF NOT EXISTS transfermarket_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE transfermarket_db;

-- Tabela: players

DROP TABLE IF EXISTS players;

CREATE TABLE players (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nome          VARCHAR(100)    NOT NULL,
  idade         INT             NOT NULL,
  nacionalidade VARCHAR(80)     NOT NULL,
  clube         VARCHAR(100)    NOT NULL,
  valor_mercado DECIMAL(15, 2)  NOT NULL DEFAULT 0,
  posicao       VARCHAR(50)     NOT NULL,
  foto_url      VARCHAR(500)    DEFAULT NULL,
  carreira      TEXT            DEFAULT NULL,
  criado_em     TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dados 

INSERT INTO players (nome, idade, nacionalidade, clube, valor_mercado, posicao, foto_url, carreira) VALUES
(
  'Vinicius Junior',
  24,
  'Brasileira',
  'Real Madrid',
  180000000.00,
  'Atacante',
  'https://img.a.transfermarkt.technology/portrait/big/371998-1695292134.jpg',
  'Flamengo (2017-2018) → Real Madrid (2018-presente). Campeão da Champions League em 2022 e 2024. Finalista da Bola de Ouro 2022.'
),
(
  'Rodri',
  28,
  'Espanhola',
  'Manchester City',
  150000000.00,
  'Meio-campo',
  'https://img.a.transfermarkt.technology/portrait/big/357565-1695307836.jpg',
  'Villarreal (2015-2017) → Atlético de Madrid (2017-2019) → Manchester City (2019-presente). Bola de Ouro 2024.'
),
(
  'Erling Haaland',
  24,
  'Norueguesa',
  'Manchester City',
  200000000.00,
  'Centroavante',
  'https://img.a.transfermarkt.technology/portrait/big/418560-1695292465.jpg',
  'Molde (2017-2019) → RB Salzburg (2019-2020) → Borussia Dortmund (2020-2022) → Manchester City (2022-presente).'
),
(
  'Kylian Mbappé',
  26,
  'Francesa',
  'Real Madrid',
  180000000.00,
  'Atacante',
  'https://img.a.transfermarkt.technology/portrait/big/342229-1695290431.jpg',
  'AS Monaco (2015-2017) → Paris Saint-Germain (2017-2024) → Real Madrid (2024-presente). Campeão do Mundo 2018.'
),
(
  'Pedri',
  22,
  'Espanhola',
  'Barcelona',
  120000000.00,
  'Meia',
  'https://img.a.transfermarkt.technology/portrait/big/557674-1695293726.jpg',
  'Las Palmas B (2019-2020) → Barcelona (2020-presente). Melhor jovem do Euro 2020. Indicado à Bola de Ouro 2021.'
),
(
  'Raphinha',
  28,
  'Brasileira',
  'Barcelona',
  80000000.00,
  'Atacante',
  'https://img.a.transfermarkt.technology/portrait/big/465380-1695291345.jpg',
  'Vitória Guimarães (2017-2018) → Rennes (2018-2020) → Leeds United (2020-2022) → Barcelona (2022-presente).'
),
(
  'Lautaro Martínez',
  27,
  'Argentina',
  'Inter de Milão',
  110000000.00,
  'Centroavante',
  'https://img.a.transfermarkt.technology/portrait/big/406625-1695292870.jpg',
  'Racing Club (2015-2018) → Inter de Milão (2018-presente). Campeão do Mundo 2022 e Copa América 2024.'
),
(
  'Bukayo Saka',
  23,
  'Inglesa',
  'Arsenal',
  150000000.00,
  'Ponta-direita',
  'https://img.a.transfermarkt.technology/portrait/big/505671-1695291678.jpg',
  'Arsenal (2018-presente). Revelação do Arsenal com apenas 16 anos. Titular absoluto da seleção inglesa.'
);
