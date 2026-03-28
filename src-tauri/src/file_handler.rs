use std::fs;
use std::io::Write;

#[tauri::command]
pub fn save_text_file(path: String, content: String) -> Result<String, String> {
    let mut file = fs::File::create(&path).map_err(|e| e.to_string())?;
    file.write_all(content.as_bytes()).map_err(|e| e.to_string())?;
    Ok("File Saved Successfully!".into())
}

#[tauri::command]
pub fn read_text_file(path: String) -> Result<String, String> {
    let data = fs::read_to_string(path).map_err(|e| e.to_string())?;
    Ok(data)
}