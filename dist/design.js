export const choices = {
  hair: ['fluffy', 'side-sweep', 'spiky', 'bob', 'crop', 'long', 'curtains', 'bun', 'puffs'],
  emotion: ['smile', 'joy', 'surprise', 'sad', 'angry', 'wink'],
  outfit: [
    'hoodie',
    't-shirt',
    'shirt',
    'stripes',
    'overalls',
    'coder',
    'varsity',
    'jersey',
    'vest',
    'raincoat',
    'sailor',
    'puffer',
  ],
  glasses: ['none', 'round', 'square', 'gold', 'cat-eye', 'shades'],
  action: ['idle', 'walk', 'run', 'wave', 'jump', 'dance', 'talk', 'music', 'film'],
  style: ['smooth', 'pixel64', 'pixel128'],
}
export function describe(s) {
  return {
    style: choices.style[[0, 64, 128].indexOf(s.pixel)],
    hair: choices.hair[s.hair],
    hairColor: s.color,
    skin: s.skin,
    outfit: choices.outfit[s.outfit],
    shirt: s.shirt,
    emotion: choices.emotion[s.face],
    glasses: choices.glasses[s.glasses],
    headphones: s.phones,
    headphoneColor: s.cups,
    frog: s.frog,
    shadow: s.shadow,
    logo: s.logoImage?.src ?? null,
  }
}
export async function restore(d) {
  const logoImage = d.logo ? new Image() : null
  if (logoImage) {
    logoImage.src = d.logo
    await logoImage.decode()
  }
  return {
    pixel: [0, 64, 128][choices.style.indexOf(d.style)],
    hair: choices.hair.indexOf(d.hair),
    color: d.hairColor,
    skin: d.skin,
    outfit: choices.outfit.indexOf(d.outfit),
    shirt: d.shirt,
    face: choices.emotion.indexOf(d.emotion),
    glasses: choices.glasses.indexOf(d.glasses),
    phones: d.headphones,
    cups: d.headphoneColor,
    frog: d.frog,
    shadow: d.shadow,
    logoImage,
  }
}
