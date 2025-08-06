import { type SQLiteDatabase } from 'expo-sqlite'

export async function iniciarDatabase(database: SQLiteDatabase) {
    await database.execAsync(`
        CREATE TABLE IF NOT EXISTS injetoras (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            numero INTEGER NOT NULL,
            descricao TEXT
        );

        CREATE TABLE IF NOT EXISTS moldes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        codigo TEXT NOT NULL,
        tipo TEXT
        );

        CREATE TABLE IF NOT EXISTS injetora_molde (
        injetora_id INTEGER,
        molde_id INTEGER,
        PRIMARY KEY (injetora_id, molde_id),
        FOREIGN KEY (injetora_id) REFERENCES injetoras(id),
        FOREIGN KEY (molde_id) REFERENCES moldes(id)
        );
    `)
}