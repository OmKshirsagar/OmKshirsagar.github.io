import { describe, expect, it } from 'vitest';
import { warRoomPose } from '../../src/components/journey/scenes/warRoomPose';

describe('warRoomPose', () => {
  it('keeps Om seated until he starts standing, then delays cheering until he faces camera', () => {
    expect(warRoomPose(0.5)).toEqual({ turn: 0, seated: true, cheering: false });
    expect(warRoomPose(0.7)).toEqual({ turn: expect.closeTo(0.5714, 3), seated: false, cheering: false });
    expect(warRoomPose(0.9)).toEqual({ turn: 1, seated: false, cheering: true });
  });
});
