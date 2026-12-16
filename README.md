# Vehicle Test Drive & Evaluation Web Application (`TestDrive`)

A web application built with **HTML, CSS, JavaScript, PHP, and MySQL** allowing a car dealership to register test drivers, record vehicle test-drive evaluations across safety, driving, and comfort criteria, and display annual evaluation statistics.

---

## Project Structure

### Original Files (Preserved)
* **`index.html`** — Main entry page containing the header (*"Test drive"*), navigation sidebar (`Enregistrement d’un testeur`, `Evaluation d’un modèle`, `Bilan des évaluations`), and main display `<iframe>` (`zone2`).
* **`enregistrement.html`** — Test driver registration form (`numPermis`, `nomPilote`, `prenomPilote`, `Genre`, `ville`) validated by `verif1()`.
* **`enregistrement.php`** — Server-side script checking if the driver's license number (`numPermis`) already exists in `testeur` before inserting the new driver record.
* **`evaluation.html`** — Vehicle model evaluation form (`numPermis`, `mod`, `sec`, `cond`, `conf`, `nepasrobot`) validated by `verif2()`.
* **`evaluation.php`** — Server-side script checking if the driver is registered and hasn't already evaluated the selected model before inserting the evaluation into `evaluation`.
* **`controles.js`** — Client-side JavaScript validation containing `uniquementLettres()`, `verif1()`, and `verif2()`.
* **`mesStyles.css`** — Application stylesheet defining the layout, input highlights, and alignment classes.

### Added Files (Missing from Project)
* **`bilan.php`** *(Added)* — Referenced in `index.html`; displays the average scores for safety, driving, and comfort along with the total test count for each vehicle model tested during the current year.
* **`TestDrive.sql`** *(Added)* — Database schema and initial data dump defining the `ville`, `testeur`, `modeleVoiture`, and `evaluation` tables with primary and foreign key constraints.
* **`README.md`** *(Added)* — Project documentation.

---

## Database Schema (`TestDrive`)

1. **`ville`**
   * `idVille` (`int(11)`, Primary Key, `AUTO_INCREMENT`)
   * `libVille` (`varchar(50)`)

2. **`testeur`**
   * `numPermis` (`varchar(8)`, Primary Key — format `xx/xxxxx`)
   * `nom` (`varchar(20)`)
   * `prenom` (`varchar(20)`)
   * `genre` (`char(1)` — `'F'` or `'M'`)
   * `idVille` (`int(11)`, Foreign Key → `ville.idVille`)

3. **`modeleVoiture`**
   * `idModele` (`varchar(10)`, Primary Key — `'IRIS'`, `'619'`, `'216'`)
   * `libelle` (`varchar(50)`)

4. **`evaluation`**
   * `numPermis` (`varchar(8)`, Primary Key, Foreign Key → `testeur.numPermis`)
   * `idModele` (`varchar(10)`, Primary Key, Foreign Key → `modeleVoiture.idModele`)
   * `dateTest` (`datetime`)
   * `securite` (`int(11)`)
   * `conduite` (`int(11)`)
   * `confort` (`int(11)`)

---

## Setup & Installation

1. Start a local PHP/MySQL server environment (**EasyPHP**, **WAMP**, or **XAMPP** supporting PHP 5.x `mysql_*` functions).
2. Place all project files inside your web server root folder (e.g., `www/` or `htdocs/`).
3. Open **phpMyAdmin** (`http://127.0.0.1/phpmyadmin`), create a database named `TestDrive`, and import `TestDrive.sql`.
4. Open `http://localhost/<project-folder>/index.html` in your browser.
