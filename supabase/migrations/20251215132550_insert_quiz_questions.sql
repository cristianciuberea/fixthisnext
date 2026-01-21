/*
  # Insert Fix This Next Quiz Questions

  Inserts all 25 questions (5 levels × 5 questions) in Romanian
  based on the product brief specifications.
*/

INSERT INTO quiz_questions (level, level_index, question_text, question_number, weight) VALUES

-- Level 1: Sales (Vânzări)
('Sales', 1, 'Știi exact ce vânzări trebuie să realizeze firma pentru a-ți acoperi nevoile personale de trai?', 1, 1.0),
('Sales', 1, 'Atragi destui prospecți de calitate, care să-ți susțină vânzările minim necesare?', 2, 1.0),
('Sales', 1, 'Reușești lunar să transformi suficienți prospecți calificați, în clienți care să-ți susțină vânzările minim necesare?', 3, 1.0),
('Sales', 1, 'În ce măsură îți respecți angajamentele pe care ți le iei față de clienți?', 4, 1.0),
('Sales', 1, 'Clienții tăi își onorează în totalitate angajamentele financiare asumate față de tine?', 5, 1.0),

-- Level 2: Profit (Profit)
('Profit', 2, 'Îți achiți constant datoriile, în loc să le acumulezi?', 1, 1.0),
('Profit', 2, 'Ai marje sănătoase de profit pentru fiecare dintre produsele tale și cauți constant noi modalități de a le îmbunătăți?', 2, 1.0),
('Profit', 2, 'Clienții cumpără de la tine în repetate rânduri, în loc să recurgă la alte alternative?', 3, 1.0),
('Profit', 2, 'Atunci când te folosești de datorii, le folosești pentru a genera o profitabilitate mai mare, previzibilă?', 4, 1.0),
('Profit', 2, 'Afacerea dispune de rezerve suficiente de numerar, pentru a acoperi toate cheltuielile afacerii timp de trei luni sau mai mult?', 5, 1.0),

-- Level 3: Order (Ordine)
('Order', 3, 'Minimizarea efortului irosit – Ai o modalitate funcțională și pe care o folosești permanent pentru a reduce blocajele, încetinirile și ineficiențele?', 1, 1.0),
('Order', 3, 'Rolurile și responsabilitățile oamenilor corespund cu talentele lor unice?', 2, 1.0),
('Order', 3, 'Persoanele aflate cel mai aproape de o problemă sunt împuternicite să le rezolve?', 3, 1.0),
('Order', 3, 'Afacerea ta este proiectată încât să poată funcționa nestingherită atunci când anumiți angajați-cheie nu sunt disponibili?', 4, 1.0),
('Order', 3, 'Sunteți recunoscuți drept cel mai buni din domeniul vostru de activitate?', 5, 1.0),

-- Level 4: Impact (Impact)
('Impact', 4, 'Afacerea ta aduce o transformare în viața clienților, dincolo de o simplă tranzacție?', 1, 1.0),
('Impact', 4, 'Sunt toți angajații (inclusiv conducătorii) motivați mai mult de îndeplinirea misiunii decât de rolurile lor individuale?', 2, 1.0),
('Impact', 4, 'Visurile individuale ale oamenilor sunt aliniate cu viziunea de ansamblu a afacerii?', 3, 1.0),
('Impact', 4, 'Oamenilor tăi, clienților și comunității tale li se dă posibilitatea de a oferi atât feedback pozitiv, cât și negative, fără repercusiuni?', 4, 1.0),
('Impact', 4, 'Afacerea ta caută să colaboreze cu alte afaceri (inclusiv concurente) care deservesc aceeași bază de clienți, cu scopul de a îmbunătăți experiența clienților?', 5, 1.0),

-- Level 5: Legacy (Moștenire)
('Legacy', 5, 'Clienții vă apără, sprijină și ajută cu ardoare afacerea vostră?', 1, 1.0),
('Legacy', 5, 'Există un plan de succesiune a conducerii, pentru ca aceasta să rămână inovatoare?', 2, 1.0),
('Legacy', 5, 'Afacerea este promovată de indivizi din interiorul și din afara ei, fără să fie nevoie de îndrumare?', 3, 1.0),
('Legacy', 5, 'Afacerea ta are o viziune clară asupra viitorului și se adaptează în mod dinamic, în fiecare trimestru, pentru a transpune această viziune în rezultate?', 4, 1.0),
('Legacy', 5, 'Afacerea este proiectată în așa fel încât să se adapteze și să progreseze, găsind căi de îmbunătățire și de perfecționare?', 5, 1.0)

ON CONFLICT DO NOTHING;
