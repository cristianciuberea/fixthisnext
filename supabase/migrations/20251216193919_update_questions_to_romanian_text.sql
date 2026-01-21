/*
  # Update Quiz Questions to Romanian Text

  1. Changes
    - Updates existing quiz questions with new Romanian text
    - Preserves question IDs to maintain integrity with user responses
    - Updates all 25 questions across 5 levels based on Fix This Next methodology
  
  2. Security
    - No changes to RLS policies
    - Maintains referential integrity with quiz_responses table
  
  3. Important Notes
    - User responses remain intact and linked to correct questions
    - Only question_text is updated, IDs and structure remain the same
*/

-- Update Level 1: Sales (Vânzări)
UPDATE quiz_questions 
SET question_text = 'Știi exact ce vânzări trebuie să realizeze firma pentru a-ți acoperi nevoile personale de trai?'
WHERE level = 'Sales' AND question_number = 1;

UPDATE quiz_questions 
SET question_text = 'Atragi destui prospecți de calitate, care să-ți susțină vânzările minim necesare?'
WHERE level = 'Sales' AND question_number = 2;

UPDATE quiz_questions 
SET question_text = 'Reușești lunar să transformi suficienți prospecți calificați, în clienți care să-ți susțină vânzările minim necesare?'
WHERE level = 'Sales' AND question_number = 3;

UPDATE quiz_questions 
SET question_text = 'În ce măsură îți respecți angajamentele pe care ți le iei față de clienți?'
WHERE level = 'Sales' AND question_number = 4;

UPDATE quiz_questions 
SET question_text = 'Clienții tăi își onorează în totalitate angajamentele financiare asumate față de tine?'
WHERE level = 'Sales' AND question_number = 5;

-- Update Level 2: Profit (Profit)
UPDATE quiz_questions 
SET question_text = 'Îți achiți constant datoriile, în loc să le acumulezi?'
WHERE level = 'Profit' AND question_number = 1;

UPDATE quiz_questions 
SET question_text = 'Ai marje sănătoase de profit pentru fiecare dintre produsele tale și cauți constant noi modalități de a le îmbunătăți?'
WHERE level = 'Profit' AND question_number = 2;

UPDATE quiz_questions 
SET question_text = 'Clienții cumpără de la tine în repetate rânduri, în loc să recurgă la alte alternative?'
WHERE level = 'Profit' AND question_number = 3;

UPDATE quiz_questions 
SET question_text = 'Atunci când te folosești de datorii, le folosești pentru a genera o profitabilitate mai mare, previzibilă?'
WHERE level = 'Profit' AND question_number = 4;

UPDATE quiz_questions 
SET question_text = 'Afacerea dispune de rezerve suficiente de numerar, pentru a acoperi toate cheltuielile afacerii timp de trei luni sau mai mult?'
WHERE level = 'Profit' AND question_number = 5;

-- Update Level 3: Order (Ordine)
UPDATE quiz_questions 
SET question_text = 'Minimizarea efortului irosit – Ai o modalitate funcțională și pe care o folosești permanent pentru a reduce blocajele, încetinirile și ineficiențele?'
WHERE level = 'Order' AND question_number = 1;

UPDATE quiz_questions 
SET question_text = 'Rolurile și responsabilitățile oamenilor corespund cu talentele lor unice?'
WHERE level = 'Order' AND question_number = 2;

UPDATE quiz_questions 
SET question_text = 'Persoanele aflate cel mai aproape de o problemă sunt împuternicite să le rezolve?'
WHERE level = 'Order' AND question_number = 3;

UPDATE quiz_questions 
SET question_text = 'Afacerea ta este proiectată încât să poată funcționa nestingherită atunci când anumiți angajați-cheie nu sunt disponibili?'
WHERE level = 'Order' AND question_number = 4;

UPDATE quiz_questions 
SET question_text = 'Sunteți recunoscuți drept cel mai buni din domeniul vostru de activitate?'
WHERE level = 'Order' AND question_number = 5;

-- Update Level 4: Impact (Impact)
UPDATE quiz_questions 
SET question_text = 'Afacerea ta aduce o transformare în viața clienților, dincolo de o simplă tranzacție?'
WHERE level = 'Impact' AND question_number = 1;

UPDATE quiz_questions 
SET question_text = 'Sunt toți angajații (inclusiv conducătorii) motivați mai mult de îndeplinirea misiunii decât de rolurile lor individuale?'
WHERE level = 'Impact' AND question_number = 2;

UPDATE quiz_questions 
SET question_text = 'Visurile individuale ale oamenilor sunt aliniate cu viziunea de ansamblu a afacerii?'
WHERE level = 'Impact' AND question_number = 3;

UPDATE quiz_questions 
SET question_text = 'Oamenilor tăi, clienților și comunității tale li se dă posibilitatea de a oferi atât feedback pozitiv, cât și negative, fără repercusiuni?'
WHERE level = 'Impact' AND question_number = 4;

UPDATE quiz_questions 
SET question_text = 'Afacerea ta caută să colaboreze cu alte afaceri (inclusiv concurente) care deservesc aceeași bază de clienți, cu scopul de a îmbunătăți experiența clienților?'
WHERE level = 'Impact' AND question_number = 5;

-- Update Level 5: Legacy (Moștenire)
UPDATE quiz_questions 
SET question_text = 'Clienții vă apără, sprijină și ajută cu ardoare afacerea vostră?'
WHERE level = 'Legacy' AND question_number = 1;

UPDATE quiz_questions 
SET question_text = 'Există un plan de succesiune a conducerii, pentru ca aceasta să rămână inovatoare?'
WHERE level = 'Legacy' AND question_number = 2;

UPDATE quiz_questions 
SET question_text = 'Afacerea este promovată de indivizi din interiorul și din afara ei, fără să fie nevoie de îndrumare?'
WHERE level = 'Legacy' AND question_number = 3;

UPDATE quiz_questions 
SET question_text = 'Afacerea ta are o viziune clară asupra viitorului și se adaptează în mod dinamic, în fiecare trimestru, pentru a transpune această viziune în rezultate?'
WHERE level = 'Legacy' AND question_number = 4;

UPDATE quiz_questions 
SET question_text = 'Afacerea este proiectată în așa fel încât să se adapteze și să progreseze, găsind căi de îmbunătățire și de perfecționare?'
WHERE level = 'Legacy' AND question_number = 5;
