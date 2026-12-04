/// How this copy of the game was installed. It decides what the update notice offers: an installed copy
/// can replace itself, a portable one (or one from a distribution package) can only be told that there
/// is something new and be pointed at the download.
///
/// * `installer`: Windows, put there by the setup program (it leaves `uninstall.exe` next to the game).
/// * `appimage`: Linux AppImage (it can replace its own file).
/// * `portable`: Windows, the bare exe; `package`: Linux .deb / .rpm (the package manager updates those).
#[tauri::command]
fn install_kind() -> &'static str {
    #[cfg(target_os = "windows")]
    {
        let installed = std::env::current_exe()
            .ok()
            .and_then(|exe| exe.parent().map(|dir| dir.join("uninstall.exe").exists()))
            .unwrap_or(false);
        if installed {
            "installer"
        } else {
            "portable"
        }
    }
    #[cfg(target_os = "linux")]
    {
        if std::env::var_os("APPIMAGE").is_some() {
            "appimage"
        } else {
            "package"
        }
    }
    #[cfg(not(any(target_os = "windows", target_os = "linux")))]
    {
        "other"
    }
}

/// The save file of the store plugin and its spare copy, both in the app data directory.
const SAVE_FILE: &str = "save.json";
const SPARE_FILE: &str = "save.bak.json";

/// `Some(true)`: the file is there and holds a JSON object; `Some(false)`: it is there but cannot be read as one
/// (cut short by a crash, emptied, written by something else); `None`: there is no file.
fn save_state(path: &std::path::Path) -> Option<bool> {
    let bytes = std::fs::read(path).ok()?;
    Some(matches!(serde_json::from_slice::<serde_json::Value>(&bytes), Ok(serde_json::Value::Object(_))))
}

/// Guards the save before the page starts. The store plugin reads a damaged `save.json` as an empty one and then
/// writes over it at the first change, so everything (scores, trophies, the game to continue, settings) would be
/// lost. Here a good save is copied to `save.bak.json` at every start; a damaged one is put aside with another name
/// (never deleted) and the spare copy, if it is good, takes its place. With no save at all nothing happens: that is
/// a first start, or someone who removed the file on purpose.
fn guard_save(dir: &std::path::Path) {
    let save = dir.join(SAVE_FILE);
    let spare = dir.join(SPARE_FILE);
    match save_state(&save) {
        Some(true) => {
            // Written beside it first and then renamed, so a crash here never leaves a half-written spare copy.
            let fresh = dir.join("save.bak.json.tmp");
            if std::fs::copy(&save, &fresh).is_ok() && std::fs::rename(&fresh, &spare).is_err() {
                let _ = std::fs::remove_file(&fresh);
            }
        }
        Some(false) => {
            let stamp = std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .map(|d| d.as_secs())
                .unwrap_or(0);
            let aside = dir.join(format!("save.damaged-{stamp}.json"));
            if std::fs::rename(&save, &aside).is_ok() && save_state(&spare) == Some(true) {
                let _ = std::fs::copy(&spare, &save);
            }
        }
        None => {}
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default();

    // One copy of the game at a time (Windows and Linux). Two copies each keep the save as it was when they started
    // and write the whole file again when they close: the one closed last would put its old data back over the game
    // just played (and both would play their music). Starting the game a second time brings the first one to the
    // front. It has to be the first plugin. On Linux it needs the D-Bus session bus; without one the game starts
    // normally, as before.
    #[cfg(any(target_os = "windows", target_os = "linux"))]
    let builder = builder.plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
        use tauri::Manager;
        if let Some(window) = app.get_webview_window("main") {
            let _ = window.unminimize();
            let _ = window.show();
            let _ = window.set_focus();
        }
    }));

    builder
        // The save is checked before the store plugin and before the window exists (plugins are set up when the app
        // is built, the window only when it runs), so the page never reads a damaged file. See `guard_save`.
        .plugin(
            tauri::plugin::Builder::<tauri::Wry, ()>::new("save-guard")
                .setup(|app, _api| {
                    use tauri::Manager;
                    if let Ok(dir) = app.path().app_data_dir() {
                        guard_save(&dir);
                    }
                    Ok(())
                })
                .build(),
        )
        // Key/value store in the app data directory: high scores and settings.
        .plugin(tauri_plugin_store::Builder::new().build())
        // Restart after an update, and open the release page in the browser.
        .plugin(tauri_plugin_process::init())
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            // Self-update from the GitHub releases (see `plugins.updater` in tauri.conf.json).
            #[cfg(desktop)]
            app.handle().plugin(tauri_plugin_updater::Builder::new().build())?;
            let _ = app; // keeps the closure argument used on platforms without the updater
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![install_kind])
        .run(tauri::generate_context!())
        .expect("error while running PixelDebh Retro-Rescue");
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fs;

    /// A fresh empty folder for one test, standing for the app data directory.
    fn folder(name: &str) -> std::path::PathBuf {
        let dir = std::env::temp_dir().join(format!("pixeldebh-save-guard-{name}-{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        dir
    }

    fn damaged_copies(dir: &std::path::Path) -> Vec<String> {
        fs::read_dir(dir)
            .unwrap()
            .filter_map(|e| e.ok()?.file_name().into_string().ok())
            .filter(|n| n.starts_with("save.damaged-"))
            .collect()
    }

    #[test]
    fn a_good_save_is_copied_to_the_spare() {
        let dir = folder("good");
        fs::write(dir.join(SAVE_FILE), r#"{"pixelDebhHighScores":"[]"}"#).unwrap();
        guard_save(&dir);
        assert_eq!(fs::read_to_string(dir.join(SPARE_FILE)).unwrap(), r#"{"pixelDebhHighScores":"[]"}"#);
        assert!(!dir.join("save.bak.json.tmp").exists());
        fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn a_damaged_save_is_put_aside_and_the_spare_takes_its_place() {
        let dir = folder("damaged");
        fs::write(dir.join(SAVE_FILE), r#"{"pixelDebhHighSc"#).unwrap();
        fs::write(dir.join(SPARE_FILE), r#"{"a":"1"}"#).unwrap();
        guard_save(&dir);
        assert_eq!(fs::read_to_string(dir.join(SAVE_FILE)).unwrap(), r#"{"a":"1"}"#);
        let aside = damaged_copies(&dir);
        assert_eq!(aside.len(), 1);
        assert_eq!(fs::read_to_string(dir.join(&aside[0])).unwrap(), r#"{"pixelDebhHighSc"#);
        fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn an_empty_save_with_no_spare_is_put_aside_and_left_to_start_again() {
        let dir = folder("empty");
        fs::write(dir.join(SAVE_FILE), "").unwrap();
        guard_save(&dir);
        assert!(!dir.join(SAVE_FILE).exists());
        assert_eq!(damaged_copies(&dir).len(), 1);
        fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn a_damaged_spare_is_never_put_back() {
        let dir = folder("bad-spare");
        fs::write(dir.join(SAVE_FILE), "[1,2").unwrap();
        fs::write(dir.join(SPARE_FILE), "nope").unwrap();
        guard_save(&dir);
        assert!(!dir.join(SAVE_FILE).exists());
        assert_eq!(fs::read_to_string(dir.join(SPARE_FILE)).unwrap(), "nope");
        fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn with_no_save_nothing_happens() {
        let dir = folder("none");
        fs::write(dir.join(SPARE_FILE), r#"{"a":"1"}"#).unwrap();
        guard_save(&dir);
        assert!(!dir.join(SAVE_FILE).exists());
        fs::remove_dir_all(&dir).unwrap();
    }

    #[test]
    fn a_json_that_is_not_an_object_counts_as_damaged() {
        let dir = folder("array");
        fs::write(dir.join(SAVE_FILE), "[]").unwrap();
        assert_eq!(save_state(&dir.join(SAVE_FILE)), Some(false));
        assert_eq!(save_state(&dir.join("missing.json")), None);
        fs::remove_dir_all(&dir).unwrap();
    }
}
