import { tileColours, TileCategory, TileShape } from '@/types/tile';
import { Directory, File, Paths } from 'expo-file-system';

const customTilesFile = new File(Paths.document, 'custom-tiles.json');
const customImagesDir = new Directory(Paths.document, 'custom-tile-images');

if (!customTilesFile.exists) customTilesFile.create();
if (!customImagesDir.exists) customImagesDir.create();

type StoredTile = { word: string; image: string; category: TileCategory };

async function loadStoredTiles(): Promise<StoredTile[]> {
  const text = await customTilesFile.text();
  return text.trim() ? JSON.parse(text) : [];
}

function toTile(stored: StoredTile): TileShape {
  return { ...stored, image: { uri: new File(customImagesDir, stored.image).uri } };
}

export async function loadCustomTiles(): Promise<TileShape[]> {
  return (await loadStoredTiles()).map(toTile);
}

async function findPictogramId(searchTerm: string): Promise<number> {
  const response = await fetch(
    `https://api.arasaac.org/v1/pictograms/en/search/${encodeURIComponent(searchTerm)}`,
  );
  const results: { _id: number }[] = response.ok ? await response.json() : [];
  if (results.length === 0) throw new Error(`No picture found for "${searchTerm}".`);
  return results[0]._id;
}

export async function addCustomTile(
  word: string,
  imageSearchTerm: string,
  category: string,
): Promise<TileShape> {
  const name = word.trim();
  const searchTerm = imageSearchTerm.trim();
  const tileCategory = category.trim().toLowerCase();

  if (!name) throw new Error('Tile name is required.');
  if (!searchTerm) throw new Error('Tile image search word is required.');
  const validCategories = Object.keys(tileColours).filter((c) => c !== 'system');
  if (!validCategories.includes(tileCategory)) {
    throw new Error(`Tile category must be one of: ${validCategories.join(', ')}.`);
  }

  const pictogramId = await findPictogramId(searchTerm);
  const filename = `${pictogramId}.png`;
  const tiles = await loadStoredTiles();

  if (
    tiles.some((tile) => tile.word.toLowerCase() === name.toLowerCase() && tile.image === filename)
  ) {
    throw new Error(`A "${name}" tile with this picture already exists.`);
  }

  const imageFile = new File(customImagesDir, filename);
  if (!imageFile.exists) {
    await File.downloadFileAsync(
      `https://static.arasaac.org/pictograms/${pictogramId}/${pictogramId}_500.png`,
      imageFile,
    );
  }
  const tile: StoredTile = { word: name, image: filename, category: tileCategory as TileCategory };

  await customTilesFile.write(JSON.stringify([...tiles, tile], null, 2));
  return toTile(tile);
}
