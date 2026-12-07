import { syncSubjects } from "./store.js";

const subjects = syncSubjects();
console.log(`Synced ${subjects.length} subjects into server/data/db.json`);
