/* ============================================================
   SCB THUNDERDOME — SCHEDULE DATA
   ------------------------------------------------------------
   Transcribed from in-game "Team Schedule" screenshots, 2 per
   team (weeks 0-8 and weeks 8-Conf Champ), overlap at week 8
   deduped by hand. Snapshot taken 2026-07-30.

   All 14 coaches are represented. Every user-vs-user matchup was
   cross-checked against BOTH coaches' screenshots and the
   home/away sides agree in all 13 cases — see the H2H list at the
   bottom of this comment.

   UCLA (RekenCrew) joined 2026-08-06, mid-Week 2, and is the one
   entry not from the 2026-07-30 snapshot. Its Week 7 game against
   Wisconsin agrees with Wisconsin's existing screenshot.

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

   SCORES. Only one game has been played: Virginia beat NC State
   33-14 in Week 0, against a CPU opponent, so there is no second
   entry to keep in sync. Every other week 0 row is a bye. Once a
   user-vs-user game goes final, add the score to BOTH teams'
   entries or it'll only show on one coach's schedule.

   NAME NOTE: "Arizona State" is spelled out rather than the sheet's
   "ASU" — the game spells it in full, and the abbreviation collides
   with Appalachian State. Likewise "Miami" here is the ACC
   Hurricanes, as the game spells it.

   CONFERENCES match league-data.js (ACC / SEC / XII / B1G / AAC)
   and are stock real-world alignment — this league does not use
   the custom realignment the NCAA Legends leagues do.

   TULANE HAS NO USER-VS-USER GAMES AT ALL — a full 12-game CPU
   slate. That is what the screenshots show, not a transcription
   gap. Wisconsin was in the same boat until UCLA joined and gave
   it the Week 7 game.

   THE 13 HEAD-TO-HEAD GAMES, for cross-checking:
     W3   SMU        at Louisville
     W5   Kentucky   at South Carolina
     W7   Virginia   at SMU
     W7   Okla State at Houston
     W7   Wisconsin  at UCLA
     W8   Colorado   at Oklahoma State
     W10  Va Tech    at SMU
     W10  Colorado   at Arizona State
     W11  Houston    at Colorado
     W12  Kentucky   at Missouri
     W12  Okla State at Arizona State
     W13  Louisville at Kentucky
     W13  Virginia   at Virginia Tech
   ============================================================ */
const TEAM_SCHEDULES = [
  /* ---------------------------- ACC ---------------------------- */
  {
    team: "Louisville",
    conference: "ACC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "USF", location: "at", teamScore: 24, opponentScore: 17 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Vanderbilt", location: "vs", teamScore: 30, opponentScore: 17 },
      { week: 4, opponent: "Virginia", location: "vs", teamScore: 44, opponentScore: 6 },
      { week: 5, opponent: "Clemson", location: "at", teamScore: 24, opponentScore: 37 },
      { week: 6, opponent: "Georgia Tech", location: "at", teamScore: 34, opponentScore: 17 },
      { week: 7, opponent: "Florida State", location: "at", teamScore: 30, opponentScore: 23 },
      { week: 8, opponent: "Syracuse", location: "vs", teamScore: 31, opponentScore: 23 },
      { week: 9, opponent: "North Carolina", location: "vs", teamScore: 45, opponentScore: 20, sim: true },
      { week: 10, opponent: "Stanford", location: "at", teamScore: 31, opponentScore: 25 },
      { week: 11, opponent: "California", location: "vs", teamScore: 34, opponentScore: 28 },
      { week: 12, opponent: "Boston College", location: "vs", teamScore: 38, opponentScore: 10 },
      { week: 13, opponent: "Kentucky", location: "at", teamScore: 41, opponentScore: 14 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "SMU", location: "at", neutral: true, title: "ACC Championship", round: "ccg", teamScore: 7, opponentScore: 56 },
      { week: 16, opponent: "Memphis", location: "vs", round: "cfp-r1", teamScore: 31, opponentScore: 21 },
      { week: 17, opponent: "UCLA", location: "at", neutral: true, title: "Fiesta", round: "cfp-qf", teamScore: 21, opponentScore: 55, sim: true },
    ],
  },
  {
    team: "SMU",
    conference: "ACC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Tennessee", location: "at", neutral: true, teamScore: 56, opponentScore: 28 },
      { week: 2, opponent: "Oklahoma", location: "vs", teamScore: 126, opponentScore: 0 },
      { week: 3, opponent: "Virginia", location: "vs", teamScore: 17, opponentScore: 3 },
      { week: 4, opponent: "Stanford", location: "vs", teamScore: 56, opponentScore: 13 },
      { week: 5, opponent: "Virginia Tech", location: "at", teamScore: 59, opponentScore: 34 },
      { week: 6, opponent: "California", location: "at", teamScore: 49, opponentScore: 14 },
      { week: 7, opponent: "Florida Atlantic", location: "vs", teamScore: 77, opponentScore: 21 },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Georgia Tech", location: "vs", teamScore: 86, opponentScore: 0 },
      { week: 10, opponent: "Miami", location: "at", teamScore: 70, opponentScore: 31 },
      { week: 11, opponent: "Pittsburgh", location: "at", teamScore: 70, opponentScore: 28 },
      { week: 12, opponent: "North Carolina", location: "vs", teamScore: 70, opponentScore: 21, sim: true },
      { week: 13, opponent: "Duke", location: "at", teamScore: 69, opponentScore: 7 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Louisville", location: "vs", neutral: true, title: "ACC Championship", round: "ccg", teamScore: 56, opponentScore: 7 },
      { week: 17, opponent: "Oklahoma", location: "vs", neutral: true, title: "Peach", round: "cfp-qf", teamScore: 59, opponentScore: 24 },
      { week: 18, opponent: "UCLA", location: "vs", neutral: true, round: "cfp-sf", teamScore: 42, opponentScore: 56 },
    ],
  },
  {
    team: "Virginia",
    conference: "ACC",
    weeks: [
      { week: 0, opponent: "Arkansas State", location: "vs", teamScore: 38, opponentScore: 19 },
      { week: 1, opponent: "Clemson", location: "at", teamScore: 52, opponentScore: 21 },
      { week: 2, opponent: "Wake Forest", location: "vs", teamScore: 7, opponentScore: 31 },
      { week: 3, opponent: "SMU", location: "at", teamScore: 3, opponentScore: 17 },
      { week: 4, opponent: "Louisville", location: "at", teamScore: 6, opponentScore: 44 },
      { week: 5, opponent: "FCS Midwest", location: "vs", teamScore: 48, opponentScore: 24 },
      { week: 6, opponent: "North Carolina", location: "at", teamScore: 27, opponentScore: 30, sim: true },
      { week: 7, opponent: "NC State", location: "at", teamScore: 26, opponentScore: 23 },
      { week: 8, opponent: "Georgia Tech", location: "vs", teamScore: 20, opponentScore: 38 },
      { week: 9, note: "BYE" },
      { week: 10, opponent: "BYU", location: "at", teamScore: 31, opponentScore: 30 },
      { week: 11, opponent: "Florida State", location: "vs", teamScore: 31, opponentScore: 13 },
      { week: 12, note: "BYE" },
      { week: 13, opponent: "Virginia Tech", location: "vs", teamScore: 14, opponentScore: 45 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    /* Elton (EHDC12) moved here from Virginia Tech for 2027;
       Virginia Tech is CPU now. */
    team: "North Carolina",
    conference: "ACC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "UCF", location: "vs", teamScore: 24, opponentScore: 19 },
      { week: 2, opponent: "Purdue", location: "at", teamScore: 17, opponentScore: 23 },
      { week: 3, opponent: "Wake Forest", location: "vs", teamScore: 2, opponentScore: 12 },
      { week: 4, opponent: "UConn", location: "vs", teamScore: 32, opponentScore: 27 },
      { week: 5, note: "BYE" },
      { week: 6, opponent: "Virginia", location: "vs", teamScore: 30, opponentScore: 27, sim: true },
      { week: 7, opponent: "Virginia Tech", location: "at", teamScore: 31, opponentScore: 33 },
      { week: 8, opponent: "Stanford", location: "at", teamScore: 29, opponentScore: 28 },
      { week: 9, opponent: "Louisville", location: "at", teamScore: 20, opponentScore: 45, sim: true },
      { week: 10, opponent: "California", location: "vs", teamScore: 24, opponentScore: 27 },
      { week: 11, opponent: "Duke", location: "vs", teamScore: 17, opponentScore: 35 },
      { week: 12, opponent: "SMU", location: "at", teamScore: 21, opponentScore: 70, sim: true },
      { week: 13, opponent: "NC State", location: "at", teamScore: 17, opponentScore: 37 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },

  /* ---------------------------- SEC ---------------------------- */
  {
    team: "Kentucky",
    conference: "SEC",
    weeks: [
      { week: 0, opponent: "Ball State", location: "vs", teamScore: 31, opponentScore: 0 },
      { week: 1, opponent: "Toledo", location: "vs", teamScore: 59, opponentScore: 0 },
      { week: 2, opponent: "San Jose State", location: "vs", teamScore: 24, opponentScore: 14 },
      { week: 3, opponent: "LSU", location: "vs", teamScore: 21, opponentScore: 28 },
      { week: 4, opponent: "Mississippi State", location: "vs", teamScore: 44, opponentScore: 13 },
      { week: 5, opponent: "South Carolina", location: "at", teamScore: 16, opponentScore: 24 },
      { week: 6, opponent: "Texas A&M", location: "at", teamScore: 41, opponentScore: 29 },
      { week: 7, opponent: "Alabama", location: "vs" },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Oklahoma", location: "at" },
      { week: 10, opponent: "Arkansas", location: "vs" },
      { week: 11, opponent: "Missouri", location: "at" },
      { week: 12, note: "BYE" },
      { week: 13, opponent: "Louisville", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Missouri",
    conference: "SEC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, note: "BYE" },
      { week: 2, opponent: "San Diego State", location: "at", teamScore: 24, opponentScore: 27 },
      { week: 3, opponent: "Western Kentucky", location: "at", teamScore: 40, opponentScore: 14 },
      { week: 4, opponent: "Florida", location: "vs", teamScore: 31, opponentScore: 23 },
      { week: 5, opponent: "Florida Atlantic", location: "vs", teamScore: 35, opponentScore: 14 },
      { week: 6, opponent: "Georgia", location: "vs", teamScore: 24, opponentScore: 14 },
      { week: 7, opponent: "LSU", location: "vs", teamScore: 31, opponentScore: 18 },
      { week: 8, opponent: "Ole Miss", location: "at", teamScore: 55, opponentScore: 21 },
      { week: 9, opponent: "Tennessee", location: "at", teamScore: 27, opponentScore: 42 },
      { week: 10, opponent: "Illinois", location: "vs", teamScore: 35, opponentScore: 27 },
      { week: 11, opponent: "Kentucky", location: "vs", teamScore: 42, opponentScore: 27 },
      { week: 12, opponent: "Texas", location: "at", teamScore: 40, opponentScore: 45 },
      { week: 13, opponent: "Arkansas", location: "at", teamScore: 23, opponentScore: 37 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "South Carolina",
    conference: "SEC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Wisconsin", location: "at", neutral: true, teamScore: 45, opponentScore: 31 },
      { week: 2, opponent: "Appalachian State", location: "vs", teamScore: 66, opponentScore: 0 },
      { week: 3, opponent: "Florida", location: "at", teamScore: 41, opponentScore: 6 },
      { week: 4, opponent: "Florida International", location: "vs", teamScore: 70, opponentScore: 0 },
      { week: 5, opponent: "Kentucky", location: "vs", teamScore: 24, opponentScore: 16 },
      { week: 6, opponent: "Arkansas", location: "vs", teamScore: 62, opponentScore: 20 },
      { week: 7, opponent: "Auburn", location: "vs", teamScore: 47, opponentScore: 0 },
      { week: 8, opponent: "Georgia", location: "at", teamScore: 28, opponentScore: 20 },
      { week: 9, note: "BYE" },
      { week: 10, opponent: "Texas", location: "at", teamScore: 24, opponentScore: 17 },
      { week: 11, opponent: "Tennessee", location: "vs", teamScore: 34, opponentScore: 45 },
      { week: 12, opponent: "Mississippi State", location: "at", teamScore: 56, opponentScore: 39 },
      { week: 13, opponent: "Clemson", location: "vs", teamScore: 29, opponentScore: 17 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Oklahoma", location: "vs", neutral: true, title: "SEC Championship", round: "ccg", teamScore: 7, opponentScore: 35 },
      { week: 16, opponent: "Notre Dame", location: "vs", round: "cfp-r1", teamScore: 27, opponentScore: 31 },
    ],
  },

  /* ---------------------------- XII ---------------------------- */
  {
    team: "Arizona State",
    conference: "XII",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "BYU", location: "vs", teamScore: 24, opponentScore: 14 },
      { week: 2, opponent: "Texas A&M", location: "vs", teamScore: 17, opponentScore: 14 },
      { week: 3, opponent: "UNLV", location: "at", teamScore: 45, opponentScore: 0 },
      { week: 4, opponent: "West Virginia", location: "at", teamScore: 30, opponentScore: 24 },
      { week: 5, opponent: "Utah", location: "vs", teamScore: 35, opponentScore: 10 },
      { week: 6, opponent: "Iowa State", location: "vs", teamScore: 27, opponentScore: 6 },
      { week: 7, opponent: "TCU", location: "at", teamScore: 28, opponentScore: 0 },
      { week: 8, opponent: "Wake Forest", location: "vs", teamScore: 48, opponentScore: 35 },
      { week: 9, note: "BYE" },
      { week: 10, opponent: "Houston", location: "at", teamScore: 8, opponentScore: 38 },
      { week: 11, opponent: "Colorado", location: "at", teamScore: 28, opponentScore: 49 },
      { week: 12, opponent: "Cincinnati", location: "vs", teamScore: 49, opponentScore: 3 },
      { week: 13, opponent: "Arizona", location: "vs", teamScore: 10, opponentScore: 7 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
      { week: 16, opponent: "Oklahoma", location: "at", round: "cfp-r1", teamScore: 28, opponentScore: 42 },
    ],
  },
  {
    team: "Colorado",
    conference: "XII",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Michigan State", location: "at", teamScore: 24, opponentScore: 19 },
      { week: 2, opponent: "Northwestern", location: "vs", teamScore: 28, opponentScore: 7 },
      { week: 3, opponent: "Northern Illinois", location: "vs", teamScore: 33, opponentScore: 7 },
      { week: 4, opponent: "Iowa State", location: "at", teamScore: 31, opponentScore: 17 },
      { week: 5, opponent: "Houston", location: "at", teamScore: 22, opponentScore: 21 },
      { week: 6, opponent: "Arizona", location: "at", teamScore: 36, opponentScore: 10 },
      { week: 7, opponent: "UCF", location: "at", teamScore: 52, opponentScore: 0 },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "West Virginia", location: "vs", teamScore: 27, opponentScore: 19 },
      { week: 10, opponent: "Kansas", location: "vs", teamScore: 14, opponentScore: 26 },
      { week: 11, opponent: "Arizona State", location: "vs", teamScore: 49, opponentScore: 28 },
      { week: 12, opponent: "TCU", location: "vs", teamScore: 35, opponentScore: 14 },
      { week: 13, opponent: "BYU", location: "at", teamScore: 34, opponentScore: 6 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Oklahoma State", location: "at", neutral: true, title: "Big 12 Championship", round: "ccg", teamScore: 7, opponentScore: 52 },
      { week: 16, opponent: "Houston", location: "at", round: "cfp-r1", teamScore: 14, opponentScore: 35 },
    ],
  },
  {
    team: "Houston",
    conference: "XII",
    weeks: [
      { week: 0, opponent: "Georgia Southern", location: "vs", teamScore: 49, opponentScore: 25 },
      { week: 1, opponent: "LSU", location: "at", neutral: true, teamScore: 50, opponentScore: 21 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Iowa State", location: "at", teamScore: 36, opponentScore: 24 },
      { week: 4, opponent: "Central Michigan", location: "vs", teamScore: 38, opponentScore: 8 },
      { week: 5, opponent: "Colorado", location: "vs", teamScore: 21, opponentScore: 22 },
      { week: 6, opponent: "Cincinnati", location: "at", teamScore: 45, opponentScore: 13 },
      { week: 7, opponent: "Kansas", location: "vs", teamScore: 48, opponentScore: 3 },
      { week: 8, opponent: "BYU", location: "vs", teamScore: 38, opponentScore: 3 },
      { week: 9, opponent: "Texas Tech", location: "vs", teamScore: 21, opponentScore: 22 },
      { week: 10, opponent: "Arizona State", location: "vs", teamScore: 38, opponentScore: 8 },
      { week: 11, opponent: "Arizona", location: "at", teamScore: 47, opponentScore: 6 },
      { week: 12, note: "BYE" },
      { week: 13, opponent: "TCU", location: "at", teamScore: 42, opponentScore: 14 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
      { week: 16, opponent: "Colorado", location: "vs", round: "cfp-r1", teamScore: 35, opponentScore: 14 },
      { week: 17, opponent: "Wisconsin", location: "at", neutral: true, title: "Rose", round: "cfp-qf", teamScore: 14, opponentScore: 42 },
    ],
  },
  {
    team: "Oklahoma State",
    conference: "XII",
    weeks: [
      { week: 0, opponent: "Tulsa", location: "vs", teamScore: 47, opponentScore: 24 },
      { week: 1, opponent: "Ball State", location: "vs", teamScore: 38, opponentScore: 21 },
      { week: 2, opponent: "Arkansas", location: "at", teamScore: 31, opponentScore: 20 },
      { week: 3, opponent: "West Virginia", location: "vs", teamScore: 17, opponentScore: 24 },
      { week: 4, opponent: "Arizona", location: "vs", teamScore: 36, opponentScore: 7 },
      { week: 5, opponent: "TCU", location: "vs", teamScore: 20, opponentScore: 17 },
      { week: 6, opponent: "Baylor", location: "at", teamScore: 20, opponentScore: 17 },
      { week: 7, opponent: "Cincinnati", location: "at", teamScore: 30, opponentScore: 17 },
      { week: 8, note: "BYE" },
      { week: 9, note: "BYE" },
      { week: 10, opponent: "Utah", location: "at", teamScore: 38, opponentScore: 30 },
      { week: 11, opponent: "BYU", location: "vs", teamScore: 34, opponentScore: 17 },
      { week: 12, opponent: "Iowa State", location: "vs", teamScore: 31, opponentScore: 10 },
      { week: 13, opponent: "Kansas", location: "at", teamScore: 38, opponentScore: 32 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Colorado", location: "vs", neutral: true, title: "Big 12 Championship", round: "ccg", teamScore: 52, opponentScore: 7 },
      { week: 17, opponent: "Notre Dame", location: "vs", neutral: true, title: "Sugar", round: "cfp-qf", teamScore: 17, opponentScore: 45 },
    ],
  },

  /* ---------------------------- B1G ---------------------------- */
  {
    /* Was a full CPU slate at transcription time. UCLA joining on
       2026-08-06 turned the Week 7 trip into this team's only
       user-vs-user game. */
    team: "Wisconsin",
    conference: "B1G",
    weeks: [
      { week: 0, opponent: "Pittsburgh", location: "at", neutral: true, teamScore: 33, opponentScore: 25 },
      { week: 1, opponent: "South Carolina", location: "vs", neutral: true, teamScore: 31, opponentScore: 45 },
      { week: 2, opponent: "Penn State", location: "vs", teamScore: 45, opponentScore: 9 },
      { week: 3, opponent: "Colorado State", location: "vs", teamScore: 49, opponentScore: 0 },
      { week: 4, opponent: "USC", location: "at", teamScore: 42, opponentScore: 37 },
      { week: 5, opponent: "Nebraska", location: "vs", teamScore: 35, opponentScore: 17 },
      { week: 6, opponent: "Iowa", location: "vs", teamScore: 42, opponentScore: 13 },
      { week: 7, note: "BYE" },
      { week: 8, opponent: "Northwestern", location: "vs", teamScore: 48, opponentScore: 24 },
      { week: 9, opponent: "Michigan State", location: "at", teamScore: 41, opponentScore: 35 },
      { week: 10, opponent: "UCLA", location: "vs", teamScore: 14, opponentScore: 38 },
      { week: 11, opponent: "Illinois", location: "at", teamScore: 42, opponentScore: 28 },
      { week: 12, note: "BYE" },
      { week: 13, opponent: "Minnesota", location: "at", teamScore: 28, opponentScore: 7 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "UCLA", location: "at", neutral: true, title: "Big Ten Championship", round: "ccg", teamScore: 41, opponentScore: 31 },
      { week: 17, opponent: "Houston", location: "vs", neutral: true, title: "Rose", round: "cfp-qf", teamScore: 42, opponentScore: 14 },
      { week: 18, opponent: "Notre Dame", location: "vs", neutral: true, round: "cfp-sf", teamScore: 17, opponentScore: 27 },
    ],
  },
  {
    /* RekenCrew joined the league as UCLA on 2026-08-06, mid-Week 2,
       with the first two games already played (both wins). Only
       user-vs-user game is Wisconsin at UCLA in Week 7; that entry is
       mirrored on the Wisconsin schedule above. */
    team: "UCLA",
    conference: "B1G",
    weeks: [
      { week: 0, opponent: "Hawai'i", location: "at", teamScore: 56, opponentScore: 0 },
      { week: 1, opponent: "California", location: "vs", teamScore: 38, opponentScore: 10 },
      { week: 2, opponent: "Florida", location: "vs", teamScore: 31, opponentScore: 21 },
      { week: 3, opponent: "Purdue", location: "at", teamScore: 49, opponentScore: 10 },
      { week: 4, opponent: "Iowa", location: "at", teamScore: 42, opponentScore: 35 },
      { week: 5, opponent: "Northwestern", location: "vs", teamScore: 56, opponentScore: 17 },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "Michigan", location: "vs", teamScore: 63, opponentScore: 17 },
      { week: 8, opponent: "Illinois", location: "at", teamScore: 56, opponentScore: 20 },
      { week: 9, opponent: "Oregon", location: "vs", teamScore: 49, opponentScore: 56 },
      { week: 10, opponent: "Wisconsin", location: "at", teamScore: 38, opponentScore: 14 },
      { week: 11, note: "BYE" },
      { week: 12, opponent: "Rutgers", location: "vs", teamScore: 70, opponentScore: 24 },
      { week: 13, opponent: "USC", location: "at", teamScore: 59, opponentScore: 10 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Wisconsin", location: "vs", neutral: true, title: "Big Ten Championship", round: "ccg", teamScore: 31, opponentScore: 41 },
      { week: 17, opponent: "Louisville", location: "vs", neutral: true, title: "Fiesta", round: "cfp-qf", teamScore: 55, opponentScore: 21, sim: true },
      { week: 18, opponent: "SMU", location: "at", neutral: true, round: "cfp-sf", teamScore: 56, opponentScore: 42 },
      { week: 19, opponent: "Notre Dame", location: "vs", neutral: true, title: "National Championship", round: "cfp-nc", teamScore: 28, opponentScore: 21 },
    ],
  },

  /* ---------------------------- AAC ---------------------------- */
  {
    /* Also a full CPU slate — see the note on Wisconsin. */
    team: "Tulane",
    conference: "AAC",
    weeks: [
      { week: 0, opponent: "Wake Forest", location: "at", teamScore: 38, opponentScore: 16 },
      { week: 1, opponent: "Louisiana", location: "vs", teamScore: 41, opponentScore: 23 },
      { week: 2, opponent: "Southern Mississippi", location: "at", teamScore: 27, opponentScore: 35 },
      { week: 3, opponent: "New Mexico State", location: "vs", teamScore: 34, opponentScore: 35 },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "Memphis", location: "vs", teamScore: 42, opponentScore: 17 },
      { week: 6, opponent: "Navy", location: "vs", teamScore: 17, opponentScore: 0 },
      { week: 7, opponent: "UAB", location: "at", teamScore: 38, opponentScore: 28 },
      { week: 8, opponent: "Army", location: "vs", teamScore: 33, opponentScore: 23 },
      { week: 9, note: "BYE" },
      { week: 10, opponent: "Tulsa", location: "at", teamScore: 56, opponentScore: 20 },
      { week: 11, opponent: "UTSA", location: "at", teamScore: 52, opponentScore: 0 },
      { week: 12, opponent: "Temple", location: "at", teamScore: 16, opponentScore: 22 },
      { week: 13, opponent: "Rice", location: "vs", teamScore: 38, opponentScore: 17 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Memphis", location: "vs", neutral: true, title: "American Championship", round: "ccg", teamScore: 31, opponentScore: 24 },
      { week: 16, opponent: "Arkansas State", location: "vs", neutral: true, title: "Myrtle Beach Bowl", round: "bowl-w1", teamScore: 27, opponentScore: 24 },
    ],
  },

  /* ------------------------ 2027 ADDITIONS ------------------------ */
  {
    /* Cammo took over Memphis for 2027. */
    team: "Memphis",
    conference: "AAC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Miami University", location: "vs", teamScore: 34, opponentScore: 21 },
      { week: 2, opponent: "Arkansas State", location: "at", teamScore: 31, opponentScore: 38 },
      { week: 3, opponent: "Southern Mississippi", location: "vs", teamScore: 29, opponentScore: 21 },
      { week: 4, opponent: "Middle Tennessee", location: "at", teamScore: 24, opponentScore: 7 },
      { week: 5, opponent: "Tulane", location: "at", teamScore: 17, opponentScore: 42 },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "UTSA", location: "at", teamScore: 59, opponentScore: 0 },
      { week: 8, opponent: "Temple", location: "vs", teamScore: 29, opponentScore: 17 },
      { week: 9, opponent: "Charlotte", location: "vs", teamScore: 31, opponentScore: 21 },
      { week: 10, opponent: "East Carolina", location: "at", teamScore: 34, opponentScore: 10 },
      { week: 11, opponent: "UAB", location: "vs", teamScore: 28, opponentScore: 21 },
      { week: 12, opponent: "Tulsa", location: "vs", teamScore: 38, opponentScore: 24 },
      { week: 13, opponent: "Navy", location: "at", teamScore: 31, opponentScore: 14 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Tulane", location: "at", neutral: true, title: "American Championship", round: "ccg", teamScore: 24, opponentScore: 31 },
      { week: 16, opponent: "Louisville", location: "at", round: "cfp-r1", teamScore: 21, opponentScore: 31 },
    ],
  },
  {
    /* Larry (evillarry) took over San Diego State for 2027. Pac-12. */
    team: "San Diego State",
    conference: "PAC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Eastern Michigan", location: "at", teamScore: 35, opponentScore: 0 },
      { week: 2, opponent: "Missouri", location: "vs", teamScore: 27, opponentScore: 24 },
      { week: 3, opponent: "Oklahoma", location: "at", teamScore: 17, opponentScore: 35 },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "North Texas", location: "vs", teamScore: 23, opponentScore: 14 },
      { week: 6, opponent: "Utah State", location: "at", teamScore: 45, opponentScore: 17 },
      { week: 7, opponent: "Fresno State", location: "at", teamScore: 34, opponentScore: 6 },
      { week: 8, opponent: "Washington State", location: "at", teamScore: 28, opponentScore: 24 },
      { week: 9, opponent: "Fresno State", location: "vs", teamScore: 31, opponentScore: 21 },
      { week: 10, opponent: "Texas State", location: "at", teamScore: 3, opponentScore: 38 },
      { week: 11, opponent: "Oregon State", location: "vs", teamScore: 38, opponentScore: 24 },
      { week: 12, opponent: "Boise State", location: "vs", teamScore: 24, opponentScore: 21 },
      { week: 13, opponent: "Colorado State", location: "vs", teamScore: 21, opponentScore: 32 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Colorado State", location: "at", neutral: true, title: "Pac-12 Championship", round: "ccg", teamScore: 23, opponentScore: 13 },
      { week: 16, opponent: "UConn", location: "at", neutral: true, title: "Alamo Bowl", round: "bowl-w1", teamScore: 52, opponentScore: 7 },
    ],
  },
];
