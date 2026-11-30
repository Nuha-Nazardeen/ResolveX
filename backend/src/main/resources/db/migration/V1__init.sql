CREATE TABLE departments(id BIGSERIAL PRIMARY KEY,name VARCHAR(80) UNIQUE NOT NULL,head VARCHAR(80));
CREATE TABLE categories(id BIGSERIAL PRIMARY KEY,name VARCHAR(60) UNIQUE NOT NULL,description VARCHAR(200));
CREATE TABLE sla_policies(id BIGSERIAL PRIMARY KEY,priority VARCHAR(10) UNIQUE NOT NULL,response_minutes INT NOT NULL,resolution_minutes INT NOT NULL);
CREATE TABLE users(id BIGSERIAL PRIMARY KEY,name VARCHAR(100) NOT NULL,email VARCHAR(150) UNIQUE NOT NULL,password VARCHAR(100) NOT NULL,
 role VARCHAR(10) NOT NULL CHECK(role IN('EMPLOYEE','AGENT','ADMIN')),department VARCHAR(80) REFERENCES departments(name),active BOOLEAN NOT NULL DEFAULT TRUE);
CREATE SEQUENCE ticket_seq START 1001;
CREATE TABLE tickets(id BIGINT PRIMARY KEY DEFAULT nextval('ticket_seq'),title VARCHAR(200) NOT NULL,description TEXT NOT NULL,
 priority VARCHAR(10) NOT NULL,status VARCHAR(12) NOT NULL,category VARCHAR(60) NOT NULL REFERENCES categories(name),department VARCHAR(80) NOT NULL REFERENCES departments(name),
 requester_id BIGINT NOT NULL REFERENCES users(id),agent_id BIGINT REFERENCES users(id),created_at TIMESTAMP NOT NULL DEFAULT now(),sla_due TIMESTAMP);
CREATE INDEX idx_tickets_status ON tickets(status);CREATE INDEX idx_tickets_requester ON tickets(requester_id);CREATE INDEX idx_tickets_agent ON tickets(agent_id);
CREATE TABLE comments(id BIGSERIAL PRIMARY KEY,ticket_id BIGINT NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,user_id BIGINT NOT NULL REFERENCES users(id),message TEXT NOT NULL,created_at TIMESTAMP NOT NULL DEFAULT now());
CREATE TABLE ticket_history(id BIGSERIAL PRIMARY KEY,ticket_id BIGINT NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,status VARCHAR(12) NOT NULL,changed_by BIGINT NOT NULL REFERENCES users(id),changed_at TIMESTAMP NOT NULL DEFAULT now());
CREATE TABLE notifications(id BIGSERIAL PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id),message VARCHAR(300) NOT NULL,is_read BOOLEAN NOT NULL DEFAULT FALSE,created_at TIMESTAMP NOT NULL DEFAULT now());
CREATE TABLE audit_logs(id BIGSERIAL PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id),action VARCHAR(300) NOT NULL,created_at TIMESTAMP NOT NULL DEFAULT now());
INSERT INTO departments(name,head) VALUES('Finance','Kamal D.'),('HR','Nadia R.'),('IT Support','Sara Admin'),('Sales','Dinesh P.');
INSERT INTO categories(name,description) VALUES('Hardware','Laptops, printers, peripherals'),('Software','Installs and licences'),('Network','VPN, Wi-Fi, outages'),('Access','Accounts and permissions');
INSERT INTO sla_policies(priority,response_minutes,resolution_minutes) VALUES('CRITICAL',15,240),('HIGH',60,480),('MEDIUM',240,1440),('LOW',480,4320);
