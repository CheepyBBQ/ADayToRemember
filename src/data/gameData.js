// Game content, lifted unchanged from the original index.html
export const CHARACTERS = [
  {
    id:"char-carlos", bg:"cbg-carlos", name:"Carlos Reyes", role:"Protagonist &middot; Playable Character",
    intro:"The one person in this town who remembers every version of May 16th.",
    facts:[["Relation to player","You"],["Lives with","His mother, Amelia"],["Carries","A journal that survives the loop"]],
    background:"Carlos is a university student who, on the surface, is getting through an ordinary week — classes, his best friend's jokes, his counselor's check-ins. Underneath that, he's the only person aware that this particular morning keeps happening. He doesn't know why, and the game never tells him. What he does know is that repetition has given him something he didn't have before: time to actually look at the people around him instead of just moving through his day alongside them.",
    personality:"Quietly observant, a little withdrawn, prone to noticing details other people miss — partly a personality trait, partly ten years of practice at not asking questions he's afraid of the answers to. Kind by default, but conflict-avoidant in a way the loop slowly forces him to outgrow.",
    developmentSpoiler:"Carlos's arc is the throughline of the whole game: learning that asking a hard question is a form of love, not a betrayal of the peace everyone's been keeping. Every companion path ends with him choosing to ask one more direct question than he did the loop before, building toward the morning he finally asks his mother the one question he's avoided for ten years."
  },
  {
    id:"char-miguel", bg:"cbg-miguel", name:"Miguel", role:"Best Friend",
    intro:"Loud, funny, first to make a joke and last to admit he needs anything.",
    facts:[["Relation to Carlos","Childhood best friend, ten years running"],["Often found","At a recreation-center court, alone"],["Birthday","May 16th — same day as the loop"]],
    background:"Miguel has been Carlos's best friend since they were kids, and it shows in exactly the way old friendships show: shorthand jokes, a shared sense of humor, a comfort that's easy to mistake for knowing everything about each other. Carlos realizes, over the course of the loop, that he doesn't actually know where Miguel goes when he's not around — or what he's been carrying since the day Carlos's father died.",
    personality:"The loudest person in any room, always performing a little, always the one who breaks tension with a joke. It's not fake — Miguel really is that warm and that funny — but it's also armor. Underneath the performance is someone who's been alone with a specific guilt for a decade.",
    developmentSpoiler:"Miguel has privately believed for ten years that something he said the night Fernando died is what sent him driving out. His path is about Carlos finally noticing the cost of Miguel's constant cheerfulness, and Miguel finally saying the guilt out loud instead of carrying it alone."
  },
  {
    id:"char-sofia", bg:"cbg-sofia", name:"Sofia", role:"Close Friend",
    intro:"Organized, precise, and quietly aware of more than she lets on.",
    facts:[["Relation to Carlos","Close friend and confidante"],["Known for","A private notebook she writes in constantly"],["Often found","A quiet corner of the mall, away from the crowd"]],
    background:"Sofia is the friend who has a system for everything — the one who tracks details, keeps to schedules, and always seems slightly more put-together than the situation calls for. She keeps a notebook that, as the loops continue, starts to feel less like an ordinary journal and more like something stranger: entries that read like memories of days that haven't happened yet, or have already happened more than once.",
    personality:"Careful, observant, dry-humored under the polish. Comfortable being the reliable one in every friendship, less comfortable letting anyone be reliable for her in return.",
    developmentSpoiler:"Sofia's path runs in parallel to Carlos's own experience of the loop — her notebook is quietly picking up fragments of it too, in her own handwriting, without her fully understanding why. Her arc is about the specific loneliness of noticing something impossible and having no one to tell."
  },
  {
    id:"char-rivera", bg:"cbg-rivera", name:"Dr. Rivera", role:"School Counselor",
    intro:"Precise in a way that starts to feel less like training and more like memory.",
    facts:[["Relation to Carlos","His university counselor"],["Office hours","Every week, same time"],["Also known as","Elias"]],
    background:"Rivera is Carlos's assigned counselor — calm, professional, exactly as attentive as you'd expect a good counselor to be. Across the loops, Carlos starts noticing that some of what Rivera says is too specific to be a general clinical read. He isn't guessing about Carlos's grief. He's recognizing it.",
    personality:"Measured, patient, careful with language in a way that reads as professional distance right up until it doesn't.",
    developmentSpoiler:"Ten years earlier, Rivera counseled Carlos's mother, Amelia, for three sessions, in the same office, right after Fernando's death. She left before finishing what she came to say — leaving behind a note that's stayed with Rivera ever since: \"If he forgets, I can stop remembering.\" His path is the one that finally connects Carlos's grief to his mother's directly."
  },
  {
    id:"char-loloben", bg:"cbg-loloben", name:"Lolo Ben", role:"Grandfather",
    intro:"Shows up at the same bus stop, every loop, like he's waiting for something.",
    facts:[["Relation to Carlos","Grandfather (father's side)"],["Often found","A bus stop near a repair shop"],["Keeps","Fernando's old garage, exactly as it was"]],
    background:"Lolo Ben is Carlos's grandfather, a steady, unhurried presence who's easy to walk past without really talking to. For ten years, he's been going to his late son's garage — fixing the same radio, sitting in the same chair — without telling anyone why, or that he's been doing it at all.",
    personality:"Warm, plainspoken, carries grief the way people of his generation often do: privately, through routine and small maintenance rather than conversation.",
    developmentSpoiler:"Lolo Ben's path is the hinge of the whole game — he's the one who finally says out loud what everyone else has been circling: that Amelia has been carrying something for a long time, and that the real question isn't whether Carlos is ready to hear it, but whether he's ready to let her put it down."
  },
  {
    id:"char-amelia", bg:"cbg-amelia", name:"Amelia Reyes", role:"Carlos's Mother",
    intro:"Changes the channel before the sentence finishes. Has for ten years.",
    facts:[["Relation to Carlos","Mother"],["Lives with","Carlos"],["Widowed","Ten years ago"]],
    background:"Amelia raised Carlos alone after Fernando's death and has, in the decade since, built an entire home life around a very specific, very practiced kind of not-talking-about-it. She's warm, present, and a good mother in every way that shows — she has just never told her son what actually happened the night his father died.",
    personality:"Careful, deflecting, quick with a redirect ('you should eat something') whenever a conversation gets close to the one topic she's spent ten years avoiding.",
    developmentSpoiler:"Amelia is where every path in the game points. The story's actual climax is Carlos asking her, directly, in their kitchen, what really happened — and Amelia, for the first time, starting to answer instead of changing the channel."
  },
  {
    id:"char-fernando", bg:"cbg-fernando", name:"Fernando Reyes", role:"Carlos's Father &middot; In Memoriam",
    intro:"Died ten years before the story begins. Present in almost every path anyway.",
    facts:[["Relation to Carlos","Father"],["Status","Deceased — ten years"],["Remembered for","Always showing up when someone needed him"]],
    background:"Fernando never appears in the game's present day, but he's the emotional center of gravity every path eventually orbits. What comes through, secondhand, across Miguel's, Lolo Ben's, and Rivera's stories, is someone uncomplicatedly kind — the kind of person who drove out at night without needing a better reason than that someone he loved had asked.",
    personality:null,
    developmentSpoiler:"Fernando died in a driving accident the night he went to help someone. No single person's guilt (not Miguel's comment, not anyone's phone call) is ever framed as the real cause — the game's actual position, arrived at through Lolo Ben, is that he simply did what he always did, and that no one needed to carry blame for it alone."
  },
];

export const LOCATIONS = [
  {id:"loc-bedroom", name:"Carlos's Bedroom", tag:"Home", atmosphere:"The one space that's entirely his — and the one place the loop always resets him back to.",
   description:"Every version of May 16th starts here, in the same bed, under the same ceiling crack Carlos has apparently been staring at for a while. It's also where his journal lives — the only object in the game that seems to remember the loop the way he does.",
   events:"The loop's reset point. Journal entries. A phone that occasionally rings with something that doesn't fit the pattern.",
   characters:["Carlos"]},
  {id:"loc-kitchen", name:"The Kitchen", tag:"Home", atmosphere:"Warm, lived-in, and — as the game goes on — quietly the most loaded room in the house.",
   description:"On paper, just the kitchen: breakfast, small talk, Amelia's habitual 'be careful' on the way out the door. By the endgame, it's revealed as the room where the hardest sentence in the whole story either does or doesn't get finished.",
   events:"Breakfast. Small talk that's really a held breath. The game's final confrontation.",
   characters:["Carlos","Amelia"]},
  {id:"loc-campus", name:"The University Campus", tag:"School", atmosphere:"Ordinary, sunlit, full of the specific background noise of a school that has no idea today is repeating.",
   description:"Classes, hallways, the gate Carlos walks through most loops without a second thought. The campus also houses two of the game's key rooms — the library and the counselor's office — tucked into its otherwise unremarkable routine.",
   events:"Classes. Chance run-ins. The doorway into Dr. Rivera's path.",
   characters:["Carlos","Miguel","Rivera"]},
  {id:"loc-counselor", name:"The Counselor's Office", tag:"School", atmosphere:"Quiet, orderly, and — once you know what to listen for — carrying ten years of history in the room itself.",
   description:"Dr. Rivera's office, visited on a normal recurring schedule that starts to feel a lot less routine once Carlos notices how precisely Rivera's language fits a grief he was never told the details of.",
   events:"Weekly sessions. A slow-burn realization. The reveal that this room has held this family's grief before.",
   characters:["Carlos","Rivera"]},
  {id:"loc-court", name:"The Recreation Court", tag:"Outside Campus", atmosphere:"Loud when Miguel's performing for a crowd. Very quiet when he thinks no one's watching.",
   description:"A public court Miguel pays to use after-hours, alone, on the one day a year he'd rather not be around people who might ask him why he's not smiling. Carlos finds it by following him instead of letting him disappear.",
   events:"Hours of solitary practice. A guard who's clocked more about Miguel than Miguel realizes. The place Carlos finally stops watching from a distance.",
   characters:["Carlos","Miguel"]},
  {id:"loc-mall", name:"The Mall", tag:"Outside Campus", atmosphere:"Bright and busy on the surface, with one specific quiet corner that isn't.",
   description:"Sofia's territory — a food court, an arcade, and a particular out-of-the-way spot she's clearly claimed as her own long before Carlos ever noticed her going there.",
   events:"A memory-matching arcade game. A conversation that starts sideways and ends somewhere much more honest.",
   characters:["Carlos","Sofia"]},
  {id:"loc-garage", name:"Fernando's Garage", tag:"Family", atmosphere:"Kept, not preserved — there's a difference, and it's the whole point of the room.",
   description:"Reached by way of a bus stop where Lolo Ben always seems to be waiting. The garage still holds Fernando's chair and his old radio, both kept in working order for ten quiet years by someone who never mentioned he was doing it.",
   events:"A radio, repaired out of habit. A conversation ten years overdue. The clearest look the game gives you at who Fernando actually was.",
   characters:["Carlos","Lolo Ben"]},
];

export const TUTORIAL = [
  {t:"Start the day", d:"Press Start from the main menu. You'll wake up in Carlos's room on the morning of May 16th — this is the loop's reset point, and you'll be back here often."},
  {t:"Move around a room", d:"Each room is a single scene with a few interactive hotspots — a door, an object, a person. Hover over the scene and a name will pop up over anything you can click, so you always know what you're about to interact with before you commit to it."},
  {t:"Talk to people", d:"Clicking a character starts a conversation. Some lines are just dialogue to read; at choice points, you'll get two or three ways to respond. There's no fail state — every choice moves the story forward, just in a different direction."},
  {t:"Follow instead of assuming", d:"The game rewards noticing things you'd normally walk past — a phone call someone hides, a direction someone walks that isn't the usual one. Choosing to follow up on these small details is usually how a path opens up."},
  {t:"Use the free-roam map", d:"Once the early loops establish the day's rhythm, a map opens up letting you choose which person to focus on that loop: Miguel, Sofia, Dr. Rivera, or Lolo Ben. You can take these in any order."},
  {t:"Play the minigames", d:"Certain moments trigger a short minigame (memory-matching, a simple puzzle). Solving it unlocks a fuller flashback tied to that path; if you don't solve it, the story still continues, just with a shorter version of the same memory."},
  {t:"Keep the journal", d:"After key scenes, Carlos writes in his journal. This is also where the game quietly tracks what you've learned — it's worth reading back over if you lose track of where a path left off."},
  {t:"Reach the ending", d:"Once you've been through enough of the companion paths, the game opens its final sequence: Carlos and his mother, in the kitchen, on a morning that finally doesn't reset the same way."},
];

export const MECHANICS = [
  {t:"The loop", d:"Every playthrough returns to the same morning. Nothing the world does carries over between loops — only what Carlos personally learns, and what he's written down. Areas and people stay locked off until the story's ready for them.", img:"mech-loop"},
  {t:"Branching dialogue", d:"Conversations offer meaningfully different responses rather than a 'correct' one. Your choices shape how direct, guarded, or open Carlos is with each person — and that tone tends to follow him into later conversations.", img:"mech-dialogue"},
  {t:"Minigames &amp; flashbacks", d:"Short, simple minigames (memory matching, light puzzles) gate the fuller version of each path's key flashback. They're meant to be easy — the point is pacing a memory, not testing reflexes.", img:"mech-minigame"},
  {t:"Journal &amp; tracking", d:"Carlos's journal logs major beats as you complete them and doubles as the game's memory of what you've learned, since the world itself doesn't remember.", img:"mech-journal"},
  {t:"Two endings, several routes", d:"There isn't a branching 'good' and 'bad' ending tree to chase — every route leads to the same final morning, some choices along the way simply can't be undone.", img:"mech-consequence"},
  {t:"Hover-name navigation", d:"Every clickable object or exit in a scene shows its name on hover, so exploration is about noticing what's interactive, not hunting for invisible pixels."},
  {t:"The companion paths", d:"Four optional storylines (Miguel, Sofia, Dr. Rivera, Lolo Ben), explorable in any order via the free-roam map, each building toward the same shared ending."},
  {t:"Save &amp; load", d:"Standard save/load slots, accessible from the main menu or in-scene quick menu, so you can step away mid-loop and pick up exactly where you left off."},
];

export const FAQ = [
  {q:"What kind of game is this?", a:"A narrative-first visual novel — most of your time is spent reading, talking, and making dialogue choices, with light exploration and a few short minigames in between."},
  {q:"How long does it take to play?", a:"A single loop is short by design; a full playthrough through the main companion paths runs longer, closer to a couple of hours depending on how many paths you explore and how much dialogue you read at your own pace."},
  {q:"What platforms is it on?", a:"Windows and Android, distributed through itch.io."},
  {q:"Does the game have multiple endings?", a:"Every route converges on the same final scene between Carlos and his mother. What changes is how much you've learned — and how ready Carlos feels — going into it, not which ending screen you see."},
  {q:"Is the game story-focused?", a:"Yes. Exploration and minigames exist to pace the story, not to challenge you — nothing in the game is difficult in a mechanical sense."},
  {q:"Does the game touch on sensitive themes?", a:"Yes — grief, the death of a parent, guilt, and depictions of a family avoiding a hard conversation are central to the story. It's written to be a gentle, non-graphic treatment of those themes, aimed at giving players a low-stakes space to think about help-seeking and honest conversation."},
  {q:"Do I need to finish every companion path?", a:"No. You can head to the ending after any of them, though each path fills in a different piece of the wider picture."},
  {q:"What should I know before playing?", a:"Nothing you need to prepare for — just that the 'twist' of the loop is never really the point. The story rewards paying attention to people, not solving a mystery."},
];
