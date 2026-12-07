<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/config.php';

function sendJson(array $payload, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function readJsonBody(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function formatRow(array $row): array
{
    return [
        'id' => (string) $row['id'],
        'type' => $row['type'],
        'date' => $row['date'],
        'time' => $row['time'] !== null ? substr((string) $row['time'], 0, 5) : null,
        'endTime' => $row['end_time'] !== null ? substr((string) $row['end_time'], 0, 5) : null,
        'title' => $row['title'],
        'category' => $row['category'],
        'notes' => $row['notes'] ?? '',
        'done' => (bool) $row['done'],
    ];
}

function validateCategory(string $category): bool
{
    return in_array($category, ['work', 'study', 'personal'], true);
}

function validateType(string $type): bool
{
    return in_array($type, ['event', 'task'], true);
}

function validateDate(string $date): bool
{
    return (bool) preg_match('/^\d{4}-\d{2}-\d{2}$/', $date);
}

try {
    $pdo = getDbConnection();
} catch (Throwable $e) {
    sendJson(['error' => 'Database connection failed'], 500);
}

$action = $_GET['action'] ?? 'list';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($action === 'list' && $method === 'GET') {
    $stmt = $pdo->query('SELECT id, type, date, time, end_time, title, category, notes, done FROM calendar_items ORDER BY date ASC, time ASC, id ASC');
    $rows = $stmt->fetchAll();
    sendJson([
        'items' => array_map('formatRow', $rows),
    ]);
}

$body = readJsonBody();

if ($action === 'create' && $method === 'POST') {
    $type = (string) ($body['type'] ?? 'event');
    $date = (string) ($body['date'] ?? '');
    $title = trim((string) ($body['title'] ?? ''));
    $category = (string) ($body['category'] ?? 'work');
    $time = isset($body['time']) && $body['time'] !== '' ? substr((string) $body['time'], 0, 5) : null;
    $endTime = isset($body['endTime']) && $body['endTime'] !== '' ? substr((string) $body['endTime'], 0, 5) : null;
    $notes = isset($body['notes']) ? trim((string) $body['notes']) : null;
    $done = !empty($body['done']) ? 1 : 0;

    if (!validateType($type) || !validateDate($date) || $title === '' || !validateCategory($category)) {
        sendJson(['error' => 'Invalid calendar item payload'], 400);
    }

    if ($type === 'task') {
        $time = null;
        $endTime = null;
    }

    $id = (string) ($body['id'] ?? bin2hex(random_bytes(8)));

    $stmt = $pdo->prepare(
        'INSERT INTO calendar_items (id, type, date, time, end_time, title, category, notes, done)
         VALUES (:id, :type, :date, :time, :end_time, :title, :category, :notes, :done)'
    );
    $stmt->execute([
        ':id' => $id,
        ':type' => $type,
        ':date' => $date,
        ':time' => $time,
        ':end_time' => $endTime,
        ':title' => $title,
        ':category' => $category,
        ':notes' => $notes === '' ? null : $notes,
        ':done' => $done,
    ]);

    $fetch = $pdo->prepare('SELECT id, type, date, time, end_time, title, category, notes, done FROM calendar_items WHERE id = :id');
    $fetch->execute([':id' => $id]);
    $created = $fetch->fetch();

    sendJson(['item' => formatRow($created)], 201);
}

if ($action === 'update' && ($method === 'POST' || $method === 'PUT')) {
    $id = trim((string) ($body['id'] ?? ''));
    $type = (string) ($body['type'] ?? 'event');
    $date = (string) ($body['date'] ?? '');
    $title = trim((string) ($body['title'] ?? ''));
    $category = (string) ($body['category'] ?? 'work');
    $time = isset($body['time']) && $body['time'] !== '' ? substr((string) $body['time'], 0, 5) : null;
    $endTime = isset($body['endTime']) && $body['endTime'] !== '' ? substr((string) $body['endTime'], 0, 5) : null;
    $notes = isset($body['notes']) ? trim((string) $body['notes']) : null;
    $done = !empty($body['done']) ? 1 : 0;

    if ($id === '' || !validateType($type) || !validateDate($date) || $title === '' || !validateCategory($category)) {
        sendJson(['error' => 'Invalid calendar item payload'], 400);
    }

    if ($type === 'task') {
        $time = null;
        $endTime = null;
    }

    $stmt = $pdo->prepare(
        'UPDATE calendar_items
         SET type = :type, date = :date, time = :time, end_time = :end_time,
             title = :title, category = :category, notes = :notes, done = :done
         WHERE id = :id'
    );
    $stmt->execute([
        ':id' => $id,
        ':type' => $type,
        ':date' => $date,
        ':time' => $time,
        ':end_time' => $endTime,
        ':title' => $title,
        ':category' => $category,
        ':notes' => $notes === '' ? null : $notes,
        ':done' => $done,
    ]);

    $fetch = $pdo->prepare('SELECT id, type, date, time, end_time, title, category, notes, done FROM calendar_items WHERE id = :id');
    $fetch->execute([':id' => $id]);
    $updated = $fetch->fetch();
    if (!$updated) {
        sendJson(['error' => 'Item not found'], 404);
    }

    sendJson(['item' => formatRow($updated)]);
}

if ($action === 'toggle' && $method === 'POST') {
    $id = trim((string) ($body['id'] ?? ''));
    $done = !empty($body['done']) ? 1 : 0;
    if ($id === '') {
        sendJson(['error' => 'Missing item id'], 400);
    }

    $stmt = $pdo->prepare('UPDATE calendar_items SET done = :done WHERE id = :id');
    $stmt->execute([':done' => $done, ':id' => $id]);

    sendJson(['ok' => true, 'id' => $id, 'done' => (bool) $done]);
}

if ($action === 'delete' && ($method === 'POST' || $method === 'DELETE')) {
    $id = trim((string) ($body['id'] ?? $_GET['id'] ?? ''));
    if ($id === '') {
        sendJson(['error' => 'Missing item id'], 400);
    }

    $stmt = $pdo->prepare('DELETE FROM calendar_items WHERE id = :id');
    $stmt->execute([':id' => $id]);

    sendJson(['ok' => true, 'id' => $id]);
}

sendJson(['error' => 'Unsupported action or method'], 400);
