const normalize = value => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]/g, '');

const isPortfolioRepository = name => {
  const portfolioNames = new Set([
    'portafolio',
    'portfolio',
    'portafoliojuancarlos',
    'portfoliojuancarlos'
  ]);
  return portfolioNames.has(normalize(name));
};

const getKnownProject = (repository, knownProjects) => {
  const repositoryName = normalize(repository.name);
  return knownProjects.find(project =>
    normalize(project.id) === repositoryName ||
    normalize(project.nombre) === repositoryName
  );
};

const getGitHubPagesUrl = repository => {
  const owner = repository.owner.login;
  const ownerSite = `${owner.toLowerCase()}.github.io`;
  return repository.name.toLowerCase() === ownerSite
    ? `https://${owner}.github.io/`
    : `https://${owner}.github.io/${repository.name}/`;
};

const projectFromRepository = (repository, knownProjects, matchedIds) => {
  const knownProject = getKnownProject(repository, knownProjects);
  if (knownProject) matchedIds.add(knownProject.id);

  const homepage = typeof repository.homepage === 'string'
    ? repository.homepage.trim()
    : '';
  const homepageUrl = homepage
    ? (/^https?:\/\//i.test(homepage) ? homepage : `https://${homepage}`)
    : '';
  const knownLinkIsWebsite = knownProject?.enlace &&
    !/^https?:\/\/(www\.)?github\.com\//i.test(knownProject.enlace);
  const projectUrl = homepageUrl ||
    knownProject?.enlace ||
    (repository.has_pages ? getGitHubPagesUrl(repository) : repository.html_url);
  const languages = [
    repository.language,
    ...(Array.isArray(repository.topics) ? repository.topics.slice(0, 3) : [])
  ].filter(Boolean);

  return {
    ...(knownProject ?? {}),
    id: knownProject?.id ?? `github-${repository.id}`,
    nombre: knownProject?.nombre ?? repository.name,
    tipo: knownProject?.tipo ?? {
      es: 'Repositorio público',
      en: 'Public repository',
      fr: 'Dépôt public',
      it: 'Repository pubblico',
      de: 'Öffentliches Repository'
    },
    descripcion: knownProject?.descripcion ?? {
      es: repository.description || 'Proyecto público de GitHub.',
      en: repository.description || 'Public GitHub project.',
      fr: repository.description || 'Projet public sur GitHub.',
      it: repository.description || 'Progetto pubblico su GitHub.',
      de: repository.description || 'Öffentliches GitHub-Projekt.'
    },
    tecnologias: knownProject?.tecnologias ?? [...new Set(languages)],
    imagen: knownProject?.imagen ?? {
      src: `https://opengraph.githubassets.com/${repository.id}/${repository.owner.login}/${repository.name}`,
      alt: {
        es: `Vista previa de ${repository.name}`,
        en: `Preview of ${repository.name}`,
        fr: `Aperçu de ${repository.name}`,
        it: `Anteprima di ${repository.name}`,
        de: `Vorschau von ${repository.name}`
      }
    },
    tipoEnlace: knownProject?.tipoEnlace ?? (
      homepageUrl || knownLinkIsWebsite || repository.has_pages
        ? 'proyecto'
        : 'repositorio'
    ),
    enlace: projectUrl,
    detalles: knownProject?.detalles ?? {
      es: ['Repositorio público en GitHub'],
      en: ['Public GitHub repository'],
      fr: ['Dépôt public sur GitHub'],
      it: ['Repository pubblico su GitHub'],
      de: ['Öffentliches GitHub-Repository']
    }
  };
};

export async function fetchGitHubProjects(owner, knownProjects, signal) {
  const repositories = [];
  let page = 1;

  while (true) {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(owner)}/repos?per_page=100&page=${page}&sort=updated`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        signal
      }
    );

    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        throw new Error('GitHub limitó las solicitudes. Intenta de nuevo más tarde.');
      }
      throw new Error(`GitHub respondió con el estado ${response.status}.`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error('GitHub devolvió una lista de proyectos con formato inesperado.');
    }

    repositories.push(...data);
    if (data.length < 100) break;
    page += 1;
  }

  const matchedIds = new Set();
  const projects = repositories
    .filter(repository =>
      repository &&
      typeof repository.name === 'string' &&
      typeof repository.id === 'number' &&
      typeof repository.html_url === 'string' &&
      repository.owner &&
      typeof repository.owner.login === 'string' &&
      !repository.fork &&
      !repository.archived &&
      !isPortfolioRepository(repository.name)
    )
    .map(repository => projectFromRepository(repository, knownProjects, matchedIds));

  const remainingKnownProjects = knownProjects.filter(project => !matchedIds.has(project.id));
  return [...projects, ...remainingKnownProjects];
}
