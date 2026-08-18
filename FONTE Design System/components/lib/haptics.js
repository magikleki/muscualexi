/* FONTE haptics — échoue silencieusement si non supporté. */
export const HAPTIC_PATTERNS={tick:8,confirm:18,alert:[30,60,30],success:[12,40,12,40,24]};
export function haptic(type='tick'){
  try{const p=HAPTIC_PATTERNS[type];if(p&&navigator.vibrate)navigator.vibrate(p);}catch(e){}
}
