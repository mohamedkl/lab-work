// Library Management System
let library = [];

// Function to show messages
function showMessage(message, type = 'info') {
    const messageContainer = document.getElementById('messageContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    messageContainer.appendChild(messageDiv);
    
    // Auto-remove message after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Function to show/hide forms
function showForm(formId) {
    hideAllForms();
    document.getElementById(formId).classList.remove('hidden');
}

function hideForm(formId) {
    document.getElementById(formId).classList.add('hidden');
    clearForm(formId);
}

function hideAllForms() {
    document.querySelectorAll('.form-container').forEach(form => {
        form.classList.add('hidden');
    });
}

function clearForm(formId) {
    const form = document.querySelector(`#${formId} form`);
    if (form) {
        form.reset();
    }
}

// Function to add a new book
function addBook(title, author, copies) {
    if (!title || title.trim() === "") {
        showMessage("Error: Book title cannot be empty!", "error");
        return false;
    }

    if (!author || author.trim() === "") {
        showMessage("Error: Author name cannot be empty!", "error");
        return false;
    }

    if (isNaN(copies) || copies <= 0) {
        showMessage("Error: Number of copies must be a positive number!", "error");
        return false;
    }

    // Check for duplicate books (case-insensitive)
    const existingBook = library.find(book => 
        book.title.toLowerCase() === title.toLowerCase()
    );

    if (existingBook) {
        existingBook.availableCopies += copies;
        existingBook.totalCopies += copies;
        showMessage(`Book "${title}" already exists. Added ${copies} more copies.`, "success");
    } else {
        const newBook = {
            title: title.trim(),
            author: author.trim(),
            availableCopies: copies,
            borrowedCopies: 0,
            totalCopies: copies,
            borrowCount: 0
        };
        library.push(newBook);
        showMessage(`Book "${title}" added successfully!`, "success");
    }
    
    return true;
}

// Function to borrow a book
function borrowBook(title) {
    if (!title || title.trim() === "") {
        showMessage("Error: Book title cannot be empty!", "error");
        return false;
    }

    const book = library.find(b => 
        b.title.toLowerCase() === title.toLowerCase()
    );

    if (!book) {
        showMessage(`Error: Book "${title}" not found in the library!`, "error");
        return false;
    }

    if (book.availableCopies <= 0) {
        showMessage(`Error: No available copies of "${book.title}"!`, "error");
        return false;
    }

    book.availableCopies--;
    book.borrowedCopies++;
    book.borrowCount++;
    showMessage(`Book "${book.title}" borrowed successfully!`, "success");
    return true;
}

// Function to return a book
function returnBook(title) {
    if (!title || title.trim() === "") {
        showMessage("Error: Book title cannot be empty!", "error");
        return false;
    }

    const book = library.find(b => 
        b.title.toLowerCase() === title.toLowerCase()
    );

    if (!book) {
        showMessage(`Error: Book "${title}" not found in the library!`, "error");
        return false;
    }

    if (book.borrowedCopies <= 0) {
        showMessage(`Error: No borrowed copies of "${book.title}" to return!`, "error");
        return false;
    }

    book.availableCopies++;
    book.borrowedCopies--;
    showMessage(`Book "${book.title}" returned successfully!`, "success");
    return true;
}

// Function to calculate total books
function calculateTotalBooks() {
    let totalAvailable = 0;
    let totalBorrowed = 0;

    library.forEach(book => {
        totalAvailable += book.availableCopies;
        totalBorrowed += book.borrowedCopies;
    });

    return { totalAvailable, totalBorrowed };
}

// Function to get book status
function getBookStatus(availableCopies) {
    if (availableCopies > 2) return { text: "Available", class: "status-available" };
    if (availableCopies >= 1) return { text: "Limited", class: "status-limited" };
    return { text: "Out of Stock", class: "status-out-of-stock" };
}

// Function to show library report
function showReport() {
    if (library.length === 0) {
        showMessage("No books in the library!", "info");
        return;
    }

    const reportContent = document.getElementById('reportContent');
    let reportHTML = '';

    library.forEach(book => {
        const status = getBookStatus(book.availableCopies);
        reportHTML += `
            <div class="book-item">
                <div class="book-title">${book.title}</div>
                <div class="book-author">by ${book.author}</div>
                <div class="book-details">
                    <div class="detail-item">
                        <div class="detail-label">Available Copies</div>
                        <div class="detail-value">${book.availableCopies}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Borrowed Copies</div>
                        <div class="detail-value">${book.borrowedCopies}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Total Copies</div>
                        <div class="detail-value">${book.totalCopies}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Status</div>
                        <div class="detail-value ${status.class}">${status.text}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Times Borrowed</div>
                        <div class="detail-value">${book.borrowCount}</div>
                    </div>
                </div>
            </div>
        `;
    });

    const totals = calculateTotalBooks();
    reportHTML += `
        <div class="summary-section">
            <h3>📊 Summary</h3>
            <div class="summary-grid">
                <div class="summary-item">
                    <div class="summary-value">${totals.totalAvailable}</div>
                    <div class="summary-label">Total Available</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${totals.totalBorrowed}</div>
                    <div class="summary-label">Total Borrowed</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${library.length}</div>
                    <div class="summary-label">Total Books</div>
                </div>
            </div>
        </div>
    `;

    reportContent.innerHTML = reportHTML;
    document.getElementById('reportSection').classList.remove('hidden');
}

function hideReport() {
    document.getElementById('reportSection').classList.add('hidden');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Menu button listeners
    document.getElementById('addBookBtn').addEventListener('click', () => showForm('addBookForm'));
    document.getElementById('borrowBookBtn').addEventListener('click', () => showForm('borrowBookForm'));
    document.getElementById('returnBookBtn').addEventListener('click', () => showForm('returnBookForm'));
    document.getElementById('showReportBtn').addEventListener('click', showReport);

    // Add Book form submission
    document.getElementById('addBookFormElement').addEventListener('submit', function(e) {
        e.preventDefault();
        const title = document.getElementById('bookTitle').value;
        const author = document.getElementById('authorName').value;
        const copies = parseInt(document.getElementById('numCopies').value);
        
        if (addBook(title, author, copies)) {
            hideForm('addBookForm');
        }
    });

    // Borrow Book form submission
    document.getElementById('borrowBookFormElement').addEventListener('submit', function(e) {
        e.preventDefault();
        const title = document.getElementById('borrowTitle').value;
        
        if (borrowBook(title)) {
            hideForm('borrowBookForm');
        }
    });

    // Return Book form submission
    document.getElementById('returnBookFormElement').addEventListener('submit', function(e) {
        e.preventDefault();
        const title = document.getElementById('returnTitle').value;
        
        if (returnBook(title)) {
            hideForm('returnBookForm');
        }
    });
});
