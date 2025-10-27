// --- Hamburger Menu Functionality ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });
}

// --- Job Search Functionality ---
if (document.getElementById('job-search-input')) {
    const searchInput = document.getElementById('job-search-input');
    const locationFilter = document.getElementById('location-filter');
    const jobCards = document.querySelectorAll('.job-card');
    const noResultsMessage = document.getElementById('no-results-message');

    const filterJobs = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedLocation = locationFilter.value;
        let visibleJobs = 0;

        jobCards.forEach(card => {
            const title = card.getAttribute('data-title').toLowerCase();
            const location = card.getAttribute('data-location');
            const description = card.querySelector('.job-description').textContent.toLowerCase();
            const keywordMatch = title.includes(searchTerm) || description.includes(searchTerm);
            const locationMatch = (selectedLocation === 'all' || selectedLocation === location);

            if (keywordMatch && locationMatch) {
                card.style.display = 'block';
                visibleJobs++;
            } else {
                card.style.display = 'none';
            }
        });
        if (noResultsMessage) {
            noResultsMessage.style.display = visibleJobs === 0 ? 'block' : 'none';
        }
    };

    searchInput.addEventListener('keyup', filterJobs);
    locationFilter.addEventListener('change', filterJobs);
}

// --- Google Form Submission for Apply Page ---
if (document.querySelector('.apply-form')) {
    const applyForm = document.querySelector('.apply-form');
    const formContainer = document.querySelector('.apply-form-section .container');

    applyForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Stop the form from submitting the old way

        // Get data from the form fields
        const fullName = document.getElementById('full-name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const resumeLink = document.getElementById('resume-link').value;
        const coverLetter = document.getElementById('cover-letter').value;

        // --- IMPORTANT: Replace with YOUR Google Form details ---
        const googleFormActionURL = 'https://docs.google.com/forms/d/e/1FAIpQLS.../formResponse'; // Replace with your Action URL
        const fullNameEntryID = 'entry.123456789'; // Replace with your Full Name Entry ID
        const emailEntryID = 'entry.987654321';    // Replace with your Email Entry ID
        const phoneEntryID = 'entry.111222333';    // Replace with your Phone Entry ID
        const resumeLinkEntryID = 'entry.444555666';// Replace with your Resume Link Entry ID
        const coverLetterEntryID = 'entry.777888999';// Replace with your Cover Letter Entry ID
        // ---------------------------------------------------------

        const formData = new FormData();
        formData.append(fullNameEntryID, fullName);
        formData.append(emailEntryID, email);
        formData.append(phoneEntryID, phone);
        formData.append(resumeLinkEntryID, resumeLink);
        formData.append(coverLetterEntryID, coverLetter);

        // Send the data to Google Forms in the background
        fetch(googleFormActionURL, {
            method: 'POST',
            body: formData,
            mode: 'no-cors' // Important to avoid CORS errors
        }).then(() => {
            // Show a success message
            const jobTitle = document.getElementById('job-title-display').textContent;
            formContainer.innerHTML = `
                <div class="confirmation-message">
                    <h2>Thank You!</h2>
                    <p>Your application for the <strong>${jobTitle}</strong> has been received. We will be in touch shortly.</p>
                </div>
            `;
        }).catch(error => console.error('Error!', error.message));
    });
}