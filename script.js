// Mock News Data
const newsData = [
    { 
        id: 1, 
        title: "Major International Summit Begins Today", 
        desc: "World leaders gather to discuss climate and trade agreements.", 
        img: "https://via.placeholder.com/800x400?text=Breaking+News", 
        category: "World", 
        featured: true 
    },
    { id: 2, title: "Champions League Final Preview", desc: "Top teams face off in highly anticipated match.", img: "https://via.placeholder.com/600x400?text=Sports", category: "Sports" },
    { id: 3, title: "AI Breakthrough Announced", desc: "New model promises faster and smarter computing.", img: "https://via.placeholder.com/600x400?text=Tech", category: "Technology" },
    { id: 4, title: "Blockbuster Movie Release", desc: "Fans excited for the return of iconic franchise.", img: "https://via.placeholder.com/600x400?text=Entertainment", category: "Entertainment" },
    { id: 5, title: "Economic Growth Reported", desc: "Positive indicators for global markets this quarter.", img: "https://via.placeholder.com/600x400?text=Business", category: "World" },
    { id: 6, title: "Olympic Records Broken", desc: "Athletes shine with incredible performances.", img: "https://via.placeholder.com/600x400?text=Olympics", category: "Sports" }
];

// Render Featured
const featuredArticle = newsData.find(a => a.featured);
document.getElementById('featured').innerHTML = `
    <img src="\( {featuredArticle.img}" alt=" \){featuredArticle.title}">
    <h1>${featuredArticle.title}</h1>
    <p>${featuredArticle.desc}</p>
    <a href="article.html?id=${featuredArticle.id}">Read Full Article →</a>
`;

// Render News Grid
const grid = document.getElementById('news-grid');
newsData.forEach(article => {
    if (!article.featured) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="\( {article.img}" alt=" \){article.title}">
            <div class="card-body">
                <h3>${article.title}</h3>
                <p>${article.desc}</p>
                <a href="article.html?id=${article.id}">Read More →</a>
            </div>
        `;
        grid.appendChild(card);
    }
});