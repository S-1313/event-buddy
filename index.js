const sampleEvents = [
  {
    id: 1,
    title: "Annual Campus Career Fair",
    description: "Meet top employers and explore internship opportunities. Don't miss this chance to kickstart your career.",
    date: "2023-11-15",
    time: "10:00",
    location: "University Main Hall",
    category: "career",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0"
  },
  {
    id: 2,
    title: "Fall Festival & Pumpkin Carving 2024",
    description: "Celebrate the season with games, music, and pumpkin carving contests with friends.",
    date: "2023-10-28",
    time: "14:00",
    location: "Campus Green",
    category: "festival",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66"
  },
  {
    id: 3,
    title: "Inter-Departmental Debate Championship",
    description: "Cheer for your department or join the thrilling debate competition across faculties.",
    date: "2023-11-05",
    time: "13:30",
    location: "Student Union Building",
    category: "debate",
    image: "https://images.unsplash.com/photo-1584697964358-3e14ca57658b"
  },
  {
    id: 4,
    title: "Student Art Exhibition",
    description: "Explore a variety of artwork created by talented students across different departments.",
    date: "2023-11-10",
    time: "11:00",
    location: "Campus Art Gallery",
    category: "arts",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97"
  },
  {
    id: 5,
    title: "Winter Sports Tryouts",
    description: "Join us for skiing, ice skating, and snowboarding tryouts for this winter season.",
    date: "2023-11-20",
    time: "09:00",
    location: "Sports Complex",
    category: "sports",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018"
  },
  {
    id: 6,
    title: "Coding Workshop: Intro to AI",
    description: "Get hands-on with artificial intelligence basics in this beginner-friendly coding workshop.",
    date: "2023-11-25",
    time: "15:00",
    location: "Computer Lab 3B",
    category: "tech",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692"
  }
];

// DOM elements
const eventGrid = document.getElementById('event-grid');
const eventModal = document.getElementById('event-modal');
const eventForm = document.getElementById('event-form');
const closeModal = document.getElementById('close-modal');
const createEventLink = document.getElementById('create-event-link');
const imageUploadArea = document.getElementById('image-upload-area');
const eventImage = document.getElementById('event-image');
const imagePreview = document.getElementById('image-preview');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
const categoryButtons = document.querySelectorAll('.categories .buttons button');

// Initialize the application
function init() {
  renderEvents(sampleEvents);
  setupEventListeners();
}

// Set up event listeners
function setupEventListeners() {
  // Modal controls
  createEventLink.addEventListener('click', openModal);
  closeModal.addEventListener('click', closeModalHandler);
  window.addEventListener('click', outsideModalClick);
  
  // Form submission
  eventForm.addEventListener('submit', handleFormSubmit);
  
  // Image upload
  imageUploadArea.addEventListener('click', triggerImageUpload);
  eventImage.addEventListener('change', handleImageUpload);
  
  // Category filtering
  categoryButtons.forEach(button => {
    button.addEventListener('click', () => filterEventsByCategory(button));
  });
}

// Render events to the page
function renderEvents(events) {
  eventGrid.innerHTML = '';
  
  if (events.length === 0) {
    eventGrid.innerHTML = `
      <div class="no-events">
        <i class="fas fa-calendar-times"></i>
        <h3>No events found</h3>
        <p>Try selecting a different category or check back later.</p>
      </div>
    `;
    return;
  }
  
  events.forEach(event => {
    const eventCard = createEventCard(event);
    eventGrid.appendChild(eventCard);
  });
}

// Create an event card element
function createEventCard(event) {
  const card = document.createElement('div');
  card.className = 'event-card';
  card.dataset.category = event.category;
  
  // Format date for display
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });
  
  card.innerHTML = `
    <div class="event-date">${formattedDate}</div>
    <img src="${event.image}" alt="${event.title}">
    <div class="content">
      <span class="tag">${getCategoryDisplayName(event.category)}</span>
      <h3>${event.title}</h3>
      <p>${event.description}</p>
      <div class="event-meta">
        <span><i class="fas fa-clock"></i> ${event.time}</span>
        <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
      </div>
      <a href="/event.html" class="btn">View More</a>
    </div>
  `;
  
  return card;
}

// Get display name for category
function getCategoryDisplayName(category) {
  const categoryMap = {
    'academic': 'Academic',
    'social': 'Social',
    'sports': 'Sports',
    'workshops': 'Workshops',
    'arts': 'Arts & Culture',
    'career': 'Career',
    'volunteering': 'Volunteering',
    'festival': 'Festival',
    'debate': 'Debate',
    'tech': 'Tech'
  };
  
  return categoryMap[category] || category;
}

// Open the event creation modal
function openModal(e) {
  e.preventDefault();
  eventModal.style.display = 'block';
  document.body.style.overflow = 'hidden'; // Prevent scrolling
}

// Close the modal
function closeModalHandler() {
  eventModal.style.display = 'none';
  document.body.style.overflow = 'auto'; // Re-enable scrolling
  resetForm();
}

// Close modal when clicking outside
function outsideModalClick(e) {
  if (e.target === eventModal) {
    closeModalHandler();
  }
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault();
  
  // Get form values
  const title = document.getElementById('event-title').value;
  const description = document.getElementById('event-description').value;
  const date = document.getElementById('event-date').value;
  const time = document.getElementById('event-time').value;
  const location = document.getElementById('event-location').value;
  const category = document.getElementById('event-category').value;
  
  // Basic validation
  if (!title || !description || !date || !time || !location || !category) {
    showToast('Please fill in all required fields', true);
    return;
  }
  
  // Create new event object
  const newEvent = {
    id: Date.now(), // Use timestamp as unique ID
    title,
    description,
    date,
    time,
    location,
    category,
    image: imagePreview.style.display === 'block' ? 
           imagePreview.querySelector('img').src : 
           'https://images.unsplash.com/photo-1516245834210-c4c142787335' // Default image
  };
  
  // Add to events array
  sampleEvents.unshift(newEvent);
  
  // Re-render events
  const activeCategory = document.querySelector('.categories .buttons button.active');
  if (activeCategory && activeCategory.textContent.toLowerCase() !== 'all events') {
    filterEventsByCategory(activeCategory);
  } else {
    renderEvents(sampleEvents);
  }
  
  // Show success message
  showToast('Event created successfully!');
  
  // Close modal and reset form
  closeModalHandler();
}

// Reset form fields
function resetForm() {
  eventForm.reset();
  imagePreview.style.display = 'none';
}

// Trigger image upload
function triggerImageUpload() {
  eventImage.click();
}

// Handle image upload and preview
function handleImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  if (!file.type.match('image.*')) {
    showToast('Please select a valid image file', true);
    return;
  }
  
  const reader = new FileReader();
  reader.onload = function(e) {
    imagePreview.style.display = 'block';
    imagePreview.querySelector('img').src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// Filter events by category
function filterEventsByCategory(button) {
  // Update active button
  categoryButtons.forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  
  const category = button.textContent.toLowerCase();
  
  if (category === 'all events') {
    renderEvents(sampleEvents);
    return;
  }
  
  const filteredEvents = sampleEvents.filter(event => {
    return event.category.toLowerCase() === category;
  });
  
  renderEvents(filteredEvents);
}

// Show toast notification
function showToast(message, isError = false) {
  toastMessage.textContent = message;
  toast.className = isError ? 'toast error show' : 'toast show';
  
  setTimeout(() => {
    toast.className = 'toast';
  }, 3000);
}

// Subscribe function
function subscribe() {
  const email = document.getElementById('email').value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    showToast('Please enter a valid email address', true);
    return;
  }
  
  showToast(`Thanks for subscribing, ${email}!`);
  document.getElementById('email').value = '';
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);