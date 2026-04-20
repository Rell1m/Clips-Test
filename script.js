let clips = [];
let activeTags = [];

const SHEET_URL = "ВСТАВЬ_JSON_ССЫЛКУ";

const grid = document.getElementById("grid");
const tagContainer = document.getElementById("tags");
const count = document.getElementById("count");

async function loadData() {
  const res = await fetch(SHEET_URL);
  const data = await res.json();

  clips = data.map(item => ({
    title: item["Название"],
    desc: item["Описание"],
    image: item["Превью"],
    link: item["Ссылка"],
    tags: item["Теги"] ? item["Теги"].split(",") : []
  }));

  render();
  renderTags();
}

function renderTags() {
  const allTags = [...new Set(clips.flatMap(c => c.tags))];

  tagContainer.innerHTML = "";
  allTags.forEach(tag => {
    const el = document.createElement("div");
    el.className = "tag";
    el.innerText = "#" + tag;

    el.onclick = () => {
      if (activeTags.includes(tag)) {
        activeTags = activeTags.filter(t => t !== tag);
      } else {
        activeTags.push(tag);
      }
      render();
      renderTags();
    };

    if (activeTags.includes(tag)) el.classList.add("active");
    tagContainer.appendChild(el);
  });
}

function render() {
  const search = document.getElementById("search").value.toLowerCase();

  let filtered = clips.filter(c =>
    c.title.toLowerCase().includes(search)
  );

  if (activeTags.length) {
    filtered = filtered.filter(c =>
      activeTags.every(t => c.tags.includes(t))
    );
  }

  grid.innerHTML = "";
  count.innerText = `Найдено: ${filtered.length}`;

  filtered.forEach(c => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${c.image}">
      <div class="card-content">
        <h3>${c.title}</h3>
        <p>${c.desc || ""}</p>

        <div class="tags">
          ${c.tags.map(t => `<span>#${t}</span>`).join("")}
        </div>

        <div class="actions">
          <a href="${c.link}" target="_blank">Открыть</a>
          <a href="${c.link}" target="_blank">Скачать</a>
        </div>
      </div>
    `;

    grid.appendChild(div);
  });
}

document.getElementById("search").addEventListener("input", render);

loadData();