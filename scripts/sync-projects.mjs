import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { parse } from 'yaml';

const projects = 'src/content/projects';
const target = 'public/projects';
const localArchives = process.argv[2];

function install(slug, { repository, asset, release = 'latest' }) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug) || !/^[\w.-]+\/[\w.-]+$/.test(repository)
      || !/^[\w.-]+\.zip$/.test(asset) || !/^[\w][\w.-]*$/.test(release)) {
    throw new Error('Invalid release metadata for ' + slug);
  }

  const scratch = mkdtempSync('.project-build-');
  const output = join(scratch, 'app');
  const backup = join(scratch, 'previous');
  const destination = join(target, slug);
  try {
    const archive = localArchives ? resolve(localArchives, slug, asset) : join(scratch, asset);
    if (!localArchives) {
      const tag = release === 'latest' ? [] : [release];
      execFileSync('gh', ['release', 'download', ...tag, '--repo', repository,
        '--pattern', asset, '--dir', scratch], { stdio: 'inherit' });
    }

    execFileSync('unzip', ['-q', archive, '-d', output], { stdio: 'inherit' });
    const entries = readdirSync(output, { recursive: true, withFileTypes: true });
    if (entries.some(entry => entry.isSymbolicLink()) || !existsSync(join(output, 'index.html'))) {
      throw new Error('Expected a static site with a root index.html in ' + asset);
    }

    mkdirSync(target, { recursive: true });
    if (existsSync(destination)) renameSync(destination, backup);
    renameSync(output, destination);
    console.log('Installed ' + slug + ' from ' + archive);
  } catch (error) {
    if (existsSync(backup)) renameSync(backup, destination);
    throw error;
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

for (const file of readdirSync(projects)) {
  if (!file.endsWith('.md')) continue;
  const markdown = readFileSync(join(projects, file), 'utf8');
  const frontmatter = markdown.split(/^---\s*$/m)[1];
  const project = parse(frontmatter);
  if (project?.repository) install(basename(file, '.md'), project);
}
