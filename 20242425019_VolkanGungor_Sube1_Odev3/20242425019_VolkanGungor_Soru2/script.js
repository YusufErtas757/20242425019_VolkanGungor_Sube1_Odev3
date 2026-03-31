let kategoriler = [
    {
        ad: "Because you watched Gupi",
        filmler: [
            { resim: "https://picsum.photos/300/200?1", yeni: true },
            { resim: "https://picsum.photos/300/200?2", yeni: false },
            { resim: "https://picsum.photos/300/200?3", yeni: false }
        ]
    },
    {
        ad: "Activating Hibernation Mode",
        filmler: [
            { resim: "https://picsum.photos/300/200?4" },
            { resim: "https://picsum.photos/300/200?5" },
            { resim: "https://picsum.photos/300/200?6" }
        ]
    },
    {
        ad: "30-Minute Laughs",
        filmler: [
            { resim: "https://picsum.photos/300/200?7" },
            { resim: "https://picsum.photos/300/200?8" },
            { resim: "https://picsum.photos/300/200?9" }
        ]
    },
    {
        ad: "Only on Netflix",
        filmler: [
            { resim: "https://picsum.photos/300/200?10" },
            { resim: "https://picsum.photos/300/200?11" },
            { resim: "https://picsum.photos/300/200?12" }
        ]
    },
    {
        ad: "Because you watched The Decameron",
        filmler: [
            { resim: "https://picsum.photos/300/200?13", yeni: true },
            { resim: "https://picsum.photos/300/200?14", yeni: true },
            { resim: "https://picsum.photos/300/200?15" }
        ]
    }
];

let container = document.getElementById("container");

for (let i = 0; i < kategoriler.length; i++) {

    let row = document.createElement("div");
    row.className = "row";

    let title = document.createElement("h2");
    title.innerText = kategoriler[i].ad;

    let cards = document.createElement("div");
    cards.className = "cards";

    for (let j = 0; j < kategoriler[i].filmler.length; j++) {

        let film = kategoriler[i].filmler[j];

        let card = document.createElement("div");
        card.className = "card";

        let img = document.createElement("img");
        img.src = film.resim;

        card.appendChild(img);

        if (film.yeni) {
            let badge = document.createElement("div");
            badge.className = "badge";
            badge.innerText = "Recently Added";
            card.appendChild(badge);
        }

        cards.appendChild(card);
    }

    row.appendChild(title);
    row.appendChild(cards);
    container.appendChild(row);
}