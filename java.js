let cart = 0;

function changeImage(src) {
  document.getElementById('main-image').src = src;
}

function addToCart() {
  cart++;
  document.getElementById('cart-count').textContent = cart;
}


function openPopup() {
  const popup = document.getElementById('popup');
  popup.classList.add('show');
}

function closePopup() {
  const popup = document.getElementById('popup');
  popup.classList.remove('show');
}


window.addEventListener('load', () => {
  openPopup();
});


document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    answer.classList.toggle('open');
  });
});

