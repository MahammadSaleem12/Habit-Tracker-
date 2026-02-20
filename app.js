let habits = JSON.parse(localStorage.getItem("habits")) || {};

function save() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

function today() {
    return new Date().toISOString().split("T")[0];
}

function addHabit() {
    const input = document.getElementById("habitInput");
    const name = input.value.trim();
    if (!name) return;

    habits[name] = habits[name] || [];
    input.value = "";
    save();
    renderHabits();
}

function toggleHabit(name) {
    const t = today();
    const index = habits[name].indexOf(t);

    if (index > -1)
        habits[name].splice(index, 1);
    else
        habits[name].push(t);

    save();
    renderHabits();
    renderCalendar();
}

function renderHabits() {
    const list = document.getElementById("habitList");
    list.innerHTML = "";

    let doneToday = 0;

    for (let habit in habits) {
        const div = document.createElement("div");
        div.className = "habit";

        const completed = habits[habit].includes(today());
        if (completed) {
            div.classList.add("complete");
            doneToday++;
        }

        div.innerHTML = `
            <span>${habit}</span>
            <button onclick="toggleHabit('${habit}')">
                ${completed ? "Undo" : "Done"}
            </button>
        `;

        list.appendChild(div);
    }

    document.getElementById("totalHabits").textContent = Object.keys(habits).length;
    document.getElementById("todayDone").textContent = doneToday;
    document.getElementById("streak").textContent = calculateStreak();
}

function calculateStreak() {
    let streak = 0;
    let date = new Date();

    while (true) {
        const d = date.toISOString().split("T")[0];
        let any = Object.values(habits).some(arr => arr.includes(d));
        if (!any) break;
        streak++;
        date.setDate(date.getDate() - 1);
    }
    return streak;
}

function renderCalendar() {
    const cal = document.getElementById("calendar");
    cal.innerHTML = "";

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const days = new Date(year, month + 1, 0).getDate();

    for (let d = 1; d <= days; d++) {
        const dateStr = new Date(year, month, d).toISOString().split("T")[0];

        let count = 0;
        for (let habit in habits)
            if (habits[habit].includes(dateStr)) count++;

        const div = document.createElement("div");
        div.className = "day";
        if (count > 0) div.classList.add(`level-${Math.min(count, 4)}`);

        div.innerHTML = `<span>${d}</span>`;
        cal.appendChild(div);
    }
}

renderHabits();
renderCalendar();
