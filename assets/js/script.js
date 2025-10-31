function toggleMenu() {
  document.querySelector("nav ul.list-unstyled").classList.toggle("active");

  // On change l’icône (hamburger ↔ croix)
  const icon = document.querySelector(".hamburger i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
}

