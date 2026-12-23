# Ascent Virtual Gates – Steuerung

Steuerseite für **vgates / myosd** auf der Walksnail/Caddx-Ascent-Gnd (virtuelle Race-Gates im Livebild).

**Seite:** https://schalonsus.github.io/Ascent-Virtual-Gates-Control/ (Groß-/Kleinschreibung beachten)

- Verbindet sich per **Bluetooth** (Web Bluetooth, Chrome auf Android) mit dem ESP32-C3 („VGATES“, Firmware `elrs_tlm_bridge_v2_5`) – das Handy bleibt im Mobilfunk und behält Internet.
- Funktioniert nach dem ersten Öffnen auch **offline** (Service Worker); einmal angesehene Kartenkacheln werden gespeichert.
- In Chrome: ⋮ → „Zum Startbildschirm hinzufügen“.
- Zugang zum C3 nur mit dessen Passwort (wird auf dem C3 geprüft, steht nicht in dieser Seite).

Dieselbe Seite liefert der C3 auch über sein WLAN „VGATES“ unter http://192.168.4.1 aus (z. B. für iPhone/Laptop).

Stand: 23.12.2026 (vgates 2.6: optischer Kreisel – Einstellungen unter Mehr → Kamera, Anzeige „Kreisel“ unter Aktuell).
