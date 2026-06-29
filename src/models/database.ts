import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { schema } from './schema';
import Boulder from './Boulder';
import Session from './Session';
import Gym from './Gym';

const adapter = new SQLiteAdapter({
  schema,
  jsi: false,
  onSetUpError: (error) => {
    console.error('Database setup error:', error);
  },
});

const database = new Database({
  adapter,
  modelClasses: [Boulder, Session, Gym],
});

export default database;
