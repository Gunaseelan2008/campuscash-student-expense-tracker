// NOTE: Dummy / placeholder Tauri v2 library entry point.
// Original source files were lost; the compiled .exe and .apk are the real binaries.

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running CampusCash");
}
