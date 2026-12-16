
const articles = [
  {
    category: "PC",
    title: "Perkembangan dunia PC Gaming",
    description: "Berita terbaru teknologi dan game PC.",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800"
  },
  {
    category: "Mobile",
    title: "Masa depan game mobile",
    description: "Game Android dan iOS semakin berkembang.",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800"
  },
  {
    category: "PlayStation",
    title: "Berita terbaru PlayStation",
    description: "Update game dan konsol PlayStation.",
    image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=800"
  },
  {
    category: "Xbox",
    title: "Dunia Xbox Gaming",
    description: "Game terbaru dan kabar Xbox.",
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800"
  },
  {
    category: "Nintendo",
    title: "Berita Nintendo",
    description: "Update konsol dan game Nintendo.",
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800"
  },
  {
    category: "Esports",
    title: "Kompetisi esports dunia",
    description: "Ikuti perkembangan turnamen global.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800"
  }
];

const newsGrid = document.getElementById("newsGrid");

function showNews(category = "all") {
  const filtered = category === "all"
    ? articles
    : articles.filter(item => item.category === category);

  newsGrid.innerHTML = filtered.map(item => `
    <article class="news-card">
      <img src="${item.image}" alt="${item.category}" loading="lazy">
      <div class="news-content">
        <small>${item.category}</small>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filters .active")
      ?.classList.remove("active");

    button.classList.add("active");
    showNews(button.dataset.filter === "all"
      ? "all"
      : button.dataset.filter);
  });
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("open");
  });
});

showNews();
