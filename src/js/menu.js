import "../css/menu.css";

function loadMenu(){
  const menu = document.createElement('main');
  menu.classList.add('menu');

  menu.innerHTML = `
  <h1>Our Menu</h1>

  <img src="https://images.unsplash.com/photo-1622020957465-9c260f8b58c3?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Person holding a menu" />

  <div class="menu-items">
    <div class="menu-item">
      <h2>Spaghetti Carbonara</h2>
      <p class="description">Classic Roman pasta with creamy egg sauce, pancetta, and parmesan.</p>
      <p class="price">$14.95</p>
    </div>
    <div class="menu-item">
      <h2>Margherita Pizza</h2>
      <p class="description">Fresh mozzarella, basil, and tomato sauce on a wood-fired crust.</p>
      <p class="price">$12.50</p>
    </div>
    <div class="menu-item">
      <h2>Grilled Salmon</h2>
      <p class="description">Salmon fillet with garlic lemon butter and roasted vegetables.</p>
      <p class="price">$18.75</p>
    </div>
    <div class="menu-item">
      <h2>Caesar Salad</h2>
      <p class="description">Crisp romaine with creamy Caesar dressing, croutons, and parmesan.</p>
      <p class="price">$9.50</p>
    </div>
  </div>
  `;

  return menu;
}

export default loadMenu;