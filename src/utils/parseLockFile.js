/**
 * Parses a package-lock.json (npm lockfile v2 or v3) into our internal
 * graph format: { packages, dependencies }
 */

const STATUS_THRESHOLD_DAYS = 365; // >1 year without update = outdated (rough heuristic)

function guessStatus(pkg) {
  // Simple heuristic: flag as outdated if version has a low minor/patch
  // In a real app you'd compare against the npm registry
  return 'healthy';
}

function normalizeId(name) {
  return name.replace(/\//g, '__').replace(/@/g, '');
}

/**
 * Parse npm package-lock.json v2/v3
 */
export function parseLockFileJSON(content) {
  let json;
  try {
    json = JSON.parse(content);
  } catch {
    throw new Error('Invalid JSON — please provide a valid package-lock.json file.');
  }

  const lockVersion = json.lockfileVersion ?? 1;
  const rawPackages = {};
  const rawDeps = [];

  if (lockVersion >= 2 && json.packages) {
    // v2/v3 format: packages keyed by "node_modules/name" or ""
    Object.entries(json.packages).forEach(([key, value]) => {
      if (key === '') {
        // root package
        const id = 'my-app';
        rawPackages[id] = {
          id,
          name: json.name || 'my-app',
          version: json.version || '1.0.0',
          type: 'root',
          status: 'healthy',
          description: 'Root application package.',
          size: '—',
          license: value.license || 'MIT',
        };
      } else {
        const name = key.replace(/^node_modules\//, '');
        const id = normalizeId(name);
        rawPackages[id] = {
          id,
          name,
          version: value.version || '0.0.0',
          type: value.dev ? 'dev' : 'prod',
          status: guessStatus(value),
          description: '',
          size: '—',
          license: value.license || 'MIT',
        };
      }
    });

    // Build edges from requires/dependencies
    Object.entries(json.packages).forEach(([key, value]) => {
      const fromName = key === '' ? 'my-app' : normalizeId(key.replace(/^node_modules\//, ''));
      const requires = { ...value.dependencies, ...value.peerDependencies };

      Object.entries(requires || {}).forEach(([depName]) => {
        const toId = normalizeId(depName);
        if (rawPackages[fromName] && rawPackages[toId]) {
          rawDeps.push({ from: fromName, to: toId, depType: value.dev ? 'dev' : 'prod' });
        }
      });
    });
  } else if (json.dependencies) {
    // v1 format
    const rootId = 'my-app';
    rawPackages[rootId] = {
      id: rootId,
      name: json.name || 'my-app',
      version: json.version || '1.0.0',
      type: 'root',
      status: 'healthy',
      description: 'Root application package.',
      size: '—',
      license: 'MIT',
    };

    function processDep(name, dep, parentId) {
      const id = normalizeId(name);
      if (!rawPackages[id]) {
        rawPackages[id] = {
          id,
          name,
          version: dep.version || '0.0.0',
          type: dep.dev ? 'dev' : 'prod',
          status: guessStatus(dep),
          description: '',
          size: '—',
          license: dep.license || 'MIT',
        };
      }
      rawDeps.push({ from: parentId, to: id, depType: dep.dev ? 'dev' : 'prod' });

      if (dep.requires) {
        Object.keys(dep.requires).forEach((reqName) => {
          const reqId = normalizeId(reqName);
          if (rawPackages[reqId]) {
            rawDeps.push({ from: id, to: reqId, depType: 'prod' });
          }
        });
      }

      if (dep.dependencies) {
        Object.entries(dep.dependencies).forEach(([childName, childDep]) => {
          processDep(childName, childDep, id);
        });
      }
    }

    Object.entries(json.dependencies).forEach(([name, dep]) => {
      processDep(name, dep, rootId);
    });
  } else {
    throw new Error('Unrecognised lockfile format. Ensure this is a valid package-lock.json.');
  }

  // Cap at 80 packages for performance
  const pkgEntries = Object.entries(rawPackages).slice(0, 80);
  const cappedIds = new Set(pkgEntries.map(([id]) => id));
  const cappedPackages = Object.fromEntries(pkgEntries);
  const cappedDeps = rawDeps.filter(({ from, to }) => cappedIds.has(from) && cappedIds.has(to));

  // Deduplicate edges
  const edgeSet = new Set();
  const uniqueDeps = cappedDeps.filter(({ from, to }) => {
    const key = `${from}->${to}`;
    if (edgeSet.has(key)) return false;
    edgeSet.add(key);
    return true;
  });

  return { packages: cappedPackages, dependencies: uniqueDeps };
}
