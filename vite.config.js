import { defineConfig } from 'vite';

const [repositoryOwner, repositoryName] = (process.env.GITHUB_REPOSITORY || '').split('/');
const isOrganizationSite = repositoryName === `${repositoryOwner}.github.io`;
const githubPagesBase = process.env.GITHUB_ACTIONS && repositoryName && !isOrganizationSite
  ? `/${repositoryName}/`
  : '/';

export default defineConfig({
  base: githubPagesBase,
});
