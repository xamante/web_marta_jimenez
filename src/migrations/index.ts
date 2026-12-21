import * as migration_20261215_004911_inicial from './20261215_004911_inicial';
import * as migration_20261221_104553_biografia from './20261221_104553_biografia';

export const migrations = [
  {
    up: migration_20261215_004911_inicial.up,
    down: migration_20261215_004911_inicial.down,
    name: '20261215_004911_inicial',
  },
  {
    up: migration_20261221_104553_biografia.up,
    down: migration_20261221_104553_biografia.down,
    name: '20261221_104553_biografia'
  },
];
