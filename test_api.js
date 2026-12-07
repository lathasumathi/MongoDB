/**
 * API Test Script for Task Management System
 * Tests all endpoints against the running Express server on port 3000.
 * Run: node test_api.js
 */

const http = require('http');

const BASE = 'http://localhost:3000';
let createdTaskId = null;

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE);
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: url.pathname + url.search,
      method,
      headers: body ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } : {},
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, body: { raw: data } });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

async function show(label, method, path, body) {
  console.log(`\n========== ${label} ==========`);
  console.log(`> ${method} ${path}${body ? '\n> Body: ' + body : ''}`);
  try {
    const res = await request(method, path, body);
    console.log(`< Status: ${res.status}`);
    console.log('< Response:', JSON.stringify(res.body, null, 2));
    return res;
  } catch (err) {
    console.log('< ERROR:', err.message);
    return { status: null, body: { error: err.message } };
  }
}

async function run() {
  // 1. Root route
  await show('Root Route', 'GET', '/');

  // 2. Create tasks
  const r1 = await show('Create Task 1 (High, Pending)', 'POST', '/api/tasks', JSON.stringify({
    title: 'Complete project report',
    description: 'Finish the milestone 3 documentation',
    status: 'Pending',
    priority: 'High',
    dueDate: '2026-12-10',
  }));
  if (r1.status === 201 && r1.body.data) createdTaskId = r1.body.data._id;

  await show('Create Task 2 (Medium, In-Progress)', 'POST', '/api/tasks', JSON.stringify({
    title: 'Review controller code',
    description: 'Check taskController.js for bugs',
    status: 'In-Progress',
    priority: 'Medium',
    dueDate: '2026-12-05',
  }));

  await show('Create Task 3 (Low, Completed)', 'POST', '/api/tasks', JSON.stringify({
    title: 'Deploy to Render',
    description: 'Prepare deployment config',
    status: 'Completed',
    priority: 'Low',
    dueDate: '2026-12-15',
  }));

  // 3. Get all tasks
  await show('Get All Tasks', 'GET', '/api/tasks');

  // 4. Get single task by ID
  if (createdTaskId) {
    await show('Get Task by ID (valid)', 'GET', `/api/tasks/${createdTaskId}`);
  }

  // 5. Filter by status
  await show('Filter by status=Pending', 'GET', '/api/tasks?status=Pending');
  await show('Filter by status=Completed', 'GET', '/api/tasks?status=Completed');

  // 6. Filter by priority
  await show('Filter by priority=High', 'GET', '/api/tasks?priority=High');
  await show('Filter by priority=Low', 'GET', '/api/tasks?priority=Low');

  // 7. Search by title
  await show('Search by title=deploy', 'GET', '/api/tasks?search=deploy');

  // 8. Sorting
  await show('Sort by latest', 'GET', '/api/tasks?sort=latest');
  await show('Sort by oldest', 'GET', '/api/tasks?sort=oldest');
  await show('Sort by dueDate', 'GET', '/api/tasks?sort=dueDate');

  // 9. Task statistics
  await show('Task Statistics', 'GET', '/api/tasks/stats');

  // 10. Update task
  if (createdTaskId) {
    await show('Update Task (valid)', 'PATCH', `/api/tasks/${createdTaskId}`, JSON.stringify({
      title: 'Complete project report (updated)',
      status: 'Completed',
    }));
  }

  // 11. Invalid inputs - missing title
  await show('Create Task without title (400)', 'POST', '/api/tasks', JSON.stringify({
    description: 'No title provided',
    status: 'Pending',
    priority: 'Medium',
  }));

  // 12. Invalid status enum
  await show('Create Task with invalid status (400)', 'POST', '/api/tasks', JSON.stringify({
    title: 'Bad status task',
    status: 'Invalid-Status',
    priority: 'Medium',
  }));

  // 13. Invalid dueDate format
  await show('Create Task with invalid dueDate (400)', 'POST', '/api/tasks', JSON.stringify({
    title: 'Bad date task',
    dueDate: 'not-a-date',
  }));

  // 14. Invalid ObjectId format
  await show('Get Task with invalid ID format (400)', 'GET', '/api/tasks/not-a-valid-id');

  // 15. Valid ObjectId but not found
  const fakeId = '000000000000000000000000';
  await show('Get Task with valid-format but missing ID (404)', 'GET', `/api/tasks/${fakeId}`);

  // 16. Delete task
  if (createdTaskId) {
    await show('Delete Task (valid)', 'DELETE', `/api/tasks/${createdTaskId}`);
    // Confirm deletion
    await show('Get Deleted Task (should be 404)', 'GET', `/api/tasks/${createdTaskId}`);
  }

  // Edge case: update task with null title (should return 400, not crash)
  // Note: createdTaskId was deleted in step 16, so we create a fresh task first
  const rEdge = await show('Create Task for edge cases', 'POST', '/api/tasks', JSON.stringify({
    title: 'Edge case task',
    description: 'Testing null field handling',
    status: 'Pending',
    priority: 'Medium',
  }));
  if (rEdge.status === 201 && rEdge.body.data) {
    const edgeId = rEdge.body.data._id;
    await show('Update Task with null title (400 - bug fix)', 'PATCH', `/api/tasks/${edgeId}`, JSON.stringify({
      title: null,
    }));
    await show('Update Task with null description (200)', 'PATCH', `/api/tasks/${edgeId}`, JSON.stringify({
      description: null,
    }));
    // Clean up edge case task
    await show('Delete edge case task', 'DELETE', `/api/tasks/${edgeId}`);
  }

  console.log('\n========== ALL TESTS COMPLETE ==========');
  process.exit(0);
}

run().catch((err) => {
  console.error('Test runner error:', err);
  process.exit(1);
});
