# Architecture

Each component owns its native UI and event contract. Optional material layers render independent parts on a canvas without controlling the native state. Reusable bounds, timing, optical strokes, and motion helpers live in `shared/`, while each component's artwork is authored in its own folder. The umbrella module keeps the original collection entry. Component package builds stage only the chosen folder and needed common modules. No checked-in root `src/`.
