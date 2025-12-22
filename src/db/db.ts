import knex from 'knex';
import config from '../../knexfile.js';

if (!config.development) {
  throw new Error('Config is missing from knexfile.ts');
}

// Use the 'development' config from knexfile
const db = knex(config.development);

export default db;
