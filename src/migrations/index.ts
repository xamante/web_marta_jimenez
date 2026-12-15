import * as migration_20261215_004911_inicial from './20261215_004911_inicial'

export const migrations = [
  {
    up: migration_20261215_004911_inicial.up,
    down: migration_20261215_004911_inicial.down,
    name: '20261215_004911_inicial',
  },
]
