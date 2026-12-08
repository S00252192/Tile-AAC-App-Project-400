import { TileShape } from '@/types/tile';

const path = '../../../assets/tile_images/';

export const systemTiles: TileShape[] = [
  { word: 'microphone', image: require(`${path}microphone.png`), category: 'system' },
  { word: 'settings', image: require(`${path}settings.png`), category: 'system' },
];
