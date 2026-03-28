pub mod database;
pub mod file_handler;

use std::sync::Mutex;
use crate::database::{init_db, DbState}; // database.rs se mangwaya
use crate::file_handler::{save_text_file, read_text_file};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    // 1. Database initialize karo
    let connection = init_db();

    tauri::Builder::default()
        // 2. Plugins (Underscore '_' ke sath)
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        
        // 3. Database connection ko state mein rakho
        .manage(DbState {
            conn: Mutex::new(connection),
        })
        
        // 4. Sirf wahi commands register karo jo hamare paas hain
        .invoke_handler(tauri::generate_handler![
            save_text_file, 
            read_text_file
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}