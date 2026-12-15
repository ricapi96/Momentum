

// MOMENTUM
// Make progress measurable.

// Exercise templates
function strength(name, weight, sets, reps) {
    return {
        name,
        type: "strength",
        weight,
        sets,
        reps,
        completed: false
    };
}

function timed(name, minutes) {
    return {
        name,
        type: "timed",
        minutes,
        completed: false
    };
}

function hold(name, sets, seconds) {
    return {
        name,
        type: "hold",
        sets,
        seconds,
        completed: false
    };
}

function bodyweight(name, sets, reps) {
    return {
        name,
        type: "bodyweight",
        sets,
        reps,
        completed: false
    };
}

// Default weekly workout schedule
const workouts = {
    monday: {
        title: "Full Body & Cardio",
        exercises: [
            timed("Indoor track", 10),
            strength("Leg press", 40, 2, 12),
            strength("Back extension", 25, 2, 12),
            strength("Chest press", 25, 2, 12),
            strength("Lat pulldown", 25, 2, 12),
            strength("Seated leg curl", 30, 2, 12),
            strength("Seated row", 25, 2, 12),
            strength("Hip abductor", 25, 2, 15),
            hold("Wall plank", 2, 20),
            timed("Track, elliptical or stationary bike", 20),
            timed("Gentle stretching", 5)
        ]
    },

    tuesday: {
        title: "Pool & Walking",
        exercises: [
            timed("Indoor track", 15),
            timed("Pool walking", 10),
            timed("Swimming or Aqua Fitness", 20),
            timed("Gentle stretching", 5)
        ]
    },

    wednesday: {
        title: "Upper Body & Cardio",
        exercises: [
            timed("Warm-up", 10),
            strength("Chest press", 25, 2, 12),
            strength("Lat pulldown", 25, 2, 12),
            strength("Seated row", 25, 2, 12),
            strength("Shoulder press", 10, 2, 12),
            strength("Bicep curl", 10, 2, 12),
            strength("Tricep pushdown", 10, 2, 12),
            timed("Cardio", 15),
            timed("Gentle stretching", 5)
        ]
    },

    thursday: {
        title: "Pool, Core & Flexibility",
        exercises: [
            timed("Indoor track", 10),
            hold("Wall plank", 2, 20),
            bodyweight("Standing side bends", 2, 12),
            bodyweight("Standing knee raises", 2, 10),
            timed("Pool walking", 10),
            timed("Swimming or Aqua Fitness", 15),
            timed("Full-body stretching", 5)
        ]
    },

    friday: {
        title: "Lower Body & Cardio",
        exercises: [
            timed("Warm-up", 10),
            strength("Leg press", 40, 2, 12),
            strength("Seated leg curl", 30, 2, 12),
            strength("Leg extension", 10, 2, 12),
            strength("Hip abductor", 25, 2, 15),
            strength("Hip adductor", 20, 2, 15),
            bodyweight("Standing calf raises", 2, 15),
            timed("Cardio", 15),
            timed("Gentle stretching", 5)
        ]
    },

    saturday: {
        title: "Cardio & Endurance",
        exercises: [
            timed("Indoor track or treadmill", 20),
            timed("Stationary bike or elliptical", 15),
            timed("Swimming or water walking", 20),
            timed("Gentle stretching", 5)
        ]
    },

    sunday: {
        title: "Active Recovery or Rest",
        exercises: [
            timed("Relaxed walking", 15),
            timed("Gentle swimming or pool walking", 15),
            timed("Yoga or full-body stretching", 5)
        ]
    }
};

// Days of the week
const days = Object.keys(workouts);

// HTML elements
const workoutList = document.getElementById("workout-list");
const workoutCount = document.getElementById("workout-count");
const weeklyProgress = document.getElementById("weekly-progress");
const currentDate = document.getElementById("current-date");
const progressData = document.getElementById("progress-data");
const workoutHistory = document.getElementById("workout-history");
const dayButtons = document.querySelectorAll(".day-selector button");

// Make an independent copy of an object
function clone(data) {
    return JSON.parse(JSON.stringify(data));
}

// Get the Monday of the current week
function getWeekStart() {
    const date = new Date();
    const difference = (date.getDay() + 6) % 7;

    date.setDate(date.getDate() - difference);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Get today's weekday
function getToday() {
    return new Date()
        .toLocaleDateString("en-US", { weekday: "long" })
        .toLowerCase();
}

// Load saved data
const storageKey = "momentumWorkoutData";

let savedData;

try {
    savedData = JSON.parse(localStorage.getItem(storageKey));
} catch {
    savedData = null;
}

if (!savedData || !savedData.weeks || !savedData.templates) {
    savedData = {
        templates: clone(workouts),
        weeks: {}
    };
}

let currentWeek = getWeekStart();
let selectedDay = getToday();

// Save all data
function saveData() {
    localStorage.setItem(
        storageKey,
        JSON.stringify(savedData)
    );
}

// Create a fresh week
function createWeek(week) {
    if (savedData.weeks[week]) return;

    savedData.weeks[week] = {};

    days.forEach(day => {
        const template = clone(savedData.templates[day]);

        savedData.weeks[week][day] = {
            title: template.title,
            completed: false,
            exercises: template.exercises.map(exercise => ({
                ...exercise,
                completed: false
            }))
        };
    });

    saveData();
}

// Display today's date
function displayDate() {
    currentDate.textContent = new Date().toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }
    );
}

// Format exercise details
function exerciseDetails(exercise) {
    switch (exercise.type) {
        case "strength":
            return `${exercise.weight} lbs | ${exercise.sets} × ${exercise.reps}`;

        case "timed":
            return `${exercise.minutes} minutes`;

        case "hold":
            return `${exercise.sets} × ${exercise.seconds} seconds`;

        case "bodyweight":
            return `${exercise.sets} × ${exercise.reps}`;

        default:
            return "";
    }
}

// Create a reusable action button
function createButton(text, action) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = text;
    button.style.padding = "6px 12px";
    button.style.border = "1px solid var(--border)";
    button.style.borderRadius = "8px";
    button.style.backgroundColor = "var(--background)";
    button.style.color = "var(--primary-dark)";

    button.addEventListener("click", action);

    return button;
}

// Display the selected day's workout
function displayWorkout(day) {
    selectedDay = day;
    workoutList.innerHTML = "";

    const workout = savedData.weeks[currentWeek][day];

    const heading = document.createElement("h3");
    heading.textContent = workout.title;
    workoutList.appendChild(heading);

    workout.exercises.forEach((exercise, index) => {
        const item = document.createElement("div");
        item.className = "workout-item";
        item.style.flexWrap = "wrap";

        // Exercise checkbox and description
        const label = document.createElement("label");
        label.style.display = "flex";
        label.style.alignItems = "center";
        label.style.gap = "12px";
        label.style.flex = "1";
        label.style.minWidth = "160px";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = exercise.completed;

        const description = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = exercise.name;

        const details = document.createElement("div");
        details.textContent = exerciseDetails(exercise);
        details.style.fontSize = "0.85rem";
        details.style.color = "var(--muted)";

        description.append(name, details);

        description.classList.toggle(
            "completed",
            exercise.completed
        );

        checkbox.addEventListener("change", () => {
            exercise.completed = checkbox.checked;

            description.classList.toggle(
                "completed",
                checkbox.checked
            );

            saveData();
            updateProgress();
        });

        label.append(checkbox, description);

        // Edit and remove buttons
        const editButton = createButton("Edit", () => {
            editExercise(day, index);
        });

        const removeButton = createButton("×", () => {
            removeExercise(day, index);
        });

        removeButton.setAttribute(
            "aria-label",
            `Remove ${exercise.name}`
        );

        item.append(label, editButton, removeButton);
        workoutList.appendChild(item);
    });

    // Workout action buttons
    const actions = document.createElement("div");

    actions.style.display = "flex";
    actions.style.flexWrap = "wrap";
    actions.style.gap = "8px";
    actions.style.marginTop = "20px";

    actions.append(
        createButton("+ Exercise", () => addExercise(day)),
        createButton("+ Fitness Class", () => addClass(day))
    );

    workoutList.appendChild(actions);

    // Independent day completion checkbox
    const completion = document.createElement("label");

    completion.style.display = "flex";
    completion.style.alignItems = "center";
    completion.style.gap = "12px";
    completion.style.marginTop = "24px";
    completion.style.padding = "16px";
    completion.style.borderRadius = "10px";
    completion.style.backgroundColor = "var(--background)";
    completion.style.fontWeight = "600";

    const dayCheckbox = document.createElement("input");

    dayCheckbox.type = "checkbox";
    dayCheckbox.checked = workout.completed;

    dayCheckbox.addEventListener("change", () => {
        workout.completed = dayCheckbox.checked;

        saveData();
        updateProgress();
        updateDayButtons();
    });

    completion.append(
        dayCheckbox,
        document.createTextNode("Mark Day as Complete")
    );

    workoutList.appendChild(completion);

    updateDayButtons();
}

// Update weekday buttons and completion indicators
function updateDayButtons() {
    dayButtons.forEach(button => {
        const day = button.dataset.day;
        const workout = savedData.weeks[currentWeek][day];

        const abbreviation =
            day.charAt(0).toUpperCase() + day.slice(1, 3);

        button.textContent = workout.completed
            ? `${abbreviation} ✓`
            : abbreviation;

        button.classList.toggle(
            "active",
            day === selectedDay
        );

        button.style.borderColor = workout.completed
            ? "var(--primary)"
            : "";
    });
}

// Prompt for a valid number
function askNumber(message, current, minimum = 0) {
    const answer = prompt(message, current);

    if (answer === null || answer.trim() === "") {
        return null;
    }

    const number = Number(answer);

    if (!Number.isFinite(number) || number < minimum) {
        alert("Please enter a valid number.");
        return null;
    }

    return number;
}

// Collect exercise details
function configureExercise(exercise) {
    const updated = clone(exercise);

    if (updated.type === "strength") {
        updated.weight = askNumber("Weight in lbs:", updated.weight);
        if (updated.weight === null) return null;
    }

    if (["strength", "hold", "bodyweight"].includes(updated.type)) {
        updated.sets = askNumber("Number of sets:", updated.sets, 1);
        if (updated.sets === null) return null;
    }

    if (["strength", "bodyweight"].includes(updated.type)) {
        updated.reps = askNumber("Reps per set:", updated.reps, 1);
        if (updated.reps === null) return null;
    }

    if (updated.type === "timed") {
        updated.minutes = askNumber("Duration in minutes:", updated.minutes, 1);
        if (updated.minutes === null) return null;
    }

    if (updated.type === "hold") {
        updated.seconds = askNumber("Seconds per set:", updated.seconds, 1);
        if (updated.seconds === null) return null;
    }

    return updated;
}

// Edit an existing exercise
function editExercise(day, index) {
    const workout = savedData.weeks[currentWeek][day];
    const exercise = workout.exercises[index];

    const name = prompt("Exercise name:", exercise.name);

    if (!name || !name.trim()) return;

    const updated = configureExercise({
        ...exercise,
        name: name.trim()
    });

    if (!updated) return;

    workout.exercises[index] = updated;

    if (confirm("Use this updated workout for future weeks too?")) {
        updateTemplate(day);
    }

    saveData();
    displayWorkout(day);
    updateProgress();
}

// Add a new exercise
function addExercise(day) {
    const name = prompt("Exercise name:");

    if (!name || !name.trim()) return;

    const type = prompt(
        "Choose exercise type:\n" +
        "1 - Strength training\n" +
        "2 - Timed activity\n" +
        "3 - Hold or plank\n" +
        "4 - Bodyweight exercise",
        "1"
    );

    let exercise;

    switch (type) {
        case "1":
            exercise = strength(name.trim(), 0, 2, 12);
            break;

        case "2":
            exercise = timed(name.trim(), 15);
            break;

        case "3":
            exercise = hold(name.trim(), 2, 20);
            break;

        case "4":
            exercise = bodyweight(name.trim(), 2, 12);
            break;

        default:
            return;
    }

    exercise = configureExercise(exercise);

    if (!exercise) return;

    savedData.weeks[currentWeek][day].exercises.push(exercise);

    if (confirm("Include this workout in future weeks too?")) {
        updateTemplate(day);
    }

    saveData();
    displayWorkout(day);
    updateProgress();
}

// Remove an exercise
function removeExercise(day, index) {
    const workout = savedData.weeks[currentWeek][day];
    const exercise = workout.exercises[index];

    if (!confirm(`Remove ${exercise.name}?`)) return;

    workout.exercises.splice(index, 1);

    if (confirm("Save this revised workout for future weeks too?")) {
        updateTemplate(day);
    }

    saveData();
    displayWorkout(day);
    updateProgress();
}

// Add or substitute a fitness class
function addClass(day) {
    const name = prompt(
        "Enter your fitness class:\n" +
        "Pilates, Yoga, Aqua Fitness, Dance, etc."
    );

    if (!name || !name.trim()) return;

    const minutes = askNumber("Class duration in minutes:", 45, 1);

    if (minutes === null) return;

    const workout = savedData.weeks[currentWeek][day];

    const replace = confirm(
        "Replace today's workout with this class?\n\n" +
        "OK = Replace workout\n" +
        "Cancel = Add class to workout"
    );

    const fitnessClass = timed(name.trim(), minutes);

    if (replace) {
        workout.exercises = [fitnessClass];
    } else {
        workout.exercises.push(fitnessClass);
    }

    saveData();
    displayWorkout(day);
    updateProgress();
}

// Save a revised routine for future weeks
function updateTemplate(day) {
    const workout = savedData.weeks[currentWeek][day];

    savedData.templates[day] = {
        title: workout.title,
        exercises: workout.exercises.map(exercise => ({
            ...exercise,
            completed: false
        }))
    };
}

// Calculate weekly statistics
function getWeekStats(weekData) {
    let completedDays = 0;
    let completedExercises = 0;
    let totalExercises = 0;
    let totalMinutes = 0;
    let totalWeight = 0;

    days.forEach(day => {
        const workout = weekData[day];

        if (workout.completed) {
            completedDays++;
        }

        workout.exercises.forEach(exercise => {
            totalExercises++;

            if (!exercise.completed) return;

            completedExercises++;

            if (exercise.type === "timed") {
                totalMinutes += exercise.minutes;
            }

            if (exercise.type === "strength") {
                totalWeight +=
                    exercise.weight *
                    exercise.sets *
                    exercise.reps;
            }
        });
    });

    return {
        completedDays,
        completedExercises,
        totalExercises,
        totalMinutes,
        totalWeight
    };
}

// Update the dashboard and progress section
function updateProgress() {
    const stats = getWeekStats(
        savedData.weeks[currentWeek]
    );

    const percentage = Math.round(
        (stats.completedDays / 7) * 100
    );

    workoutCount.textContent = stats.completedDays;
    weeklyProgress.value = stats.completedDays;

    progressData.innerHTML = `
        <p>Days completed:
            <strong>${stats.completedDays}/7</strong>
        </p>

        <p>Weekly progress:
            <strong>${percentage}%</strong>
        </p>

        <p>Exercises completed:
            <strong>${stats.completedExercises}/${stats.totalExercises}</strong>
        </p>

        <p>Activity minutes logged:
            <strong>${stats.totalMinutes}</strong>
        </p>

        <p>Total weight lifted:
            <strong>${stats.totalWeight.toLocaleString()} lbs</strong>
        </p>
    `;
}

// Display saved workout history
function displayHistory() {
    workoutHistory.innerHTML = "";

    const previousWeeks = Object.keys(savedData.weeks)
        .filter(week => week !== currentWeek)
        .sort()
        .reverse();

    if (previousWeeks.length === 0) {
        workoutHistory.textContent =
            "Your workout history will appear here.";

        return;
    }

    previousWeeks.forEach(week => {
        const weekData = savedData.weeks[week];
        const stats = getWeekStats(weekData);

        const entry = document.createElement("details");

        entry.style.padding = "12px 0";
        entry.style.borderBottom = "1px solid var(--border)";

        const summary = document.createElement("summary");

        summary.textContent =
            `Week of ${week} — ${stats.completedDays}/7 days completed`;

        summary.style.cursor = "pointer";
        summary.style.fontWeight = "600";

        entry.appendChild(summary);

        const statistics = document.createElement("p");

        statistics.textContent =
            `${stats.completedExercises} exercises completed | ` +
            `${stats.totalMinutes} activity minutes | ` +
            `${stats.totalWeight.toLocaleString()} lbs lifted`;

        statistics.style.margin = "10px 0";

        entry.appendChild(statistics);

        days.forEach(day => {
            const workout = weekData[day];

            const heading = document.createElement("h3");

            heading.textContent =
                day.charAt(0).toUpperCase() +
                day.slice(1) +
                (workout.completed ? " ✓" : "");

            entry.appendChild(heading);

            workout.exercises.forEach(exercise => {
                const line = document.createElement("p");

                line.textContent =
                    (exercise.completed ? "✓ " : "○ ") +
                    exercise.name +
                    " — " +
                    exerciseDetails(exercise);

                line.style.fontSize = "0.9rem";

                entry.appendChild(line);
            });
        });

        workoutHistory.appendChild(entry);
    });
}

// Automatically start a new week on Monday
function checkForNewWeek() {
    const newWeek = getWeekStart();

    if (newWeek !== currentWeek) {
        currentWeek = newWeek;
        selectedDay = getToday();

        createWeek(currentWeek);
        initializeApp();
    }

    displayDate();
}

// Weekday navigation
dayButtons.forEach(button => {
    button.addEventListener("click", () => {
        checkForNewWeek();
        displayWorkout(button.dataset.day);
    });
});

// Initialize Momentum
function initializeApp() {
    createWeek(currentWeek);
    displayDate();
    displayWorkout(selectedDay);
    updateProgress();
    displayHistory();
}

initializeApp();

// Check for a new week every minute
setInterval(checkForNewWeek, 60000);

// Check when returning to the app
window.addEventListener("focus", checkForNewWeek);
