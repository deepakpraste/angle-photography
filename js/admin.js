/* ==========================================================================
   DEEPAK PHOTOGRAPHY - ADMIN DASHBOARD JAVASCRIPT
   Booking Management System, Status Tracking & CSV Export
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initAdminDashboard();
});

function initAdminDashboard() {
  ensureSampleData();
  renderAdminDashboard();

  const searchInput = document.getElementById('admin-search');
  const statusFilter = document.getElementById('admin-status-filter');
  const exportBtn = document.getElementById('admin-export-csv');

  if (searchInput) {
    searchInput.addEventListener('input', renderAdminDashboard);
  }
  if (statusFilter) {
    statusFilter.addEventListener('change', renderAdminDashboard);
  }
  if (exportBtn) {
    exportBtn.addEventListener('click', exportBookingsToCSV);
  }
}

function ensureSampleData() {
  let existing = localStorage.getItem('angle_bookings') || localStorage.getItem('deepak_bookings');
  if (!existing || JSON.parse(existing).length === 0) {
    const sampleData = [
      {
        id: 'BK-948201',
        fullName: 'Anjali Sharma',
        phone: '+91 98765 12345',
        email: 'anjali.s@gmail.com',
        eventType: 'Wedding Photography',
        eventDate: '2026-10-15',
        location: 'Grand Hyatt, Mumbai',
        package: 'Standard Package',
        specialReqs: 'Full day coverage with drone shots.',
        status: 'confirmed',
        timestamp: new Date().toISOString()
      },
      {
        id: 'BK-831920',
        fullName: 'Rohit & Priya',
        phone: '+91 98123 45678',
        email: 'rohit.p@yahoo.com',
        eventType: 'Pre-Wedding Shoot',
        eventDate: '2026-09-02',
        location: 'Udaipur City Palace',
        package: 'Premium Package',
        specialReqs: 'Sunset lake view portraits.',
        status: 'new',
        timestamp: new Date().toISOString()
      },
      {
        id: 'BK-719302',
        fullName: 'Neha Verma',
        phone: '+91 97654 32109',
        email: 'neha.v@outlook.com',
        eventType: 'Baby Shoot',
        eventDate: '2026-08-20',
        location: 'Studio Shoot',
        package: 'Basic Package',
        specialReqs: 'Cute props and teddy bears.',
        status: 'completed',
        timestamp: new Date().toISOString()
      }
    ];
    localStorage.setItem('angle_bookings', JSON.stringify(sampleData));
  }
}

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem('angle_bookings') || localStorage.getItem('deepak_bookings') || '[]');
  } catch (err) {
    return [];
  }
}

function renderAdminDashboard() {
  const tableBody = document.getElementById('admin-table-body');
  const searchInput = document.getElementById('admin-search');
  const statusFilter = document.getElementById('admin-status-filter');

  if (!tableBody) return;

  let bookings = getBookings();
  const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const filterVal = statusFilter ? statusFilter.value.toLowerCase() : 'all';

  // Calculate Metrics
  let totalBookings = bookings.length;
  let newCount = bookings.filter(b => b.status === 'new').length;
  let confirmedCount = bookings.filter(b => b.status === 'confirmed').length;
  let completedCount = bookings.filter(b => b.status === 'completed').length;

  document.getElementById('stat-total-bookings').textContent = totalBookings;
  document.getElementById('stat-new-leads').textContent = newCount;
  document.getElementById('stat-confirmed').textContent = confirmedCount;
  document.getElementById('stat-completed').textContent = completedCount;

  // Filter Data
  let filtered = bookings.filter(b => {
    const matchesSearch = !searchTerm ||
      b.fullName.toLowerCase().includes(searchTerm) ||
      b.phone.toLowerCase().includes(searchTerm) ||
      b.email.toLowerCase().includes(searchTerm) ||
      b.eventType.toLowerCase().includes(searchTerm) ||
      (b.location && b.location.toLowerCase().includes(searchTerm));

    const matchesStatus = filterVal === 'all' || b.status === filterVal;

    return matchesSearch && matchesStatus;
  });

  if (filtered.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 2rem; color: var(--text-muted);">No bookings found matching criteria.</td></tr>`;
    return;
  }

  tableBody.innerHTML = filtered.map(b => `
    <tr>
      <td><strong style="color: var(--gold-light);">${b.id}</strong></td>
      <td>
        <div style="font-weight: 600; color: #fff;">${escapeHtml(b.fullName)}</div>
        <div style="font-size: 0.8rem; color: var(--text-muted);">${escapeHtml(b.email)}</div>
      </td>
      <td>${escapeHtml(b.phone)}</td>
      <td>
        <div>${escapeHtml(b.eventType)}</div>
        <div style="font-size: 0.8rem; color: var(--gold-light);">${escapeHtml(b.package)}</div>
      </td>
      <td>${escapeHtml(b.eventDate)}</td>
      <td>
        <div>${escapeHtml(b.location || 'Not Specified')}</div>
        ${b.location ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.location)}" target="_blank" style="font-size: 0.75rem; color: var(--gold-light); text-decoration: none;"><i class="fas fa-map-marker-alt"></i> View Map</a>` : ''}
      </td>
      <td>
        <select class="form-control btn-sm status-select" data-id="${b.id}" style="width: auto; font-size: 0.75rem; padding: 4px 8px;">
          <option value="new" ${b.status === 'new' ? 'selected' : ''}>New Lead</option>
          <option value="confirmed" ${b.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
          <option value="completed" ${b.status === 'completed' ? 'selected' : ''}>Completed</option>
          <option value="cancelled" ${b.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
        </select>
      </td>
      <td>
        <button class="btn btn-dark btn-sm delete-btn" data-id="${b.id}" style="padding: 4px 8px; color: #f87171;">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>
  `).join('');

  // Status Change Listener
  document.querySelectorAll('.status-select').forEach(select => {
    select.addEventListener('change', (e) => {
      const id = e.target.getAttribute('data-id');
      const newStatus = e.target.value;
      updateBookingStatus(id, newStatus);
    });
  });

  // Delete Listener
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-id');
      if (confirm(`Delete booking ${id}?`)) {
        deleteBooking(id);
      }
    });
  });
}

function updateBookingStatus(id, newStatus) {
  let bookings = getBookings();
  let item = bookings.find(b => b.id === id);
  if (item) {
    item.status = newStatus;
    localStorage.setItem('angle_bookings', JSON.stringify(bookings));
    if (window.showToast) window.showToast(`Booking ${id} updated to ${newStatus}`);
    renderAdminDashboard();
  }
}

function deleteBooking(id) {
  let bookings = getBookings();
  bookings = bookings.filter(b => b.id !== id);
  localStorage.setItem('angle_bookings', JSON.stringify(bookings));
  if (window.showToast) window.showToast(`Booking ${id} deleted`);
  renderAdminDashboard();
}

function exportBookingsToCSV() {
  let bookings = getBookings();
  if (!bookings.length) {
    alert('No bookings available to export.');
    return;
  }

  let headers = ['Booking ID', 'Full Name', 'Phone', 'Email', 'Event Type', 'Event Date', 'Location', 'Package', 'Status', 'Notes'];
  let rows = bookings.map(b => [
    b.id,
    `"${b.fullName.replace(/"/g, '""')}"`,
    `"${b.phone}"`,
    `"${b.email}"`,
    `"${b.eventType}"`,
    `"${b.eventDate}"`,
    `"${(b.location || '').replace(/"/g, '""')}"`,
    `"${b.package}"`,
    `"${b.status}"`,
    `"${(b.specialReqs || '').replace(/"/g, '""')}"`
  ]);

  let csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  let encodedUri = encodeURI(csvContent);
  let link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `angle_photography_bookings_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
