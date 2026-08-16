/* ==========================================================================
   DEEPAK PHOTOGRAPHY - BOOKING FORM JAVASCRIPT
   Package Pre-selection, Input Validation, WhatsApp Link & Storage Handler
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPackageSelection();
  initBookingForm();
  initLocationDetector();
});

/**
 * Geolocation Auto-Detection
 */
function initLocationDetector() {
  const detectBtn = document.getElementById('detect-location-btn');
  const locationInput = document.getElementById('event-location');

  if (!detectBtn || !locationInput) return;

  detectBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    detectBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Detecting...';
    detectBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
          const data = await res.json();
          const place = data.address.city || data.address.town || data.address.suburb || data.address.county || data.display_name;
          locationInput.value = place || `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
          if (window.showToast) window.showToast(`Location detected: ${locationInput.value}`);
        } catch (err) {
          locationInput.value = `GPS: ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
          if (window.showToast) window.showToast(`GPS Coordinates detected`);
        }

        detectBtn.innerHTML = '<i class="fas fa-check"></i> Located';
        detectBtn.disabled = false;
      },
      (error) => {
        detectBtn.innerHTML = '<i class="fas fa-crosshairs"></i> Locate Me';
        detectBtn.disabled = false;
        alert('Could not retrieve your location. Please type your city/venue manually.');
      },
      { timeout: 10000 }
    );
  });
}

/**
 * Connect Pricing Cards to Booking Form
 */
function initPackageSelection() {
  const choosePackageBtns = document.querySelectorAll('.choose-package-btn');
  const packageSelect = document.getElementById('package-select');
  const bookingSection = document.getElementById('booking');

  if (!choosePackageBtns.length || !packageSelect || !bookingSection) return;

  choosePackageBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedPackage = btn.getAttribute('data-package');
      if (selectedPackage) {
        packageSelect.value = selectedPackage;
      }
      bookingSection.scrollIntoView({ behavior: 'smooth' });

      // Highlight select field
      packageSelect.focus();
      packageSelect.style.borderColor = 'var(--gold-primary)';
      setTimeout(() => {
        packageSelect.style.borderColor = '';
      }, 2000);
    });
  });
}

/**
 * Handle Booking Form Submission & WhatsApp Direct Dispatch
 */
function initBookingForm() {
  const bookingForm = document.getElementById('booking-form');
  if (!bookingForm) return;

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone-number').value.trim();
    const email = document.getElementById('email-address').value.trim();
    const eventType = document.getElementById('event-type').value;
    const eventDate = document.getElementById('event-date').value;
    const location = document.getElementById('event-location').value.trim();
    const selectedPackage = document.getElementById('package-select').value;
    const specialReqs = document.getElementById('special-requirements').value.trim();

    // Validation
    if (!fullName || !phone || !eventType || !eventDate) {
      if (window.showToast) window.showToast('Please fill in all required fields.', 'fa-exclamation-triangle');
      return;
    }

    const bookingData = {
      id: 'BK-' + Math.floor(100000 + Math.random() * 900000),
      fullName,
      phone,
      email,
      eventType,
      eventDate,
      location: location || 'Not Specified',
      package: selectedPackage || 'Standard Package',
      specialReqs: specialReqs || 'None',
      status: 'new',
      timestamp: new Date().toISOString()
    };

    // Save to LocalStorage
    saveBookingToStorage(bookingData);

    // Generate WhatsApp direct text message link
    const whatsappPhone = '919329377424';
    const waText = encodeURIComponent(
      `*NEW BOOKING REQUEST - ANGLE PHOTOGRAPHY*\n\n` +
      `👤 *Name:* ${fullName}\n` +
      `📞 *Phone:* ${phone}\n` +
      `✉️ *Email:* ${email}\n` +
      `🎉 *Event:* ${eventType}\n` +
      `📅 *Date:* ${eventDate}\n` +
      `📍 *Location:* ${location || 'N/A'}\n` +
      `📸 *Package:* ${selectedPackage}\n` +
      `📝 *Notes:* ${specialReqs || 'N/A'}`
    );
    const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${waText}`;

    // Show Success Modal
    showBookingSuccessModal(bookingData, whatsappUrl);

    // Reset Form
    bookingForm.reset();
  });
}

function saveBookingToStorage(booking) {
  try {
    let existing = JSON.parse(localStorage.getItem('angle_bookings') || localStorage.getItem('deepak_bookings') || '[]');
    existing.unshift(booking);
    localStorage.setItem('angle_bookings', JSON.stringify(existing));
  } catch (err) {
    console.error('Storage error:', err);
  }
}

function showBookingSuccessModal(booking, whatsappUrl) {
  let modal = document.getElementById('booking-success-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'booking-success-modal';
    modal.className = 'lightbox-modal active';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="glass-panel" style="padding: 2.5rem; max-width: 520px; width: 90%; text-align: center; position: relative;">
      <div style="width: 70px; height: 70px; border-radius: 50%; background: var(--gold-gradient); color: #000; display: flex; align-items: center; justify-content: center; font-size: 2rem; margin: 0 auto 1.5rem auto;">
        <i class="fas fa-check"></i>
      </div>
      <h3 style="font-size: 1.75rem; margin-bottom: 0.5rem; color: #fff;">Photoshoot Booking Received!</h3>
      <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem;">
        Thank you <strong style="color: #fff;">${booking.fullName}</strong>! Your photoshoot request for <strong style="color: var(--gold-light);">${booking.eventType}</strong> on <strong style="color: #fff;">${booking.eventDate}</strong> has been registered (Booking ID: ${booking.id}).
      </p>
      <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        <a href="${whatsappUrl}" target="_blank" class="btn btn-gold" style="background: #25d366; color: #fff;">
          <i class="fab fa-whatsapp" style="font-size: 1.2rem;"></i> Confirm via WhatsApp Immediately
        </a>
        <button id="close-modal-btn" class="btn btn-dark">Close Window</button>
      </div>
    </div>
  `;

  modal.classList.add('active');

  document.getElementById('close-modal-btn').addEventListener('click', () => {
    modal.classList.remove('active');
  });
}
