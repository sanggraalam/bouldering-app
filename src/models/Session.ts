import { Model } from '@nozbe/watermelondb';
import { field, date, readonly, children } from '@nozbe/watermelondb/decorators';
import Boulder from './Boulder';

export default class Session extends Model {
  static table = 'sessions';

  static associations = {
    boulders: { type: 'has_many' as const, foreignKey: 'session_id' },
  };

  @field('gym_id') gymId!: string | null;
  @field('start_time') startTime!: number;
  @field('end_time') endTime!: number | null;
  @field('notes') notes!: string | null;
  @children('boulders') boulders!: Boulder[];
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
