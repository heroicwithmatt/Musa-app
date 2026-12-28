// Turns posting settings into the week's empty slots. Focus is set here, not by the model,
// so the rotation in the playbook always holds.
import type { Focus, Slot, WriterBrand } from './types';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const TIMES = ['7:00am', '12:00pm', '6:00pm', '8:30pm'];
const FOCUS: Focus[] = ['What I know', "Who it's for", 'My story'];

export function weekSlots(b: WriterBrand): Slot[] {
  if (b.away.mode === 'pause') return [];
  const out: Slot[] = [];
  b.days.forEach((on, d) => {
    if (!on) return;
    for (let k = 0; k < b.perDay; k++) {
      out.push({ id: `${d}-${k}`, day: DAYS[d], time: TIMES[k], kind: b.slotKinds[k], focus: FOCUS[out.length % FOCUS.length] });
    }
  });
  return out;
}
