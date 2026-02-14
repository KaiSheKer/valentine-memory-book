import Papa from 'papaparse';
import { CSVPhoto, Photo } from '@/types/photo';

export async function parsePhotosFromCSV(): Promise<Photo[]> {
  try {
    const response = await fetch('/photos.csv');
    const csvText = await response.text();

    const parsed = Papa.parse<CSVPhoto>(csvText, {
      header: true,
      skipEmptyLines: true,
    });

    if (parsed.errors.length > 0) {
      console.error('CSV解析错误:', parsed.errors);
      throw new Error('CSV解析失败');
    }

    return parsed.data.map((item, index) => ({
      id: `photo-${index + 1}`,
      image: `/photos/${item.image}`,
      date: item.date,
      location: item.location,
      title: item.title,
      story: item.story,
    }));
  } catch (error) {
    console.error('加载CSV失败:', error);
    return [];
  }
}
