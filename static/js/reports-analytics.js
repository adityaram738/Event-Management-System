document.addEventListener('DOMContentLoaded', () => {
  const period = document.getElementById('periodSelect');
  const metricValues = {
    '30': { registrations: '428', events: '12', attendance: '86%', students: '316' },
    '90': { registrations: '1,184', events: '28', attendance: '83%', students: '742' },
    '365': { registrations: '4,862', events: '96', attendance: '88%', students: '1,920' }
  };

  period.addEventListener('change', () => {
    const values = metricValues[period.value];
    document.getElementById('registrationMetric').textContent = values.registrations;
    document.getElementById('eventsMetric').textContent = values.events;
    document.getElementById('attendanceMetric').textContent = values.attendance;
    document.getElementById('studentsMetric').textContent = values.students;
  });

  const sidebar = document.getElementById('sidebar');
  document.getElementById('menuToggle').addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => sidebar.classList.remove('open'));
  });
});