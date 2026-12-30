const normalize = (value) => String(value ?? '').trim().toLowerCase();

export function searchProjects(projects, query = '', category = 'All') {
  const terms = normalize(query).split(/\s+/).filter(Boolean);

  return projects.filter((project) => {
    if (category !== 'All' && project.category !== category) return false;
    if (terms.length === 0) return true;

    const haystack = normalize([
      project.title,
      project.category,
      project.summary,
      ...(project.stack ?? []),
      ...(project.highlights ?? []),
    ].join(' '));

    return terms.every((term) => haystack.includes(term));
  });
}
