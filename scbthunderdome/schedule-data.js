/* ============================================================
   SCB THUNDERDOME — SCHEDULE DATA
   ------------------------------------------------------------
   Transcribed from the in-game EA SPORTS Network > Team Schedule
   screen for the 2028 season, read 2026-12-29 (in-game Week 0).

   15 coaches, the ones on the in-game Members tab. Every
   user-vs-user matchup was checked against BOTH teams' schedules
   and the home/away sides agree in all 8 cases (list below).
   The screen shows no neutral-site marker, so no row carries
   `neutral` yet.

   WEEK MAPPING. The in-game table lists rows 0-15 and then a
   separate "Conf Champ" row. This file follows the convention the
   NCAA Legends leagues use and that script.js's weekLabel()
   expects:
       weeks 0-13     regular season games
       week 14        Army-Navy Week
       week 15        conference championship  <- the "Conf Champ" row
   The in-game row 15 is a bye for every team and is NOT carried
   over; nothing renders it, and carrying it would leave the
   championship with nowhere to live. Confirmed with Josh
   2026-07-30.

   STADIUMS. The Team Schedule screen doesn't display venue, so
   stadium is intentionally omitted. script.js treats it as
   optional (renders an empty span), so the site is happy without
   it. Can be filled in per entry later if it's wanted.

   THE POSTSEASON LIVES HERE TOO — weeks 15-19.

   A conference championship, a bowl or a CFP round that a COACHED
   team played is an ordinary row on that team's schedule, with three
   optional extra fields:

     neutral: true      no true home team. home/away still decide
                        which score is which; the row renders "VS" at
                        the named stadium rather than claiming "AT".
     title: "Rose Bowl" the game's own name. Replaces the week number
                        in the schedule row and the card footer.
     round: "cfp-qf"    the machine-readable round id. One of:
                        ccg, bowl-w1, bowl-w2,
                        cfp-r1, cfp-qf, cfp-sf, cfp-nc

   `round` IS LOAD-BEARING AND `title` IS NOT. Conference titles, CFP
   appearances and national championships on the roster cards are
   derived by matching `round`; a bowl game with a title and no round
   renders correctly and earns nothing. The round is never inferred
   from the title, because a sponsor renaming a bowl would silently
   stop counting it.

     { week: 17, opponent: "Miami", location: "vs", neutral: true,
       stadium: "AT&T Stadium", title: "Cotton Bowl", round: "cfp-qf",
       teamScore: 31, opponentScore: 24 }

   Weeks 16-19 are the game's Bowl Weeks 1-4. A team only has a row
   for a week it actually played, so most teams stop at 15 and a
   team with a first-round bye has no week 16 row at all.

   A game between two teams NOBODY coaches — most of the CFP bracket
   — does not belong here. It has no coach's schedule to live on and
   goes in postseason-data.js instead.

   SCORES. Only one game had been played when this was read: SMU
   beat Nevada 69-13 in Week 0, against a CPU opponent.

   NAME NOTE: "Arizona State" is spelled out rather than the sheet's
   "ASU" — the game spells it in full, and the abbreviation collides
   with Appalachian State. Likewise "Miami" here is the ACC
   Hurricanes, as the game spells it.

   CONFERENCES match league-data.js (ACC / SEC / XII / B1G / AAC / PAC / MAC)
   and are stock real-world alignment — this league does not use
   the custom realignment the NCAA Legends leagues do.

   THE 8 HEAD-TO-HEAD GAMES, for cross-checking:
     W0   UCLA             at California
     W1   North Carolina   at South Carolina
     W2   Arizona State    at San Diego State
     W5   Oklahoma State   at Colorado
     W8   San Diego State  at Boise State
     W10  California       at SMU
     W11  Arizona State    at Oklahoma State
     W12  Louisville       at North Carolina
   ============================================================ */
const TEAM_SCHEDULES = [
  /* ---------------------------- ACC ---------------------------- */
  {
    /* Danny (TB_Aristotle34) moved from Tulane to California for 2028. */
    team: "California",
    conference: "ACC",
    weeks: [
      { week: 0, opponent: "UCLA", location: "vs", teamScore: 3, opponentScore: 42 },
      { week: 1, note: "BYE" },
      { week: 2, opponent: "San Jose State", location: "vs" },
      { week: 3, opponent: "Minnesota", location: "at" },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "Wake Forest", location: "vs" },
      { week: 6, opponent: "Duke", location: "vs" },
      { week: 7, opponent: "Georgia Tech", location: "vs" },
      { week: 8, opponent: "Virginia Tech", location: "at" },
      { week: 9, opponent: "Syracuse", location: "at" },
      { week: 10, opponent: "SMU", location: "at" },
      { week: 11, opponent: "NC State", location: "at" },
      { week: 12, opponent: "Stanford", location: "vs" },
      { week: 13, opponent: "Miami", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Louisville",
    conference: "ACC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Texas A&M", location: "at" },
      { week: 2, opponent: "Missouri", location: "at" },
      { week: 3, opponent: "Wake Forest", location: "vs" },
      { week: 4, opponent: "Miami", location: "vs" },
      { week: 5, opponent: "Virginia Tech", location: "at" },
      { week: 6, opponent: "Georgia Tech", location: "at" },
      { week: 7, opponent: "Boston College", location: "at" },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Florida State", location: "vs" },
      { week: 10, opponent: "Clemson", location: "vs" },
      { week: 11, opponent: "Stanford", location: "at" },
      { week: 12, opponent: "North Carolina", location: "at" },
      { week: 13, opponent: "Kentucky", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "North Carolina",
    conference: "ACC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "South Carolina", location: "at" },
      { week: 2, opponent: "Kennesaw State", location: "vs" },
      { week: 3, opponent: "Virginia Tech", location: "vs" },
      { week: 4, opponent: "James Madison", location: "vs" },
      { week: 5, opponent: "Duke", location: "at" },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "Virginia", location: "at" },
      { week: 8, opponent: "Stanford", location: "at" },
      { week: 9, opponent: "Clemson", location: "vs" },
      { week: 10, opponent: "Syracuse", location: "at" },
      { week: 11, opponent: "Miami", location: "vs" },
      { week: 12, opponent: "Louisville", location: "vs" },
      { week: 13, opponent: "NC State", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "SMU",
    conference: "ACC",
    weeks: [
      { week: 0, opponent: "Nevada", location: "vs", teamScore: 69, opponentScore: 13 },
      { week: 1, opponent: "LSU", location: "at" },
      { week: 2, note: "BYE" },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "Georgia Tech", location: "at" },
      { week: 5, opponent: "Stanford", location: "at" },
      { week: 6, opponent: "Kennesaw State", location: "vs" },
      { week: 7, opponent: "Miami", location: "vs" },
      { week: 8, opponent: "Clemson", location: "vs" },
      { week: 9, opponent: "Duke", location: "vs" },
      { week: 10, opponent: "California", location: "vs" },
      { week: 11, opponent: "Virginia Tech", location: "at" },
      { week: 12, opponent: "Boston College", location: "vs" },
      { week: 13, opponent: "Pittsburgh", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  /* ---------------------------- SEC ---------------------------- */
  {
    team: "South Carolina",
    conference: "SEC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "North Carolina", location: "vs" },
      { week: 2, opponent: "FCS Northwest", location: "vs" },
      { week: 3, opponent: "UNLV", location: "at" },
      { week: 4, opponent: "Texas A&M", location: "vs" },
      { week: 5, opponent: "Kentucky", location: "at" },
      { week: 6, opponent: "Vanderbilt", location: "at" },
      { week: 7, note: "BYE" },
      { week: 8, opponent: "Oklahoma", location: "at" },
      { week: 9, opponent: "LSU", location: "vs" },
      { week: 10, opponent: "Alabama", location: "at" },
      { week: 11, opponent: "Ole Miss", location: "vs" },
      { week: 12, opponent: "Missouri", location: "vs" },
      { week: 13, opponent: "Clemson", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  /* ---------------------------- XII ---------------------------- */
  {
    team: "Arizona State",
    conference: "XII",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Nevada", location: "vs" },
      { week: 2, opponent: "San Diego State", location: "at" },
      { week: 3, opponent: "Texas Tech", location: "at" },
      { week: 4, opponent: "FCS Northwest", location: "vs" },
      { week: 5, opponent: "BYU", location: "vs" },
      { week: 6, opponent: "Kansas State", location: "at" },
      { week: 7, opponent: "UCF", location: "vs" },
      { week: 8, opponent: "Kansas", location: "vs" },
      { week: 9, opponent: "Utah", location: "vs" },
      { week: 10, note: "BYE" },
      { week: 11, opponent: "Oklahoma State", location: "at" },
      { week: 12, opponent: "Cincinnati", location: "at" },
      { week: 13, opponent: "Arizona", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Colorado",
    conference: "XII",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "UMass", location: "vs" },
      { week: 2, opponent: "Florida", location: "at" },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "Miami University", location: "vs" },
      { week: 5, opponent: "Oklahoma State", location: "vs" },
      { week: 6, opponent: "Texas Tech", location: "at" },
      { week: 7, opponent: "Kansas", location: "at" },
      { week: 8, opponent: "Baylor", location: "vs" },
      { week: 9, opponent: "Arizona", location: "at" },
      { week: 10, opponent: "Utah", location: "vs" },
      { week: 11, opponent: "Cincinnati", location: "vs" },
      { week: 12, opponent: "UCF", location: "at" },
      { week: 13, opponent: "Kansas State", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Houston",
    conference: "XII",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Sam Houston", location: "vs" },
      { week: 2, opponent: "UNLV", location: "at" },
      { week: 3, opponent: "Oklahoma", location: "vs" },
      { week: 4, opponent: "Kansas State", location: "vs" },
      { week: 5, opponent: "Utah", location: "vs" },
      { week: 6, opponent: "Arizona", location: "at" },
      { week: 7, opponent: "Baylor", location: "vs" },
      { week: 8, opponent: "Cincinnati", location: "at" },
      { week: 9, opponent: "TCU", location: "at" },
      { week: 10, opponent: "BYU", location: "at" },
      { week: 11, opponent: "Kansas", location: "at" },
      { week: 12, note: "BYE" },
      { week: 13, opponent: "Iowa State", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Oklahoma State",
    conference: "XII",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Tulsa", location: "at" },
      { week: 2, opponent: "Georgia", location: "vs" },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "Alabama", location: "vs" },
      { week: 5, opponent: "Colorado", location: "at" },
      { week: 6, opponent: "TCU", location: "at" },
      { week: 7, opponent: "Texas Tech", location: "vs" },
      { week: 8, opponent: "BYU", location: "at" },
      { week: 9, opponent: "West Virginia", location: "vs" },
      { week: 10, opponent: "Kansas State", location: "at" },
      { week: 11, opponent: "Arizona State", location: "vs" },
      { week: 12, opponent: "Baylor", location: "at" },
      { week: 13, opponent: "Utah", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  /* ---------------------------- B1G ---------------------------- */
  {
    team: "UCLA",
    conference: "B1G",
    weeks: [
      { week: 0, opponent: "California", location: "at", teamScore: 42, opponentScore: 3 },
      { week: 1, opponent: "Hawai'i", location: "vs" },
      { week: 2, opponent: "Washington", location: "at" },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "Ohio State", location: "vs" },
      { week: 5, opponent: "Maryland", location: "vs" },
      { week: 6, opponent: "UMass", location: "vs" },
      { week: 7, opponent: "Indiana", location: "vs" },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Nebraska", location: "at" },
      { week: 10, opponent: "Rutgers", location: "at" },
      { week: 11, opponent: "Minnesota", location: "vs" },
      { week: 12, opponent: "USC", location: "vs" },
      { week: 13, opponent: "Penn State", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Wisconsin",
    conference: "B1G",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Marshall", location: "vs" },
      { week: 2, opponent: "Texas A&M", location: "vs" },
      { week: 3, opponent: "Utah", location: "vs" },
      { week: 4, opponent: "Nebraska", location: "at" },
      { week: 5, opponent: "Iowa", location: "at" },
      { week: 6, opponent: "Oregon", location: "vs" },
      { week: 7, opponent: "Ohio State", location: "at" },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Michigan", location: "vs" },
      { week: 10, opponent: "Northwestern", location: "at" },
      { week: 11, opponent: "Washington", location: "at" },
      { week: 12, opponent: "Indiana", location: "vs" },
      { week: 13, opponent: "Minnesota", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  /* ---------------------------- AAC ---------------------------- */
  {
    team: "Memphis",
    conference: "AAC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Arkansas", location: "at" },
      { week: 2, opponent: "West Virginia", location: "at" },
      { week: 3, opponent: "Mississippi State", location: "vs" },
      { week: 4, opponent: "Arkansas State", location: "vs" },
      { week: 5, opponent: "Navy", location: "at" },
      { week: 6, opponent: "UTSA", location: "at" },
      { week: 7, opponent: "Rice", location: "vs" },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "USF", location: "at" },
      { week: 10, opponent: "Tulane", location: "at" },
      { week: 11, opponent: "Charlotte", location: "vs" },
      { week: 12, opponent: "North Texas", location: "vs" },
      { week: 13, opponent: "UAB", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  /* ---------------------------- PAC ---------------------------- */
  {
    /* StrawDawg17 took over Boise State for 2028. Pac-12. */
    team: "Boise State",
    conference: "PAC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Cincinnati", location: "at" },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Georgia Southern", location: "vs" },
      { week: 4, opponent: "FCS Southeast", location: "vs" },
      { week: 5, opponent: "Northwestern", location: "at" },
      { week: 6, opponent: "Utah State", location: "vs" },
      { week: 7, opponent: "Texas State", location: "vs" },
      { week: 8, opponent: "San Diego State", location: "vs" },
      { week: 9, opponent: "Oregon State", location: "vs" },
      { week: 10, opponent: "Washington State", location: "at" },
      { week: 11, opponent: "Utah State", location: "at" },
      { week: 12, opponent: "Fresno State", location: "at" },
      { week: 13, opponent: "Colorado State", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "San Diego State",
    conference: "PAC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Missouri", location: "at" },
      { week: 2, opponent: "Arizona State", location: "vs" },
      { week: 3, opponent: "Hawai'i", location: "vs" },
      { week: 4, opponent: "Washington State", location: "vs" },
      { week: 5, note: "BYE" },
      { week: 6, opponent: "Colorado State", location: "at" },
      { week: 7, opponent: "Fresno State", location: "at" },
      { week: 8, opponent: "Boise State", location: "at" },
      { week: 9, opponent: "Texas State", location: "vs" },
      { week: 10, opponent: "Oklahoma", location: "vs" },
      { week: 11, opponent: "Oregon State", location: "at" },
      { week: 12, opponent: "Utah State", location: "vs" },
      { week: 13, opponent: "Fresno State", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  /* ---------------------------- MAC ---------------------------- */
  {
    /* Craig (planet907bouncy) moved from Virginia to Sacramento State for 2028. MAC. */
    team: "Sacramento State",
    conference: "MAC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "FCS Midwest", location: "vs" },
      { week: 2, opponent: "Toledo", location: "at" },
      { week: 3, opponent: "Ole Miss", location: "at" },
      { week: 4, opponent: "Hawai'i", location: "vs" },
      { week: 5, opponent: "Buffalo", location: "at" },
      { week: 6, opponent: "Bowling Green", location: "at" },
      { week: 7, opponent: "Kent State", location: "vs" },
      { week: 8, opponent: "Central Michigan", location: "vs" },
      { week: 9, note: "BYE" },
      { week: 10, opponent: "Eastern Michigan", location: "vs" },
      { week: 11, opponent: "Akron", location: "vs" },
      { week: 12, opponent: "Miami University", location: "at" },
      { week: 13, opponent: "Tulane", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
];

