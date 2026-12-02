const courses = [
  {icon:"💻", title:"Python dasturlash", level:"Boshlang‘ich", duration:"6 hafta", desc:"Python asoslari va kichik amaliy dasturlar yaratish."},
  {icon:"🎨", title:"Web dizayn", level:"Boshlang‘ich", duration:"4 hafta", desc:"Ranglar, maketlar va foydalanuvchiga qulay interfeys."},
  {icon:"🌐", title:"HTML va CSS", level:"Boshlang‘ich", duration:"3 hafta", desc:"O‘z veb-sahifangizni noldan yaratishni o‘rganing."},
  {icon:"⚡", title:"JavaScript", level:"O‘rta", duration:"5 hafta", desc:"Saytga interaktiv imkoniyatlar qo‘shish."},
  {icon:"🇬🇧", title:"Ingliz tili", level:"Barcha darajalar", duration:"8 hafta", desc:"Kundalik muloqot uchun so‘z boyligi va grammatika."},
  {icon:"📊", title:"Kompyuter savodxonligi", level:"Boshlang‘ich", duration:"2 hafta", desc:"Kompyuter va internetdan samarali foydalanish."}
];

const list = document.querySelector("#course-list");
const search = document.querySelector("#search");
const empty = document.querySelector("#empty");

function renderCourses(query = "") {
  const filtered = courses.filter(course =>
    (course.title + " " + course.desc).toLowerCase().includes(query.toLowerCase())
  );
  list.innerHTML = filtered.map(course => `
    <article class="course">
      <div class="course-icon">${course.icon}</div>
      <h3>${course.title}</h3>
      <p>${course.desc}</p>
      <div class="meta">${course.level} · ${course.duration}</div>
      <button class="choose" data-title="${course.title}">Kursni tanlash</button>
    </article>
  `).join("");
  empty.hidden = filtered.length !== 0;
}

search.addEventListener("input", event => renderCourses(event.target.value));
list.addEventListener("click", event => {
  const button = event.target.closest(".choose");
  if (button) alert(`Siz "${button.dataset.title}" kursini tanladingiz!`);
});
renderCourses();
