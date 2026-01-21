/*
  # Add knowledge source tracking

  1. Changes
    - Add `knowledge_source` column to `quiz_responses` table
      - Stores the source of knowledge for each response
      - Valid values: 'intuition', 'experience', 'business_metrics', 'historical_knowledge', 'accounting_data'
      - Required field (NOT NULL)

  2. Notes
    - Uses CHECK constraint to ensure valid values
    - This helps understand the confidence and basis of user responses
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quiz_responses' AND column_name = 'knowledge_source'
  ) THEN
    ALTER TABLE quiz_responses
    ADD COLUMN knowledge_source text NOT NULL DEFAULT 'intuition'
    CHECK (knowledge_source IN ('intuition', 'experience', 'business_metrics', 'historical_knowledge', 'accounting_data'));
  END IF;
END $$;
