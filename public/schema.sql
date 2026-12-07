-- Daygrid Calendar MySQL Schema & Seed Data
CREATE DATABASE IF NOT EXISTS `daygrid`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `daygrid`;

CREATE TABLE IF NOT EXISTS `calendar_items` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `type` ENUM('event', 'task') NOT NULL DEFAULT 'event',
  `date` DATE NOT NULL,
  `time` VARCHAR(5) DEFAULT NULL,
  `end_time` VARCHAR(5) DEFAULT NULL,
  `title` VARCHAR(255) NOT NULL,
  `category` ENUM('work', 'study', 'personal') NOT NULL DEFAULT 'work',
  `notes` TEXT DEFAULT NULL,
  `done` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_calendar_date` (`date`),
  INDEX `idx_calendar_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO `calendar_items` (`id`, `type`, `date`, `time`, `end_time`, `title`, `category`, `notes`, `done`) VALUES
  ('1',  'event', '2026-12-01', '09:30', '10:15', 'Design Systems Standup',        'work',     'Studio B / Meet', 0),
  ('2',  'task',  '2026-12-01', NULL,    NULL,    'Review CS 302 lecture notes',   'study',    NULL,              1),
  ('3',  'event', '2026-12-02', '14:00', '15:30', 'Linear Algebra Seminar',        'study',    'Hall 402',        0),
  ('4',  'task',  '2026-12-02', NULL,    NULL,    'Book dentist checkup',          'personal', NULL,              1),
  ('5',  'event', '2026-12-03', '11:00', '12:00', 'Q4 Roadmap Review',             'work',     'Product Team',    0),
  ('6',  'task',  '2026-12-03', NULL,    NULL,    'Submit Problem Set 7',          'study',    NULL,              1),
  ('7',  'event', '2026-12-04', '18:00', '19:00', 'Evening Run & Mobility',        'personal', 'River Trail',     0),
  ('8',  'event', '2026-12-07', '09:00', '09:45', 'Weekly Product Sync',           'work',     'Room 3A · Video', 0),
  ('9',  'event', '2026-12-07', '13:30', '15:00', 'HCI Studio Critique',           'study',    'Design Lab 2',    0),
  ('10', 'task',  '2026-12-07', NULL,    NULL,    'Finalize Q4 sprint deck',       'work',     NULL,              0),
  ('11', 'task',  '2026-12-07', NULL,    NULL,    'Read Ch. 6 Interaction Design', 'study',    NULL,              0),
  ('12', 'task',  '2026-12-07', NULL,    NULL,    'Pick up groceries',             'personal', NULL,              1),
  ('13', 'event', '2026-12-08', '10:30', '11:30', 'Prototype Sync',                'work',     'Zoom Link',       0),
  ('14', 'task',  '2026-12-08', NULL,    NULL,    'Upload lab dataset',            'study',    NULL,              0),
  ('15', 'event', '2026-12-09', '15:00', '16:00', 'Study Group: Algorithms',       'study',    'Library 3F',      0),
  ('16', 'event', '2026-12-09', '19:00', '20:30', 'Dinner with Maya',              'personal', 'Osteria',         0),
  ('17', 'task',  '2026-12-10', NULL,    NULL,    'Send invoice to finance',       'work',     NULL,              0),
  ('18', 'event', '2026-12-10', '11:00', '12:00', '1:1 with Engineering Lead',     'work',     'Desk 4',          0),
  ('19', 'event', '2026-12-11', '13:00', '14:30', 'Final Project Demo',            'study',    'Auditorium B',    0),
  ('20', 'task',  '2026-12-11', NULL,    NULL,    'Prepare demo slides',           'study',    NULL,              0),
  ('21', 'event', '2026-12-14', '09:30', '10:30', 'Sprint Planning',               'work',     'Main Conf',       0),
  ('22', 'task',  '2026-12-14', NULL,    NULL,    'Renew transit pass',            'personal', NULL,              0),
  ('23', 'event', '2026-12-16', '16:00', '17:00', 'Office Hours',                  'study',    'Prof. Lin',       0),
  ('24', 'event', '2026-12-18', '12:00', '13:30', 'Team Holiday Lunch',            'work',     'Downtown',        0),
  ('25', 'task',  '2026-12-18', NULL,    NULL,    'Wrap gifts for family',         'personal', NULL,              0),
  ('26', 'event', '2026-12-21', '10:00', '11:00', 'Year-End Retro',                'work',     'Remote',          0),
  ('27', 'event', '2026-12-24', '17:30', '20:00', 'Family Dinner',                 'personal', 'Home',            0);
