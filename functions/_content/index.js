// Learning paths whose lessons live on the server. Learners pick their own path on the course menu; age only
// decides which card is marked "Recommended for you". To add a path: add its id to TRACKS, its content to
// CONTENT (unless its lessons are written inside learn/index.html), its name to COURSE_NAMES, and one entry
// to PATHS in learn/index.html.
import study from "./study.js";
import yusufKids from "./yusuf-kids.js";
import yusufStudy from "./yusuf-study.js";
import kahfKids from "./kahf-kids.js";
import kahfKidsTa from "./kahf-kids-ta.js";

export const TRACKS = ["kids", "study", "yusuf-kids", "yusuf-study", "kahf-kids"];
export const CONTENT = { study, "yusuf-kids": yusufKids, "yusuf-study": yusufStudy, "kahf-kids": kahfKids };
// Tamil versions (Learn > language button). A course without one is sent in English.
export const CONTENT_TA = { "kahf-kids": kahfKidsTa };
export const COURSE_NAMES = { kids: "Aqeedah Journey", study: "Aqeedah Studies", "yusuf-kids": "Surah Yusuf (15 and under)", "yusuf-study": "Surah Yusuf (16 and over)", "kahf-kids": "Surah Al-Kahf (15 and under)" };
