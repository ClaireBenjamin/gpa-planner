// Check these values against your university's grading policy
const points = { "A+": 4, "A": 4, "A-": 3.7, "B+": 3.3, "B": 3, "B-": 2.7,
                 "C+": 2.3, "C": 2, "C-": 1.7, "D+": 1.3, "D": 1, "F": 0 };
const courses = [];
const byId = (id) => document.getElementById(id);

for (const g in points) byId("grade").add(new Option(g, g));

byId("add").addEventListener("click", () => {
  const name = byId("name").value.trim();
  const credits = Number(byId("credits").value);
  const grade = byId("grade").value;
  if (!name || credits <= 0) return;

  courses.push({ credits, grade });
  const item = document.createElement("li");
  item.textContent = `${name}: ${credits} cr, ${grade}`;
  byId("list").appendChild(item);

  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const totalPoints = courses.reduce((sum, c) => sum + c.credits * points[c.grade], 0);
  byId("result").textContent = `GPA: ${(totalPoints / totalCredits).toFixed(2)}`;
  byId("name").value = "";
});
