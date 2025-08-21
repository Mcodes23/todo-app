export default function todo(
  title = "Untitled",
  description = "",
  dueDate = null,
  priority = "normal",
  notes = "",
  checklist = []
) {
  return {
    title,
    description,
    dueDate,
    priority,
    notes,
    checklist,
  };
}
