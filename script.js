    function openModal(type) {
      document.getElementById(type + 'Modal').classList.add('active');
      document.body.style.overflow = 'hidden';
    }
 
    function closeModal(type) {
      document.getElementById(type + 'Modal').classList.remove('active');
      document.body.style.overflow = '';
    }
 
    function switchModal(from, to) {
      closeModal(from);
      setTimeout(() => openModal(to), 180);
    }
 
    // Close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', function(e) {
        if (e.target === this) {
          this.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });
 
    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => {
          m.classList.remove('active');
          document.body.style.overflow = '';
        });
      }
    });
    function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function showFieldError(inputId, errId, message) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  input.classList.add('invalid');
  input.classList.remove('valid');
  err.querySelector('span:last-child').textContent = message;
  err.classList.add('show');
}

function clearFieldError(inputId, errId) {
  document.getElementById(inputId).classList.remove('invalid');
  document.getElementById(errId).classList.remove('show');
}

function showAlert(alertId, msgId, type, message) {
  const box = document.getElementById(alertId);
  box.className = 'alert-box show ' + type;
  box.querySelector('.alert-icon').textContent = type === 'success' ? '✓' : '✕';
  document.getElementById(msgId).textContent = message;
}

// ── AUTH STORAGE ──
function saveUser(data) {
  localStorage.setItem('bk_user', JSON.stringify(data));
}

function getUser() {
  const u = localStorage.getItem('bk_user');
  return u ? JSON.parse(u) : null;
}

function saveBooks(books) {
  localStorage.setItem('bk_books', JSON.stringify(books));
}

function getBooks() {
  const b = localStorage.getItem('bk_books');
  return b ? JSON.parse(b) : [];
}

// ── LOGIN ── (zameni staru validateLogin)
function validateLogin() {
  const email    = document.getElementById('loginEmail');
  const password = document.getElementById('loginPassword');
  let valid = true;

  document.getElementById('loginAlert').classList.remove('show');

  if (!email.value.trim()) {
    showFieldError('loginEmail', 'loginEmailErr', 'Email adresa je obavezna.');
    valid = false;
  } else if (!isValidEmail(email.value)) {
    showFieldError('loginEmail', 'loginEmailErr', 'Unesite ispravnu email adresu (npr. ime@domen.com).');
    valid = false;
  } else {
    email.classList.remove('invalid'); email.classList.add('valid');
    document.getElementById('loginEmailErr').classList.remove('show');
  }

  if (!password.value) {
    showFieldError('loginPassword', 'loginPassErr', 'Šifra je obavezna.');
    valid = false;
  } else if (password.value.length < 6) {
    showFieldError('loginPassword', 'loginPassErr', 'Šifra mora imati najmanje 6 karaktera.');
    valid = false;
  } else {
    password.classList.remove('invalid'); password.classList.add('valid');
    document.getElementById('loginPassErr').classList.remove('show');
  }

  if (valid) {
    const existing = getUser();

    if (!existing) {
      showAlert('loginAlert', 'loginAlertMsg', 'error', 'Nalog ne postoji. Molimo registrujte se.');
      return;
    }

    if (existing.email !== email.value.trim()) {
      showAlert('loginAlert', 'loginAlertMsg', 'error', 'Nalog sa ovim emailom ne postoji.');
      return;
    }

    if (existing.password !== password.value) {
      showAlert('loginAlert', 'loginAlertMsg', 'error', 'Pogrešna šifra. Pokušajte ponovo.');
      return;
    }

    // Sve OK
    showAlert('loginAlert', 'loginAlertMsg', 'success', `✓ Dobrodošli nazad, ${existing.ime}!`);
    setTimeout(() => {
      closeModal('login');
      showLibrary();
    }, 1200);
  }
}

// ── REGISTER ── (zameni staru validateRegister)
function validateRegister() {
  const ime      = document.getElementById('registerIme');
  const prezime  = document.getElementById('registerPrezime');
  const email    = document.getElementById('registerEmail');
  const password = document.getElementById('registerPassword');
  let valid = true;

  document.getElementById('registerAlert').classList.remove('show');

  if (!ime.value.trim()) {
    showFieldError('registerIme', 'registerImeErr', 'Ime je obavezno.');
    valid = false;
  } else {
    ime.classList.remove('invalid'); ime.classList.add('valid');
    document.getElementById('registerImeErr').classList.remove('show');
  }

  if (!prezime.value.trim()) {
    showFieldError('registerPrezime', 'registerPrezimeErr', 'Prezime je obavezno.');
    valid = false;
  } else {
    prezime.classList.remove('invalid'); prezime.classList.add('valid');
    document.getElementById('registerPrezimeErr').classList.remove('show');
  }

  if (!email.value.trim()) {
    showFieldError('registerEmail', 'registerEmailErr', 'Email adresa je obavezna.');
    valid = false;
  } else if (!isValidEmail(email.value)) {
    showFieldError('registerEmail', 'registerEmailErr', 'Unesite ispravnu email adresu (npr. ime@domen.com).');
    valid = false;
  } else {
    email.classList.remove('invalid'); email.classList.add('valid');
    document.getElementById('registerEmailErr').classList.remove('show');
  }

  if (!password.value) {
    showFieldError('registerPassword', 'registerPassErr', 'Šifra je obavezna.');
    valid = false;
  } else if (password.value.length < 6) {
    showFieldError('registerPassword', 'registerPassErr', 'Šifra mora imati najmanje 6 karaktera.');
    valid = false;
  } else {
    password.classList.remove('invalid'); password.classList.add('valid');
    document.getElementById('registerPassErr').classList.remove('show');
  }

  if (valid) {
    saveUser({ ime: ime.value.trim(), prezime: prezime.value.trim(), email: email.value.trim(), password: password.value });
    showAlert('registerAlert', 'registerAlertMsg', 'success', '✓ Nalog je uspešno kreiran! Dobrodošli!');
    setTimeout(() => {
      closeModal('register');
      showLibrary();
    }, 1200);
  }
}

// ── LIBRARY ──
function showLibrary() {
  document.getElementById('heroSection').style.display = 'none';
  const lib = document.getElementById('librarySection');
  lib.style.display = 'block';
  renderBooks();
  // Update taskbar button
  document.querySelector('.btn-library').textContent = '📚 Moja biblioteka';
  document.querySelector('.btn-library').onclick = () => {
    document.getElementById('heroSection').style.display = 'none';
    lib.style.display = 'block';
  };
}

function renderBooks() {
  const books = getBooks();
  const grid  = document.getElementById('booksGrid');
  grid.innerHTML = '';

  books.forEach((book, i) => {
    const card = document.createElement('div');
    card.className = 'book-slot filled';
    card.innerHTML = `
      <button class="slot-delete" onclick="deleteBook(${i})" title="Ukloni">✕</button>
      <div class="book-title">${book.naziv}</div>
      <div class="book-author">✍ ${book.pisac}</div>
      ${book.beleska ? `<div class="book-note">${book.beleska}</div>` : ''}
    `;
    grid.appendChild(card);
  });

  // Add slot (plus)
  const addSlot = document.createElement('div');
  addSlot.className = 'book-slot add-slot';
  addSlot.innerHTML = `<span class="plus-icon">＋</span>`;
  addSlot.onclick = () => openAddBook(addSlot);
  grid.appendChild(addSlot);
}

function openAddBook(slot) {
  // Prevent double form
  if (document.getElementById('addBookForm')) return;

  const form = document.createElement('div');
  form.id = 'addBookForm';
  form.className = 'add-book-form';
  form.innerHTML = `
    <input type="text" id="inputNaziv" placeholder="Naziv knjige" maxlength="80" />
    <input type="text" id="inputPisac" placeholder="Pisac" maxlength="60" />
    <textarea id="inputBeleska" placeholder="Beleška (opciono)" maxlength="200" rows="3"></textarea>
    <div class="form-actions">
      <button class="btn-save" onclick="saveBook()">Sačuvaj</button>
      <button class="btn-cancel" onclick="document.getElementById('addBookForm').remove()">Otkaži</button>
    </div>
    <div class="add-error" id="addBookError"></div>
  `;

  slot.insertAdjacentElement('beforebegin', form);
  document.getElementById('inputNaziv').focus();
}

function saveBook() {
  const naziv   = document.getElementById('inputNaziv').value.trim();
  const pisac   = document.getElementById('inputPisac').value.trim();
  const beleska = document.getElementById('inputBeleska').value.trim();
  const err     = document.getElementById('addBookError');

  if (!naziv) { err.textContent = '⚠ Naziv knjige je obavezan.'; return; }
  if (!pisac) { err.textContent = '⚠ Ime pisca je obavezno.'; return; }

  const books = getBooks();
  books.push({ naziv, pisac, beleska });
  saveBooks(books);
  renderBooks();
}

function deleteBook(index) {
  const books = getBooks();
  books.splice(index, 1);
  saveBooks(books);
  renderBooks();
}

function validateRegister() {
  const ime      = document.getElementById('registerIme');
  const prezime  = document.getElementById('registerPrezime');
  const email    = document.getElementById('registerEmail');
  const password = document.getElementById('registerPassword');
  let valid = true;

  document.getElementById('registerAlert').classList.remove('show');

  if (!ime.value.trim()) {
    showFieldError('registerIme', 'registerImeErr', 'Ime je obavezno.');
    valid = false;
  } else {
    ime.classList.remove('invalid'); ime.classList.add('valid');
    document.getElementById('registerImeErr').classList.remove('show');
  }

  if (!prezime.value.trim()) {
    showFieldError('registerPrezime', 'registerPrezimeErr', 'Prezime je obavezno.');
    valid = false;
  } else {
    prezime.classList.remove('invalid'); prezime.classList.add('valid');
    document.getElementById('registerPrezimeErr').classList.remove('show');
  }

  if (!email.value.trim()) {
    showFieldError('registerEmail', 'registerEmailErr', 'Email adresa je obavezna.');
    valid = false;
  } else if (!isValidEmail(email.value)) {
    showFieldError('registerEmail', 'registerEmailErr', 'Unesite ispravnu email adresu (npr. ime@domen.com).');
    valid = false;
  } else {
    email.classList.remove('invalid'); email.classList.add('valid');
    document.getElementById('registerEmailErr').classList.remove('show');
  }

  if (!password.value) {
    showFieldError('registerPassword', 'registerPassErr', 'Šifra je obavezna.');
    valid = false;
  } else if (password.value.length < 6) {
    showFieldError('registerPassword', 'registerPassErr', 'Šifra mora imati najmanje 6 karaktera.');
    valid = false;
  } else {
    password.classList.remove('invalid'); password.classList.add('valid');
    document.getElementById('registerPassErr').classList.remove('show');
  }

  if (valid) {
    showAlert('registerAlert', 'registerAlertMsg', 'success', '✓ Nalog je uspešno kreiran! Dobrodošli!');
  }
}