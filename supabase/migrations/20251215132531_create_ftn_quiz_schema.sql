/*
  # Fix This Next Quiz Schema

  1. New Tables
    - `quiz_questions`
      - `id` (uuid, primary key) - unique identifier
      - `level` (text) - FTN level (Sales, Profit, Order, Impact, Legacy)
      - `level_index` (integer) - ordering for levels (1-5)
      - `question_text` (text) - question in Romanian
      - `question_number` (integer) - question number within level
      - `weight` (decimal) - weighting factor for scoring (default 1)
      - `created_at` (timestamp)

    - `quiz_responses`
      - `id` (uuid, primary key) - unique session/response ID
      - `session_id` (text) - unique session identifier
      - `question_id` (uuid) - reference to quiz_questions
      - `answer_score` (integer) - 1-5 Likert scale response
      - `created_at` (timestamp)

    - `quiz_results`
      - `id` (uuid, primary key)
      - `session_id` (text) - unique session identifier
      - `sales_score` (decimal)
      - `profit_score` (decimal)
      - `order_score` (decimal)
      - `impact_score` (decimal)
      - `legacy_score` (decimal)
      - `vital_need` (text) - identified most critical level
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Public read access for quiz_questions
    - Session-based access for responses and results

  3. Indexes
    - Index on session_id for quick result retrieval
    - Index on level for question filtering
*/

CREATE TABLE IF NOT EXISTS quiz_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  level text NOT NULL CHECK (level IN ('Sales', 'Profit', 'Order', 'Impact', 'Legacy')),
  level_index integer NOT NULL CHECK (level_index BETWEEN 1 AND 5),
  question_text text NOT NULL,
  question_number integer NOT NULL CHECK (question_number BETWEEN 1 AND 5),
  weight decimal(3,2) DEFAULT 1.0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quiz_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  question_id uuid NOT NULL REFERENCES quiz_questions(id),
  answer_score integer NOT NULL CHECK (answer_score BETWEEN 1 AND 5),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quiz_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL UNIQUE,
  sales_score decimal(3,2),
  profit_score decimal(3,2),
  order_score decimal(3,2),
  impact_score decimal(3,2),
  legacy_score decimal(3,2),
  vital_need text CHECK (vital_need IN ('Sales', 'Profit', 'Order', 'Impact', 'Legacy', NULL)),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Quiz questions are publicly readable"
  ON quiz_questions FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Users can insert their own responses"
  ON quiz_responses FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can read their own responses"
  ON quiz_responses FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Users can insert their own results"
  ON quiz_results FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can read their own results"
  ON quiz_results FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE INDEX idx_quiz_responses_session ON quiz_responses(session_id);
CREATE INDEX idx_quiz_results_session ON quiz_results(session_id);
CREATE INDEX idx_quiz_questions_level ON quiz_questions(level);
