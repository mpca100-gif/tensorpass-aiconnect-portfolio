import type { Project } from './data';

export declare function searchProjects(
  projects: Project[],
  query?: string,
  category?: string,
): Project[];
