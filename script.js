// Check these values against your university's grading policy.
const points = {
  'A+': 4, A: 4, 'A-': 3.7, 'B+': 3.3, B: 3, 'B-': 2.7,
  'C+': 2.3, C: 2, 'C-': 1.7, 'D+': 1.3, D: 1, F: 0,
};

const STORAGE_KEY = 'grade-plan-courses-v1';
const byId = (id) => document.getElementById(id);
const form = byId('course-form');
const list = byId('list');
let courses = loadCourses();

for (const grade of Object.keys(points)) {
  byId('grade').add(new Option(grade, grade));
}

function loadCourses() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(stored)) return [];
    return stored.filter((course) => course && typeof course.name === 'string' &&
      Number.isFinite(course.credits) && course.credits > 0 &&
      Object.hasOwn(points, course.grade));
  } catch {
    return [];
  }
}

function saveCourses() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  } catch {
    byId('form-message').textContent = 'Could not save in this browser. Your current list is still available.';
  }
}

function render() {
  list.replaceChildren();
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
  const totalPoints = courses.reduce((sum, course) => sum + course.credits * points[course.grade], 0);
  const gpa = totalCredits ? totalPoints / totalCredits : 0;

  courses.forEach((course, index) => {
    const item = document.createElement('li');
    item.className = 'course-item';

    const grade = document.createElement('span');
    grade.className = 'grade-chip';
    grade.textContent = course.grade;

    const info = document.createElement('div');
    info.className = 'course-info';
    const name = document.createElement('div');
    name.className = 'course-name';
    name.textContent = course.name;
    const meta = document.createElement('div');
    meta.className = 'course-meta';
    meta.textContent = `${course.credits} ${course.credits === 1 ? 'credit' : 'credits'}`;
    info.append(name, meta);

    const remove = document.createElement('button');
    remove.className = 'remove-button';
    remove.type = 'button';
    remove.dataset.index = String(index);
    remove.setAttribute('aria-label', `Remove ${course.name}`);
    remove.textContent = '×';
    item.append(grade, info, remove);
    list.append(item);
  });

  byId('result').textContent = gpa.toFixed(2);
  byId('score-fill').style.width = `${Math.min(gpa / 4, 1) * 100}%`;
  byId('score-caption').textContent = totalCredits
    ? `${totalCredits} ${totalCredits === 1 ? 'credit' : 'credits'} · weighted average`
    : 'Add a course to get started';
  byId('course-count').textContent = String(courses.length);
  byId('empty-state').hidden = courses.length > 0;
  byId('clear').hidden = courses.length === 0;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = byId('name').value.trim();
  const credits = Number(byId('credits').value);
  const grade = byId('grade').value;
  const message = byId('form-message');
  message.textContent = '';

  if (!name) {
    message.textContent = 'Enter a course name first.';
    byId('name').focus();
    return;
  }
  if (!Number.isFinite(credits) || credits < 0.5 || credits > 30) {
    message.textContent = 'Credits must be between 0.5 and 30.';
    byId('credits').focus();
    return;
  }

  courses.push({ name, credits, grade });
  saveCourses();
  render();
  byId('result').classList.remove('bump');
  requestAnimationFrame(() => byId('result').classList.add('bump'));
  form.reset();
  byId('name').focus();
});

list.addEventListener('click', (event) => {
  const button = event.target.closest('.remove-button');
  if (!button) return;
  courses.splice(Number(button.dataset.index), 1);
  saveCourses();
  render();
});

byId('clear').addEventListener('click', () => {
  courses = [];
  saveCourses();
  render();
  byId('name').focus();
});

render();
