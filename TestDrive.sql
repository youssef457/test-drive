-- phpMyAdmin SQL Dump
-- Base de données : `TestDrive`

CREATE TABLE IF NOT EXISTS `ville` (
  `idVille` int(11) NOT NULL AUTO_INCREMENT,
  `libVille` varchar(50) NOT NULL,
  PRIMARY KEY (`idVille`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=5;

INSERT INTO `ville` (`idVille`, `libVille`) VALUES
(1, 'Gafsa'),
(2, 'Kef'),
(3, 'Sousse'),
(4, 'Tunis');

CREATE TABLE IF NOT EXISTS `testeur` (
  `numPermis` varchar(8) NOT NULL,
  `nom` varchar(20) NOT NULL,
  `prenom` varchar(20) NOT NULL,
  `genre` char(1) NOT NULL,
  `idVille` int(11) NOT NULL,
  PRIMARY KEY (`numPermis`),
  KEY `idVille` (`idVille`),
  CONSTRAINT `testeur_ibfk_1` FOREIGN KEY (`idVille`) REFERENCES `ville` (`idVille`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS `modeleVoiture` (
  `idModele` varchar(10) NOT NULL,
  `libelle` varchar(50) NOT NULL,
  PRIMARY KEY (`idModele`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

INSERT INTO `modeleVoiture` (`idModele`, `libelle`) VALUES
('IRIS', 'WALLIS IRIS'),
('619', 'WALLIS 619'),
('216', 'WALLIS 216');

CREATE TABLE IF NOT EXISTS `evaluation` (
  `numPermis` varchar(8) NOT NULL,
  `idModele` varchar(10) NOT NULL,
  `dateTest` datetime NOT NULL,
  `securite` int(11) NOT NULL,
  `conduite` int(11) NOT NULL,
  `confort` int(11) NOT NULL,
  PRIMARY KEY (`numPermis`,`idModele`),
  KEY `idModele` (`idModele`),
  CONSTRAINT `evaluation_ibfk_1` FOREIGN KEY (`numPermis`) REFERENCES `testeur` (`numPermis`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `evaluation_ibfk_2` FOREIGN KEY (`idModele`) REFERENCES `modeleVoiture` (`idModele`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
