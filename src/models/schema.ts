import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'boulders',
      columns: [
        { name: 'gym_id', type: 'string', isOptional: true },
        { name: 'grade_scale', type: 'string' },
        { name: 'grade_value', type: 'string' },
        { name: 'normalized_grade', type: 'number', isOptional: true },
        { name: 'attempts', type: 'number' },
        { name: 'is_flash', type: 'boolean' },
        { name: 'is_onsight', type: 'boolean' },
        { name: 'is_send', type: 'boolean' },
        { name: 'notes', type: 'string', isOptional: true },
        { name: 'date', type: 'number' },
        { name: 'session_id', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'sessions',
      columns: [
        { name: 'gym_id', type: 'string', isOptional: true },
        { name: 'start_time', type: 'number' },
        { name: 'end_time', type: 'number', isOptional: true },
        { name: 'notes', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'gyms',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'color_map', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
  ],
});
