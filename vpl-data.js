/* ==========================================================================
   VPL SEASON 02 - DATA FILE.  This is the ONLY file you edit during the season.
   After a match, add ONE entry to RESULTS below. Everything else updates itself:
   points table, NRR, form, playoffs bracket, stats, awards, match pages,
   matches page, countdown bar, player profiles.
   ========================================================================== */

/* 1) RESULTS  - one line per player: 'Exact Name': [bat pts, bowl pts, field pts, 'note', RUNS, WICKETS]  (runs & wickets feed the V-Power / V-Strike tables; if left out they are read from the note: '72(45)' = 72 runs, '2/31' = 2 wickets)
   s: 'Live' (shows a live score) or 'Completed'.   h = home team, a = away team.
   Captain points are doubled automatically.  Optional: potm:'Name'.
      Example:
   1: { s:'Completed',
        h:{ 'David Warner':[40,0,5,'72(45)',72,0], 'Steve Smith':[22,0,0] },
        a:{ 'Heinrich Klaasen':[35,0,10] } },
*/
var VPL_RESULTS = {
   1: { s:'Completed',
        h:{ 'Zak Crawley':[0,0,0,'1(3)',1,0], 'Jonny Bairstow':[26,0,0,'19(17)',19,0], 'Cooper Connolly':[10,63,0,'1/19',7,1], 'David Warner':[181,0,0,'76(46)',76,0], 'Jason Sangha':[0,0,0,'',0,0], 'Ben Stokes':[87,-7,15,'53(42)',53,0], 'Chris Green':[44,20,0,'19(9)',19,0], 'Tanveer Sangha':[0,8,0,'1/45',0,1], 'Lloyd Pope':[0,14,0,'1/51',0,1], 'Henry Thornton':[0,-28,0,'0/44',0,0], 'Adam Zampa':[-20,38,0,'0/21',0,0] },
        a:{ 'Aneurin Donald':[-20,0,0,'0(1)',0,0], 'Aaron Hardie':[65,-24,0,'33(23)',33,0], 'Ashton Agar':[8,52,0,'2/29',7,2], 'Ben Manenti':[24,-1,15,'15(12)',15,0], 'Tim Seifert':[11,0,0,'8(9)',8,0], 'Nathan McSweeney':[20,0,15,'20(24)',20,0], 'Callum Vidler':[9,30,0,'2/85',6,2], 'Daniel Sams':[13,3,0,'6(3)',6,1], 'Mitch Owen':[27,0,0,'15(11)',15,0], 'Gurinder Sandhu':[7,98,0,'3/74',4,3], 'Billy Stanlake':[1,50,15,'2/39',3,2] } },
   2: { s:'Completed',
        potm:'Josh Philippe',
        h:{ 'Michael Bracewell':[144,-3,0,'63(39)',63,0], 'Max Bryant':[63,0,15,'27(13)',27,0], 'Will Sutherland':[81,0,30,'40(27)',40,0], 'Spencer Johnson':[10,19,0,'1/77',5,1], 'Matt Short':[240,63,15,'103(67)',103,2], 'Cameron Bancroft':[132,0,0,'54(29)',54,0], 'Trent Boult':[1,15,0,'1/43',1,1], 'Beau Webster':[24,17,0,'14(10)',14,1], 'Jhye Richardson':[0,31,0,'1/33',0,1], 'Riley Meredith':[13,0,0,'12(13)',12,0], 'Lachlan Shaw':[27,0,0,'15(10)',15,0] },
        a:{ 'Lance Morris':[0,87,0,'2/24',0,2], 'Marnus Labuschagne':[120,81,30,'69(55)',69,2], 'Usman Khawaja':[45,0,0,'22(13)',22,0], 'Josh Philippe':[229,0,15,'94(50)',94,0], 'Jerrssis Wadia':[59,47,30,'27(16)',27,1], 'Glenn Maxwell':[115,11,0,'53(34)',53,0], 'Jamie Overton':[0,49,0,'1/34',0,1], 'Jake Scott':[0,0,15,'',0,0], 'Craig Overton':[0,36,0,'1/32',0,1], 'Peter Siddle':[0,48,0,'1/28',0,1] } },
   3: { s:'Completed',
        potm:'Haris Rauf',
        h:{ 'Mitch Marsh':[38,0,0,'15(6)',15,0], 'Bevon Jacobs':[105,0,30,'51(41)',51,0], 'Jack Edwards':[166,95,0,'55(18)',55,3], 'Joel Davies':[0,24,15,'0/8',0,0], 'Ben Dwarshuis':[8,64,0,'2/32',5,2], 'Sean Abbott':[0,-27,15,'0/35',0,0], 'Mark Chapman':[151,0,15,'66(35)',66,0], 'Liam Scott':[63,0,0,'36(32)',36,0], 'Haris Rauf':[0,306,0,'8/57',0,8], 'Sam Harper':[61,0,30,'39(34)',39,0] },
        a:{ 'Zak Crawley':[0,0,0,'1(3)',1,0], 'Jonny Bairstow':[26,0,0,'19(17)',19,0], 'Cooper Connolly':[10,63,0,'1/19',7,1], 'Tom Rogers':[1,71,0,'2/26',1,2], 'David Warner':[181,0,0,'76(46)',76,0], 'Jason Sangha':[0,0,0,'',0,0], 'Ben Stokes':[87,-7,15,'53(42)',53,0], 'Chris Green':[44,20,0,'19(9)',19,0], 'Lloyd Pope':[0,14,0,'1/51',0,1], 'Henry Thornton':[0,-28,0,'0/44',0,0], 'Adam Zampa':[-20,38,0,'0/21',0,0] } },
   4: { s:'Completed',
        h:{ 'Tim Seifert':[96,0,0,'44(27)',44,0], 'Daniel Sams':[160,49,15,'2/24',73,2], 'Shai Hope':[215,0,0,'101(68)',101,0], 'Aaron Hardie':[33,27,0,'1/26',17,1], 'Ashton Agar':[0,-6,15,'0/21',0,0], 'Mahli Beardman':[0,79,0,'2/24',0,2], 'Billy Stanlake':[-18,15,15,'2/80',2,2], 'Gurinder Sandhu':[0,33,0,'0/23',0,0], 'Jake Fraser-McGurk':[530,0,30,'171(61)',171,0], 'Josh Brown':[-41,0,0,'0(3)',0,0], 'Ben Manenti':[2,-4,0,'2(2)',2,0] },
        a:{ 'Joel Davies':[39,-10,15,'1/56',26,1], 'Jack Edwards':[41,85,45,'3/72',25,3], 'Sean Abbott':[1,-23,15,'0/70',1,0], 'Hayden Kerr':[14,52,0,'2/21',7,2], 'Ben Dwarshuis':[36,152,0,'6/92',17,6], 'Mitch Marsh':[84,0,0,'44(33)',44,0], 'Ben McDermott':[18,0,15,'15(18)',15,0], 'Sam Harper':[8,0,0,'5(4)',5,0], 'Liam Scott':[74,120,0,'3/15',45,3], 'Mark Chapman':[71,0,15,'44(35)',44,0], 'Haris Rauf':[0,33,15,'1/34',0,1] } },
   5: { s:'Completed',
        h:{ 'Josh Philippe':[164,0,15,'82(54)',82,0], 'Lance Morris':[0,255,0,'5/11',0,5], 'Marnus Labuschagne':[-21,-8,0,'0(3)',0,0], 'Usman Khawaja':[3,0,0,'3(4)',3,0], 'Glenn Maxwell':[39,0,0,'22(16)',22,0], 'Jamie Overton':[23,66,0,'1/20',14,1], 'Peter Siddle':[9,65,0,'2/33',9,2], 'Craig Overton':[17,66,30,'2/32',15,2], 'Jerrssis Wadia':[-20,-4,0,'0(1)',0,0], 'Mustafizur Rahman':[0,35,0,'1/32',0,1] },
        a:{ 'David Warner':[24,0,30,'26(24)',26,0], 'Ollie Davies':[172,0,15,'63(26)',63,0], 'Sam Konstas':[60,0,0,'32(24)',32,0], 'Chris Green':[101,35,15,'1/32',56,1], 'Cooper Connolly':[69,-2,15,'35(24)',35,0], 'Adam Zampa':[5,98,0,'2/20',9,2], 'Jonny Bairstow':[75,0,45,'41(30)',41,0], 'Tom Rogers':[19,128,0,'4/70',11,4], 'Lloyd Pope':[0,55,30,'1/23',0,1], 'Ben Stokes':[5,51,15,'1/8',6,1] } },
   6: { s:'Completed',
        h:{ 'Cameron Bancroft':[10,0,15,'9(10)',9,0], 'Trent Boult':[4,137,0,'3/57',4,3], 'Lockie Ferguson':[5,107,15,'3/58',4,3], 'Beau Webster':[71,55,15,'2/34',35,2], 'Spencer Johnson':[0,97,0,'3/35',0,3], 'Max Bryant':[58,0,0,'30(22)',30,0], 'Michael Bracewell':[46,-5,0,'28(25)',28,0], 'Will Sutherland':[50,164,15,'4/52',26,4], 'Jhye Richardson':[0,85,0,'2/25',0,2], 'Matt Short':[1,0,30,'4(11)',4,0] },
        a:{ 'Tim Seifert':[96,0,0,'44(27)',44,0], 'Daniel Sams':[160,49,15,'2/24',73,2], 'Shai Hope':[215,0,0,'101(68)',101,0], 'Aaron Hardie':[33,27,0,'1/26',17,1], 'Will Malajczuk':[19,0,0,'6(1)',6,0], 'Mahli Beardman':[0,79,0,'2/24',0,2], 'Billy Stanlake':[-18,15,15,'2/80',2,2], 'Jake Fraser-McGurk':[530,0,30,'171(61)',171,0], 'Josh Brown':[-41,0,0,'0(3)',0,0], 'Ben Manenti':[2,-4,0,'2(2)',2,0], 'Nathan McAndrew':[0,71,0,'2/12',0,2] } },
   7: { s:'Completed',
        h:{ 'Mitch Marsh':[92,0,15,'46(32)',46,0], 'Jack Edwards':[3,70,15,'2/30',4,2], 'Ben Dwarshuis':[54,24,0,'1/28',22,1], 'Sean Abbott':[0,3,0,'0/17',0,0], 'Jack Wildermuth':[47,12,0,'32(30)',32,0], 'Bevon Jacobs':[194,0,0,'83(50)',83,0], 'Sam Harper':[66,0,0,'34(25)',34,0], 'Mark Chapman':[187,0,15,'79(48)',79,0], 'Haris Rauf':[0,14,15,'1/42',0,1], 'Liam Scott':[14,-16,0,'13(14)',13,0] },
        a:{ 'Spencer Johnson':[0,198,45,'5/58',1,5], 'Lachlan Shaw':[63,0,15,'36(28)',36,0], 'Max Bryant':[120,0,0,'52(28)',52,0], 'Tom Curran':[4,3,15,'1/87',5,1], 'Jhye Richardson':[46,29,45,'1/35',27,1], 'Hilton Cartwright':[70,0,15,'37(24)',37,0], 'Trent Boult':[0,67,0,'2/32',0,2], 'Michael Bracewell':[37,26,0,'1/19',23,1], 'Matt Short':[17,0,15,'6(2)',6,0], 'Beau Webster':[62,6,0,'1/40',31,1], 'Nathan Ellis':[11,9,0,'1/47',9,1] } },
   8: { s:'Completed',
        h:{ 'Nathan McSweeney':[110,28,30,'1/27',69,1], 'Gurinder Sandhu':[0,78,0,'2/32',0,2], 'Tim Seifert':[74,0,0,'38(25)',38,0], 'Finn Allen':[126,0,0,'61(42)',61,0], 'Mahli Beardman':[0,93,0,'2/21',0,2], 'Aaron Hardie':[8,-19,15,'10(15)',10,0], 'Ashton Agar':[13,29,0,'1/34',11,1], 'Daniel Sams':[52,103,15,'3/31',20,3], 'Matt Hennig':[3,41,0,'1/21',5,1], 'Nathan McAndrew':[0,27,15,'1/19',0,1], 'Shai Hope':[18,0,15,'10(7)',10,0] },
        a:{ 'Thomas Balkin':[0,28,15,'1/34',0,1], 'Hugh Weibgen':[-2,0,0,'13(12)',13,0], 'Ollie Davies':[-21,0,0,'0(3)',0,0], 'Cooper Connolly':[51,14,0,'27(20)',27,0], 'Chris Green':[61,146,15,'3/14',26,3], 'David Warner':[86,0,30,'40(25)',40,0], 'Jonny Bairstow':[24,0,0,'21(21)',21,0], 'Tom Rogers':[0,23,0,'1/37',2,1], 'Lloyd Pope':[0,80,30,'2/26',0,2], 'Ben Stokes':[44,-4,15,'25(20)',25,0], 'Adam Zampa':[3,6,0,'1/47',3,1] } },
   9: { s:'Completed',
        h:{ 'Josh Philippe':[44,0,15,'28(25)',28,0], 'Tim Robinson':[20,0,15,'18(19)',18,0], 'Lance Morris':[25,120,15,'4/42',11,4], 'Glenn Maxwell':[28,138,45,'4/36',14,4], 'Peter Siddle':[0,105,0,'2/37',0,2], 'Craig Overton':[2,57,45,'2/32',2,0], 'Jamie Overton':[9,120,30,'3/48',6,3], 'Macalister Wright':[141,0,45,'63(38)',63,0], 'Xavier Bartlett':[8,48,15,'2/39',5,2], 'Jerrssis Wadia':[1,28,0,'1(2)',1,0], 'Marnus Labuschagne':[61,8,0,'36(30)',36,0] },
        a:{ 'Jack Edwards':[3,70,15,'2/30',4,2], 'Ben Dwarshuis':[54,24,0,'1/28',22,1], 'Sean Abbott':[0,3,0,'0/17',0,0], 'Jack Wildermuth':[47,12,0,'32(30)',32,0], 'Bevon Jacobs':[194,0,0,'83(50)',83,0], 'Sam Harper':[66,0,0,'34(25)',34,0], 'Mark Chapman':[187,0,15,'79(48)',79,0], 'Haris Rauf':[0,14,15,'1/42',0,1], 'Liam Scott':[14,-16,0,'13(14)',13,0], 'Ben McDermott':[0,0,15,'1(3)',1,0] } },
};

/* 2) SETTINGS */
var VPL_SETTINGS = {
  winPts: 2, drawPts: 1,          // ladder points (loss = 0). No playoffs: top of the table after all 30 matches is champion
  liveFinalThrough: '2026-12-29',   // live-scores entries for BBL games on/before this date are ignored (already final below). Bump on each daily update.
  capMult: 2,                     // captain multiplier
  /* CAPTAIN CHANGES: if a team changes captain, change `captain:` in VPL_SQUADS AND add a line here
     so earlier matches keep their original captain. [first match no. the captain applies from, 'Name'].
     Example:  js: [[1,'David Warner'],[12,'Steve Smith']]   (Smith is 2x from match 12 onward) */
  captainHistory: {
    srh: [[1,'Nathan McSweeney'],[4,'Shai Hope'],[7,'Nathan McSweeney']],   // McSweeney captain from M7 onwards
    rcb: [[1,'Mitch Marsh'],[9,'Jack Edwards'],[10,'Mitch Marsh']],            // Edwards captain for M9 only
    // js: [[1,'David Warner'],[12,'Steve Smith']],
  },
  auction: { purse: 100, unit: 'Cr' },   // purse = budget per team (0 hides 'Purse left'); unit = label shown after prices
  announce: [ 'Welcome to VPL Season 02 - BBL 2026-27!' ],   // shown in the bottom bar
  injuries: {                     // 'Player Name': 'Injured' | 'Doubtful' | 'National Duty' | 'Rested'
    // 'Steve Smith': 'Doubtful',
  }
};

/* 3) FIXTURES & TEAMS (auto-extracted from matches.html - no need to touch) */
var VPL_TEAMS = {"js": {"name": "Jaffna Sharks", "short": "JS", "logo": "JS2.png"}, "hs": {"name": "Hobart Stallions", "short": "HS", "logo": "HS2.jpeg"}, "rcb": {"name": "Royal Challengers Brisbane", "short": "RCB", "logo": "RCB2.jpeg"}, "srh": {"name": "Sunrisers Hobart", "short": "SRH", "logo": "SRH2.png"}, "aba": {"name": "Apex Bolt Assassins", "short": "ABA", "logo": "ABA2.png"}};
var VPL_ROUNDS = [["2026-12-12", "2026-12-18"], ["2026-12-19", "2026-12-24"], ["2026-12-26", "2026-12-29"], ["2026-12-30", "2027-01-01"], ["2027-01-02", "2027-01-04"], ["2027-01-05", "2027-01-08"], ["2027-01-09", "2027-01-11"], ["2027-01-12", "2027-01-15"], ["2027-01-16", "2027-01-17"]];   // [start, end] of Round 1..9
var VPL_FIX = [[1, "js", "srh", 1], [2, "aba", "hs", 1], [3, "rcb", "js", 1], [4, "srh", "rcb", 2], [5, "hs", "js", 2], [6, "aba", "srh", 2], [7, "rcb", "aba", 3], [8, "srh", "js", 3], [9, "hs", "rcb", 3], [10, "aba", "srh", 4], [11, "rcb", "hs", 4], [12, "js", "aba", 4], [13, "hs", "js", 5], [14, "aba", "rcb", 5], [15, "srh", "hs", 5], [16, "js", "aba", 6], [17, "rcb", "srh", 6], [18, "hs", "js", 6], [19, "srh", "hs", 7], [20, "aba", "rcb", 7], [21, "js", "srh", 7], [22, "hs", "aba", 7], [23, "rcb", "srh", 8], [24, "hs", "aba", 8], [25, "js", "rcb", 8], [26, "srh", "js", 8], [27, "aba", "rcb", 9], [28, "rcb", "hs", 9], [29, "srh", "js", 9], [30, "hs", "aba", 9]];      // [match no, home, away, round]

/* 4) SQUADS (single source for teams.html, match pages, stats and search) */
var VPL_SQUADS = {
    js: {
        captain: 'David Warner',
        batters: [
            { name: 'David Warner', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1189-bbl.png', foreign: false, price: 5 },
            { name: 'Ollie Davies', img: '', foreign: false, price: 0.5 },
            { name: 'Hugh Weibgen', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/2264-bbl.png', foreign: false, price: 0.5 },
            { name: 'Zak Crawley', img: '', foreign: true, price: 0.85 },
            { name: 'Jason Sangha', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/799-bbl.png', foreign: false, price: 0.2 },
        ],
        bowlers: [
            { name: 'Adam Zampa', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/852-bbl.png', foreign: false, price: 23.2 },
            { name: 'Fergus ONeill', img: '', foreign: false, price: 0.5 },
            { name: 'Michael Archer', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/21226-bbl.png', foreign: false, price: 1.4 },
            { name: 'Lloyd Pope', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/796-bbl.png', foreign: false, price: 0.75 },
            { name: 'Tanveer Sangha', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/2914-bbl.png', foreign: false, price: 0.3 },
            { name: 'Thomas Balkin', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/2268-bbl.png', foreign: false, price: 0.5 },
            { name: 'Tom Rogers', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/995-bbl.png', foreign: false, price: 0.2 },
        ],
        wk: [
            { name: 'Jonny Bairstow', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/195-bbl.png', foreign: true, price: 11.5 },
            { name: 'Sam Billings', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/112-bbl.png', foreign: true, price: 6.3 },
        ],
        allrounders: [
            { name: 'Ben Stokes', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/196-bbl.png', foreign: true, price: 20 },
            { name: 'Chris Green', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/999-bbl.png', foreign: false, price: 6.35 },
            { name: 'Cooper Connolly', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/3958-bbl.png', foreign: false, price: 5 },
            { name: 'Will Salzmann', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/2284-bbl.png', foreign: false, price: 0.3 },
        ]
    },
    hs: {
        captain: 'Josh Philippe',
        batters: [
            { name: 'Chris Lynn', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/590-bbl.png', foreign: false, price: 0.5 },
            { name: 'Glenn Maxwell', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/591-bbl.png', foreign: false, price: 11.4 },
            { name: 'Usman Khawaja', img: '', foreign: false, price: 5 },
            { name: 'Tim David', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/3619-bbl.png', foreign: false, price: 5 },
            { name: 'Marnus Labuschagne', img: '', foreign: false, price: 1 },
            { name: 'Tim Robinson', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/8421-bbl.png', foreign: true, price: 0.5 },
            { name: 'Macalister Wright', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/950-bbl.png', foreign: false, price: 0.5 },
        ],
        bowlers: [
            { name: 'Xavier Bartlett', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/877-bbl.png', foreign: false, price: 6.1 },
            { name: 'Mustafizur Rahman', img: '', foreign: true, price: 5.3 },
            { name: 'Peter Siddle', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/20-bbl.png', foreign: false, price: 1.4 },
            { name: 'Craig Overton', img: '', foreign: true, price: 0.55 },
            { name: 'Lance Morris', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/4004-bbl.png', foreign: false, price: 0.25 },
        ],
        wk: [
            { name: 'Jimmy Peirson', img: '', foreign: false, price: 10.9 },
            { name: 'Josh Philippe', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1612-bbl.png', foreign: false, price: 10.2 },
            { name: 'Joel Curtis', img: '', foreign: false, price: 0.2 },
        ],
        allrounders: [
            { name: 'Jamie Overton', img: '', foreign: true, price: 5.4 },
            { name: 'Jerrssis Wadia', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/17219-bbl.png', foreign: false, price: 0.3 },
            { name: 'Jake Scott', img: '', foreign: false, price: 0.2 },
        ]
    },
    rcb: {
        captain: 'Mitch Marsh',
        batters: [
            { name: 'Mark Chapman', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/985-bbl.png', foreign: true, price: 8.9 },
            { name: 'Mitch Marsh', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/722-bbl.png', foreign: false, price: 5 },
            { name: 'Matthew Renshaw', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/290-bbl.png', foreign: false, price: 3.9 },
            { name: 'Bevon Jacobs', img: '', foreign: true, price: 0.5 },
            { name: 'Nic Maddinson', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/859-bbl.png', foreign: false, price: 0.5 },
        ],
        bowlers: [
            { name: 'Chris Jordan', img: '', foreign: true, price: 16.4 },
            { name: 'Sean Abbott', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1003-bbl.png', foreign: false, price: 8 },
            { name: 'Ben Dwarshuis', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/770-bbl.png', foreign: false, price: 7.7 },
            { name: 'Haris Rauf', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/3928-bbl.png', foreign: true, price: 1.4 },
            { name: 'Hayden Kerr', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/2388-bbl.png', foreign: false, price: 0.4 },
            { name: 'Todd Murphy', img: '', foreign: false, price: 0.35 },
        ],
        wk: [
            { name: 'Ben McDermott', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/776-bbl.png', foreign: false, price: 6.7 },
            { name: 'Sam Harper', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/841-bbl.png', foreign: false, price: 5 },
            { name: 'Harry Nielsen', img: '', foreign: false, price: 0.5 },
        ],
        allrounders: [
            { name: 'Joel Davies', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/2276-bbl.png', foreign: false, price: 6.4 },
            { name: 'Jack Wildermuth', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/349-bbl.png', foreign: false, price: 5.4 },
            { name: 'Liam Scott', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/2912-bbl.png', foreign: false, price: 5.3 },
            { name: 'Jack Edwards', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1692-bbl.png', foreign: false, price: 5 },
        ]
    },
    srh: {
        captain: 'Nathan McSweeney',
        batters: [
            { name: 'Josh Brown', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/11132-bbl.png', foreign: false, price: 5 },
            { name: 'Finn Allen', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/3149-bbl.png', foreign: true, price: 5 },
            { name: 'Jake Fraser-McGurk', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/2911-bbl.png', foreign: false, price: 5 },
            { name: 'Nathan McSweeney', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1683-bbl.png', foreign: false, price: 0.65 },
        ],
        bowlers: [
            { name: 'Mahli Beardman', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/11619-bbl.png', foreign: false, price: 3.9 },
            { name: 'Nathan McAndrew', img: '', foreign: false, price: 0.5 },
            { name: 'Gurinder Sandhu', img: '', foreign: false, price: 0.75 },
            { name: 'Billy Stanlake', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/296-bbl.png', foreign: false, price: 0.3 },
            { name: 'Ben Manenti', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/2007-bbl.png', foreign: false, price: 0.3 },
            { name: 'Callum Vidler', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/11469-bbl.png', foreign: false, price: 0.2 },
            { name: 'Matt Hennig', img: '', foreign: false, price: 0.5 },
        ],
        wk: [
            { name: 'Tim Seifert', img: '', foreign: true, price: 11.3 },
            { name: 'Shai Hope', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/699-bbl.png', foreign: true, price: 9 },
            { name: 'Aneurin Donald', img: '', foreign: true, price: 0.5 },
        ],
        allrounders: [
            { name: 'Aaron Hardie', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/2118-bbl.png', foreign: false, price: 2 },
            { name: 'Ashton Agar', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/292-bbl.png', foreign: false, price: 2 },
            { name: 'Daniel Sams', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1294-bbl.png', foreign: false, price: 0.75 },
            { name: 'Will Malajczuk', img: '', foreign: false, price: 0.4 },
        ]
    },
    aba: {
        captain: 'Matt Short',
        batters: [
            { name: 'Matt Short', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1080-bbl.png', foreign: false, price: 5 },
            { name: 'Hilton Cartwright', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1053-bbl.png', foreign: false, price: 2 },
            { name: 'Ashton Turner', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1032-bbl.png', foreign: false, price: 1 },
            { name: 'Cameron Bancroft', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/783-bbl.png', foreign: false, price: 1 },
            { name: 'Max Bryant', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/925-bbl.png', foreign: false, price: 0.75 },
        ],
        bowlers: [
            { name: 'Nathan Ellis', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/3531-bbl.png', foreign: false, price: 12.1 },
            { name: 'Lockie Ferguson', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/65-bbl.png', foreign: true, price: 9.1 },
            { name: 'Trent Boult', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1164-bbl.png', foreign: true, price: 6.8 },
            { name: 'Spencer Johnson', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1082-bbl.png', foreign: false, price: 5.7 },
            { name: 'Riley Meredith', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1125-bbl.png', foreign: false, price: 5.45 },
            { name: 'Jhye Richardson', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/294-bbl.png', foreign: false, price: 2.9 },
        ],
        wk: [
            { name: 'Alex Carey', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/291-bbl.png', foreign: false, price: 5 },
            { name: 'Lachlan Shaw', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/9725-bbl.png', foreign: false, price: 0.5 },
        ],
        allrounders: [
            { name: 'Beau Webster', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1097-bbl.png', foreign: false, price: 5.9 },
            { name: 'Tom Curran', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/475-bbl.png', foreign: true, price: 5.5 },
            { name: 'Nikhil Chaudhary', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/14435-bbl.png', foreign: false, price: 5.3 },
            { name: 'Michael Bracewell', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/3693-bbl.png', foreign: true, price: 5.1 },
            { name: 'Will Sutherland', img: 'https://static-files.cricket-australia.pulselive.com/headshots/440/1193-bbl.png', foreign: false, price: 3.2 },
        ]
    }
};

window.VPL = { VERSION:7, CFG:VPL_SETTINGS, R:VPL_RESULTS, TEAMS:VPL_TEAMS, ROUNDS:VPL_ROUNDS, FIX:VPL_FIX, SQUADS:VPL_SQUADS };

/* 5) ARCHIVE - past seasons + owners. Season 02 is added automatically. Add a new season here next year. */
window.VPL.ARCHIVE = {
 "owners": {
  "js": "Anuhas",
  "hs": "Faith",
  "rcb": "Kawidu",
  "srh": "Rishel",
  "aba": "Sithum"
 },
 "seasons": [
  {
   "season": "Season 01",
   "champ": "js",
   "runner": "srh",
   "rows": [
    {
     "k": "js",
     "name": "Jaffna Sharks",
     "m": 18,
     "w": 12,
     "l": 6,
     "t": 0,
     "p": 24,
     "nrr": 2493
    },
    {
     "k": "srh",
     "name": "Sunrisers Colombo",
     "m": 18,
     "w": 11,
     "l": 7,
     "t": 0,
     "p": 22,
     "nrr": 2045
    },
    {
     "k": "rcb",
     "name": "Royal Challengers Galle",
     "m": 18,
     "w": 9,
     "l": 9,
     "t": 0,
     "p": 18,
     "nrr": 217
    },
    {
     "k": "aba",
     "name": "Apex Bolt Assassins",
     "m": 18,
     "w": 8,
     "l": 10,
     "t": 0,
     "p": 16,
     "nrr": -2220
    },
    {
     "k": "hs",
     "name": "Rajasthan Stallions",
     "m": 18,
     "w": 5,
     "l": 13,
     "t": 0,
     "p": 10,
     "nrr": -2555
    }
   ]
  }
 ]
};

/* 6) BBL CLUBS / PLAYERS / NOTES - single source for teams.html and every match page.
   New signing?  Add the player's name under their BBL club code in PLAYERS (NONE = not in the BBL).
   NOTES = red tag on a player's card, e.g. 'Player Name': 'OUT - INJURY'. */
window.VPL.BBL = {
CLUBS: {
    ADS:  { name: 'Adelaide Strikers',  color: '#38bdf8' },
    BRH:  { name: 'Brisbane Heat',      color: '#2dd4bf' },
    HBH:  { name: 'Hobart Hurricanes',  color: '#c084fc' },
    MLR:  { name: 'Melbourne Renegades',color: '#f87171' },
    MLS:  { name: 'Melbourne Stars',    color: '#4ade80' },
    PRS:  { name: 'Perth Scorchers',    color: '#fb923c' },
    SYS:  { name: 'Sydney Sixers',      color: '#f472b6' },
    SYT:  { name: 'Sydney Thunder',     color: '#facc15' },
    NONE: { name: 'Not in a BBL 2026-27 squad', color: '#94a3b8' }
},
PLAYERS: {
    ADS: ['Matt Short', 'Alex Carey', 'Mark Chapman', 'Jason Sangha', 'Liam Scott', 'Ben Stokes', 'Lloyd Pope', 'Jerrssis Wadia', 'Haris Rauf', 'Nathan McAndrew', 'Harry Nielsen'],
    BRH: ['Usman Khawaja', 'Marnus Labuschagne', 'Tim Robinson', 'Xavier Bartlett', 'Jimmy Peirson', 'Matthew Renshaw', 'Bevon Jacobs', 'Jack Wildermuth', 'Nathan McSweeney', 'Callum Vidler', 'Max Bryant', 'Spencer Johnson', 'Tom Curran', 'Gurinder Sandhu', 'Hugh Weibgen', 'Thomas Balkin'],
    HBH: ['Adam Zampa', 'Tim David', 'Ben McDermott', 'Billy Stanlake', 'Shai Hope', 'Nathan Ellis', 'Riley Meredith', 'Beau Webster', 'Nikhil Chaudhary'],
    MLR: ['Michael Archer', 'Tom Rogers', 'Jonny Bairstow', 'Mustafizur Rahman', 'Josh Brown', 'Jake Fraser-McGurk', 'Ben Manenti', 'Michael Bracewell', 'Will Sutherland', 'Chris Lynn', 'Matt Hennig'],
    MLS: ['Glenn Maxwell', 'Peter Siddle', 'Craig Overton', 'Jamie Overton', 'Macalister Wright', 'Todd Murphy', 'Sam Harper', 'Finn Allen', 'Hilton Cartwright'],
    PRS: ['Zak Crawley', 'Cooper Connolly', 'Lance Morris', 'Joel Curtis', 'Mitch Marsh', 'Mahli Beardman', 'Aneurin Donald', 'Aaron Hardie', 'Ashton Agar', 'Will Malajczuk', 'Ashton Turner', 'Jhye Richardson'],
    SYS: ['Ollie Davies', 'Josh Philippe', 'Jake Scott', 'Chris Jordan', 'Sean Abbott', 'Ben Dwarshuis', 'Hayden Kerr', 'Joel Davies', 'Jack Edwards', 'Tim Seifert', 'Fergus ONeill', 'Lachlan Shaw'],
    SYT: ['David Warner', 'Tanveer Sangha', 'Sam Billings', 'Chris Green', 'Will Salzmann', 'Nic Maddinson', 'Daniel Sams', 'Cameron Bancroft', 'Lockie Ferguson', 'Trent Boult'],
},
NOTES: {
    
}
};

/* 7) VENUES - the 5 home grounds (one per franchise). Fill in what you know; empty fields are simply hidden.
   name = stadium name, city, capacity, pitch (e.g. 'Flat, good for batting'), boundary (e.g. '65m'), note = any line of text.
   Matches hosted, home record, average and highest scores are calculated automatically from the results. */
window.VPL.VENUES = {
  js:  { img:'JSstadium2.png',  name:'', city:'Jaffna',   capacity:'', pitch:'', boundary:'', note:'' },
  hs:  { img:'HSstadium2.png',  name:'', city:'Hobart',   capacity:'', pitch:'', boundary:'', note:'' },
  rcb: { img:'RCBstadium2.png', name:'', city:'Brisbane', capacity:'', pitch:'', boundary:'', note:'' },
  srh: { img:'SRHstadium2.png', name:'', city:'Hobart',   capacity:'', pitch:'', boundary:'', note:'' },
  aba: { img:'ABAstadium2.png', name:'', city:'',         capacity:'', pitch:'', boundary:'', note:'' }
};

/* 8) LOGO SHIM - turns any round team badge that only shows a team code (JS, HS, ...) into the team logo.
   Works even if an older vpl-engine.js is cached. Logo files are listed in VPL_TEAMS above. Do not edit. */
(function () {
  function fix() {
    var T = window.VPL.TEAMS, map = {};
    Object.keys(T).forEach(function (k) { if (T[k].logo) map[T[k].short] = T[k].logo; });
    [].forEach.call(document.querySelectorAll('.team-avatar'), function (e) {
      var c = e.textContent.trim();
      if (e.querySelector('img') || e.hasAttribute('data-lf') || !map[c]) return;
      e.style.padding = '0'; e.style.overflow = 'hidden'; e.style.background = 'transparent';
      e.innerHTML = '<img src="' + map[c] + '" alt="' + c + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block" onerror="var p=this.parentNode;p.setAttribute(\'data-lf\',1);p.removeAttribute(\'style\');p.textContent=\'' + c + '\'">';
    });
  }
  document.addEventListener('DOMContentLoaded', function () { fix(); new MutationObserver(fix).observe(document.body, { childList: true, subtree: true }); });
})();
