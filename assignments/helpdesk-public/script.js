const API_URL = '/api/requests';

const requestForm = document.getElementById('requestForm');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const statusGroup = document.getElementById('statusGroup');
const messageEl = document.getElementById('message');
const requestCountEl = document.getElementById('requestCount');
const requestsListEl = document.getElementById('requestsList');

let editingId = null;

function showMessage(text, type = 'success') {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
  setTimeout(() => {
    messageEl.classList.add('hidden');
  }, 3000);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function resetFormMode() {
  editingId = null;
  requestForm.reset();
  formTitle.textContent = 'Submit a New Request';
  submitBtn.textContent = 'Submit Request';
  statusGroup.classList.add('hidden');
  cancelBtn.classList.add('hidden');
}

function renderRequests(requests) {
  requestCountEl.textContent = requests.length;

  if (!requests.length) {
    requestsListEl.innerHTML =
      '<p class="empty-state">No requests submitted yet.</p>';
    return;
  }

  requestsListEl.innerHTML = requests
    .map((req) => {
      const priorityKey = String(req.priority || 'Low').toLowerCase();
      const safePriority = ['low', 'medium', 'high', 'critical'].includes(priorityKey)
        ? priorityKey
        : 'low';

      const statusKey = String(req.status || 'Open')
        .toLowerCase()
        .replace(/\s+/g, '-');
      const safeStatus = ['open', 'in-progress', 'resolved'].includes(statusKey)
        ? statusKey
        : 'open';

      const formattedDate = req.createdAt
        ? new Date(req.createdAt).toLocaleString()
        : '';

      return `
        <article class="request-card">
          <div class="request-top">
            <div>
              <div class="request-title">${escapeHtml(req.studentName)}</div>
              <div class="meta">${escapeHtml(req.email)} &bull; ${escapeHtml(formattedDate)}</div>
            </div>
            <div class="badges">
              <span class="badge badge-category">${escapeHtml(req.category)}</span>
              <span class="badge badge-priority-${safePriority}">${escapeHtml(req.priority)}</span>
              <span class="badge badge-status-${safeStatus}">${escapeHtml(req.status || 'Open')}</span>
            </div>
          </div>
          <p class="desc">${escapeHtml(req.description)}</p>
          <div class="card-actions">
            <button type="button" class="btn btn-edit" data-action="edit" data-id="${escapeHtml(req.id)}">Edit</button>
            <button type="button" class="btn btn-delete" data-action="delete" data-id="${escapeHtml(req.id)}">Delete</button>
          </div>
        </article>
      `;
    })
    .join('');
}

async function fetchRequests() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to load requests');
    const data = await res.json();
    renderRequests(data);
  } catch (err) {
    requestsListEl.innerHTML =
      '<p class="empty-state">Unable to load requests. Check if server is running.</p>';
  }
}

requestForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    studentName: document.getElementById('studentName').value.trim(),
    email: document.getElementById('email').value.trim(),
    category: document.getElementById('category').value,
    priority: document.getElementById('priority').value,
    description: document.getElementById('description').value.trim(),
  };

  if (editingId) {
    payload.status = document.getElementById('status').value;
  }

  try {
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;
    const method = editingId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || 'Operation failed');
    }

    showMessage(
      editingId ? 'Request updated successfully!' : 'Request submitted successfully!'
    );
    resetFormMode();
    fetchRequests();
  } catch (err) {
    showMessage(err.message, 'error');
  }
});

async function startEdit(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Failed to fetch request');

    editingId = data.id;
    document.getElementById('studentName').value = data.studentName;
    document.getElementById('email').value = data.email;
    document.getElementById('category').value = data.category;
    document.getElementById('priority').value = data.priority;
    document.getElementById('description').value = data.description;
    document.getElementById('status').value = data.status || 'Open';

    formTitle.textContent = 'Update Request';
    submitBtn.textContent = 'Update Request';
    statusGroup.classList.remove('hidden');
    cancelBtn.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function deleteRequest(id) {
  if (!confirm('Are you sure you want to delete this request?')) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Failed to delete request');

    if (String(editingId) === String(id)) {
      resetFormMode();
    }

    showMessage('Request deleted successfully!');
    fetchRequests();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

requestsListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;

  const { action, id } = btn.dataset;
  if (action === 'edit') startEdit(id);
  if (action === 'delete') deleteRequest(id);
});

cancelBtn.addEventListener('click', resetFormMode);

fetchRequests();