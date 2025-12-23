CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  customer_id VARCHAR(64),
  amount NUMERIC,
  status VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW()
);
