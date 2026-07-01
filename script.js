const DATE_TYPES = {
  dinner: { label: 'Dinner Date', emoji: '🍽️', idea: 'a cozy dinner at your favorite restaurant' },
  picnic: { label: 'Picnic', emoji: '🧺', idea: 'a romantic picnic in the park with flowers and her favorite snacks' },
  movies: { label: 'Movie Night', emoji: '🎬', idea: 'a movie night — cinema or cozy home setup with popcorn' },
  beach: { label: 'Beach Sunset', emoji: '🌅', idea: 'watching the sunset together by the water' },
  coffee: { label: 'Coffee & Walk', emoji: '☕', idea: 'coffee and a long walk, just the two of us' },
  surprise: { label: 'Surprise Date', emoji: '✨', idea: 'a surprise adventure — trust me, you\'ll love it' },
};

const heartsContainer = document.querySelector('.floating-hearts');
const pageRoses = document.getElementById('pageRoses');
const pagePetals = document.getElementById('pagePetals');
if (pageRoses) createFloatingRoses(pageRoses);
if (pagePetals) createRosePetals(pagePetals, 18);
createFloatingHearts(heartsContainer);

let selectedType = null;

document.querySelectorAll('.date-type-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.date-type-btn').forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedType = btn.dataset.type;
    document.getElementById('selectedDateType').value = selectedType;
  });
});

const STORAGE_KEY = 'navindi_outing_dates';

function loadSavedDates() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveDates(dates) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dates));
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

function formatTime(timeStr) {
  const [h, m] = timeStr.split(':');
  const hour = parseInt(h, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

function generateCalendarLink(date, time, type, note) {
  const typeInfo = DATE_TYPES[type];
  const startDate = new Date(`${date}T${time}`);
  const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // 2 hours duration

  const formatDateForCalendar = (d) => {
    return d.toISOString().replace(/-|:|\.\d+/g, '');
  };

  const title = encodeURIComponent(`Date Night: ${typeInfo?.label || type} 💕`);
  const details = encodeURIComponent(
    `Special date planned just for you!\n\n${typeInfo?.idea || 'A special date'}\n\n${note ? `Note: ${note}` : ''}`
  );
  const start = formatDateForCalendar(startDate);
  const end = formatDateForCalendar(endDate);
  const emails = 'ruchikaliyanage123@gmail.com,ruchikaliyanage86@gmail.com';

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&add=${emails}`;
}

function renderSavedDates() {
  const dates = loadSavedDates();
  const container = document.getElementById('savedDates');

  if (dates.length === 0) {
    container.innerHTML = '<p class="empty-state">No dates planned yet — pick one above!</p>';
    return;
  }

  container.innerHTML = dates
    .map(
      (d, i) => `
    <div class="saved-date-item">
      <div class="saved-date-info">
        <h4>${DATE_TYPES[d.type]?.emoji || '💕'} ${DATE_TYPES[d.type]?.label || d.type}</h4>
        <p>${formatDate(d.date)} at ${formatTime(d.time)}</p>
        ${d.note ? `<p><em>"${d.note}"</em></p>` : ''}
      </div>
      <div class="saved-date-actions">
        <button class="btn-small" onclick="addToCalendar(${i})" title="Add to Google Calendar">📅</button>
        <button class="btn-small" onclick="showInvitation(${i})" title="View invitation">💌</button>
        <button class="btn-small" onclick="deleteDate(${i})" title="Remove">🗑️</button>
      </div>
    </div>
  `
    )
    .join('');
}

function showInvitation(index) {
  const dates = loadSavedDates();
  const d = dates[index];
  if (!d) return;

  const typeInfo = DATE_TYPES[d.type];
  const invitation = document.getElementById('dateInvitation');
  const text = document.getElementById('invitationText');

  text.innerHTML = `
    I'd love to take you on <strong>${typeInfo?.idea || 'a special date'}</strong>
    on <strong>${formatDate(d.date)}</strong> at <strong>${formatTime(d.time)}</strong>.
    ${d.note ? `<br><br>You mentioned: "${d.note}" — I can't wait.` : ''}
    <br><br>Will you say yes?
  `;

  invitation.classList.remove('hidden');
  invitation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

window.showInvitation = showInvitation;

window.addToCalendar = function (index) {
  const dates = loadSavedDates();
  const d = dates[index];
  if (!d) return;

  const calendarLink = generateCalendarLink(d.date, d.time, d.type, d.note);
  window.open(calendarLink, '_blank');
};

window.deleteDate = function (index) {
  const dates = loadSavedDates();
  dates.splice(index, 1);
  saveDates(dates);
  renderSavedDates();
  document.getElementById('dateInvitation').classList.add('hidden');
};

document.getElementById('outingForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const date = document.getElementById('outingDate').value;
  const time = document.getElementById('outingTime').value;
  const type = document.getElementById('selectedDateType').value;
  const note = document.getElementById('outingNote').value.trim();

  if (!type) {
    alert('Please pick a type of date! 💕');
    return;
  }

  const dates = loadSavedDates();
  dates.push({ date, time, type, note, created: Date.now() });
  saveDates(dates);
  renderSavedDates();

  showInvitation(dates.length - 1);

  e.target.reset();
  selectedType = null;
  document.querySelectorAll('.date-type-btn').forEach((b) => b.classList.remove('selected'));
});

function renderSuggestedDates() {
  const suggestions = [
    { date: '2026-07-19', label: 'Sat Jul 19 — Pre-birthday date' },
    { date: '2026-07-21', label: 'Mon Jul 21 — Her birthday! 🎂' },
    { date: '2026-07-26', label: 'Sat Jul 26 — Weekend celebration' },
    { date: '2026-08-02', label: 'Sun Aug 2 — Late summer outing' },
  ];

  const container = document.getElementById('suggestedDates');
  container.innerHTML = suggestions
    .map(
      (s) =>
        `<button type="button" class="suggested-date-chip" data-date="${s.date}">${s.label}</button>`
    )
    .join('');

  container.querySelectorAll('.suggested-date-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.getElementById('outingDate').value = chip.dataset.date;
      document.getElementById('outing').scrollIntoView({ behavior: 'smooth' });
    });
  });
}
renderSuggestedDates();

const today = new Date().toISOString().split('T')[0];
document.getElementById('outingDate').min = today;

renderSavedDates();
