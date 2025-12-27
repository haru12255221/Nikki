import Dexie, { type EntityTable } from 'dexie';

export interface DiaryEntry {
    id: string; // UUID
    userId?: string; // For cloud sync (optional)
    date: string; // YYYY-MM-DD
    content: string;
    mood?: string; // Emoji
    tags: string[]; // ['work', 'travel']
    audioUrl?: string; // Data URL or blob URL
    videoUrl?: string; // Data URL for video
    imageUrls: string[]; // Array of data URLs or blob URLs
    createdAt: number;
    updatedAt: number;
    syncedAt?: number; // Timestamp of last sync with cloud
}

const db = new Dexie('DiaryDatabase') as Dexie & {
    entries: EntityTable<DiaryEntry, 'id'>;
};

// Version 2 schema with enhanced fields
db.version(2).stores({
    entries: 'id, userId, date, *tags, mood, createdAt, updatedAt'
    // 'id' = primary key
    // 'date' = indexed for sorting
    // '*tags' = multi-entry index for tag filtering
    // 'mood' = indexed for mood-based filtering
});

export { db };
