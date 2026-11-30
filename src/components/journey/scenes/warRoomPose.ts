import { MathUtils } from 'three';

export function warRoomPose(fix: number) {
  const turn = MathUtils.clamp((fix - 0.5) / 0.35, 0, 1);
  return { turn, seated: turn < 0.15, cheering: turn > 0.8 };
}
