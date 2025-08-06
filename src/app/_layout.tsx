import { iniciarDatabase } from "@/database/iniciarDatabase";
import { Slot } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";

export default function RootLayout() {
  return (
  <SQLiteProvider databaseName="sqlite.db" onInit={iniciarDatabase}>
    <Slot />
  </SQLiteProvider>
  )
}
