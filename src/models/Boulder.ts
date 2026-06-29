import { Model } from '@nozbe/watermelondb';
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators';

export default class Boulder extends Model {
  static table = 'boulders';

  static associations = {
    sessions: { type: 'belongs_to' as const, key: 'session_id' },
  };

  @field('gym_id') gymId!: string | null;
  @field('grade_scale') gradeScale!: string;
  @field('grade_value') gradeValue!: string;
  @field('normalized_grade') normalizedGrade!: number | null;
  @field('attempts') attempts!: number;
  @field('is_flash') isFlash!: boolean;
  @field('is_onsight') isOnsight!: boolean;
  @field('is_send') isSend!: boolean;
  @field('notes') notes!: string | null;
  @field('date') date!: number;
  @field('session_id') sessionId!: string | null;
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
