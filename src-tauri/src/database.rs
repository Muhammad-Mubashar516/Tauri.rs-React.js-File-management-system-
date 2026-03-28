use rusqlite::Connection;
use std::sync::Mutex;

// 1. DbState ko yahan rakh diya kyunke crud.rs delete ho chuki hai
pub struct DbState {
    pub conn: Mutex<Connection>,
}

pub fn init_db() -> Connection {
    let db_path = "../app_database.db"; 
    let conn = Connection::open(db_path).expect("Failed to open database");

    // Table creation (Notes ki jagah Students ya jo bhi tum chaho)
    conn.execute(
        "CREATE TABLE IF NOT EXISTS data (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            content TEXT NOT NULL
        )",
        [],
    ).expect("Failed to create table");

    conn
}