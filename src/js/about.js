import "../css/about.css";

function loadAbout(){
  const about = document.createElement('main');
  about.classList.add('about');

  about.innerHTML = `
  <h1>About Us</h1>
  <div class="about-content">
    <p class="intro">
      Welcome to Flavor Haven! Where tradition meets taste. We are a family-owned restaurant passionate about delivering delicious, homemade meals using the freshest ingredients.
    </p>
    <p class="history">
      Our journey began over two decades ago with a single oven and a dream. Today, we continue to honor that dream by serving dishes inspired by generations of love and flavor.
    </p>
    <p class="mission">
      Whether you're dining in or taking out, we aim to make every meal a memorable one. From our kitchen to your table — welcome to the family.
    </p>
  </div>
  `;

  return about;
}

export default loadAbout;