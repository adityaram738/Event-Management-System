document.addEventListener('DOMContentLoaded', () => {
  const events = {
    'tech-innovation-summit': {
      title: 'Tech Innovation Summit', category: 'TECHNOLOGY', symbol: '⌘',
      description: 'Explore emerging technologies, AI and the future of innovation.',
      date: '18 December 2026', time: '10:00 AM', venue: 'Main Auditorium',
      about: 'A campus technology gathering focused on emerging ideas, innovation and the ways technology can shape tomorrow.'
    },
    'ui-ux-design-workshop': {
      title: 'UI/UX Design Workshop', category: 'WORKSHOP', symbol: '✳',
      description: 'Learn the foundations of user-centred design through hands-on activities.',
      date: '20 December 2026', time: '2:00 PM', venue: 'Design Lab',
      about: 'Explore design thinking, user journeys and interface fundamentals in a practical learning session.'
    },
    'campus-cultural-fest': {
      title: 'Campus Cultural Fest', category: 'CULTURAL', symbol: '♫',
      description: 'A celebration of music, dance, creativity and campus community.',
      date: '22 December 2026', time: '5:00 PM', venue: 'Open Air Theatre',
      about: 'Celebrate campus creativity through performances, music, dance and student talent.'
    },
    'inter-department-football': {
      title: 'Inter-Department Football', category: 'SPORTS', symbol: '⚽',
      description: 'Bring your team spirit and cheer for your department.',
      date: '24 December 2026', time: '9:00 AM', venue: 'College Ground',
      about: 'Support your department and enjoy a friendly campus sporting event.'
    },
    'codesprint-hackathon': {
      title: 'CodeSprint Hackathon', category: 'TECHNOLOGY', symbol: '{ }',
      description: 'Collaborate, build a prototype and turn your ideas into solutions.',
      date: '8 January 2027', time: '8:30 AM', venue: 'Computer Centre',
      about: 'Work with a team to develop ideas, create a prototype and present a solution.'
    },
    'career-readiness-session': {
      title: 'Career Readiness Session', category: 'WORKSHOP', symbol: '↗',
      description: 'Get practical guidance on resumes, interviews and career planning.',
      date: '12 January 2027', time: '11:00 AM', venue: 'Seminar Hall',
      about: 'Build confidence with practical guidance on preparing for internships, interviews and future career opportunities.'
    }
  };

  const params = new URLSearchParams(window.location.search);
  const eventKey = params.get('event') || 'tech-innovation-summit';
  const event = events[eventKey] || events['tech-innovation-summit'];

  document.getElementById('eventTitle').textContent = event.title;
  document.getElementById('eventCategory').textContent = event.category;
  document.getElementById('eventSymbol').textContent = event.symbol;
  document.getElementById('eventDescription').textContent = event.description;
  document.getElementById('eventDate').textContent = event.date;
  document.getElementById('eventTime').textContent = event.time;
  document.getElementById('eventVenue').textContent = event.venue;
  document.getElementById('eventAbout').textContent = event.about;
  document.title = `${event.title} | EventHub`;

  const categoryClass = {
    TECHNOLOGY: 'art-tech',
    WORKSHOP: 'art-workshop',
    CULTURAL: 'art-culture',
    SPORTS: 'art-sports'
  };
  const banner = document.getElementById('eventBanner');
  banner.className = `event-banner ${categoryClass[event.category] || 'art-tech'}`;

  document.getElementById('registerButton').addEventListener('click', () => {
    const message = document.getElementById('registerMessage');
    message.textContent = 'Registration preview only. Sign in and backend registration will be connected during integration.';
    message.style.color = '#6b6f9f';
  });
});
