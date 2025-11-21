function handleSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    console.log(`Name: ${name}, Email: ${email}`);
}

const form = document.getElementById('simple-form');
if (form) {
    form.addEventListener('submit', handleSubmit);
} else {
    console.warn('Form with id "simple-form" not found.');
}