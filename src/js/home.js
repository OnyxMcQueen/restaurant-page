import "../css/home.css";

function loadHome(){
  const home = document.createElement('main');
  home.classList.add('home');

  home.innerHTML = `
    <h1>Welcome to Flavor Haven</h1>
    <p class="tagline">Serving joy, comfort, and flavor — one plate at a time.</p>

    <img src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80" alt="A delicious plate of food" />

    <section class="info">
      <h2>Hours</h2>
      <p>Monday – Friday: 11:00am – 9:00pm</p>
      <p>Saturday – Sunday: 10:00am – 10:00pm</p>
    </section>

    <section class="info">
      <h2>Location</h2>
      <p>123 Flavor Street<br />Taste City, FL 54321</p>
    </section>

    <section class="info">
      <h2>Why You'll Love Us</h2>
      <p>At Flavor Haven, we blend local ingredients, family recipes, and culinary passion into meals that leave you smiling. Whether you're grabbing a quick bite or celebrating something special, our warm and welcoming space is your home away from home.</p>
    </section>
  `;

  return home;
}

export default loadHome;