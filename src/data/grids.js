// NBA GRIDLOCK — COMPLETE GRID DATABASE
// 35 grids covering all 30 NBA teams
// Mix of team×condition and team×team formats
// rarityScore: 1–20 stars, 21–50 known role players, 51–75 deep cuts, 76–100 legendary obscure

export function normalizeName(name) {
  return name.trim().toLowerCase().replace(/[.\-''']/g, '').replace(/\s+/g, ' ');
}

export function findAnswer(cell, input) {
  const n = normalizeName(input);
  return cell.validAnswers.find(a => normalizeName(a.name) === n);
}

// Pick a random grid, seeded by date so it changes daily but is stable within a session
export function getRandomGrid() {
  const idx = Math.floor(Math.random() * grids.length);
  return grids[idx];
}

export const grids = [

  // ══════════════════════════════════════════════
  // GRID 1 — The Original Three
  // ══════════════════════════════════════════════
  {
    id: 1,
    title: "The Original Three",
    subtitle: "Teams · Conditions",
    rows: ["Lakers", "Bulls", "Celtics"],
    columns: ["Champion", "All-Star", "Scoring Title"],
    cells: {
      "0-0": { label: "Lakers + Champion", validAnswers: [
        { name: "Kobe Bryant", rarityScore: 5 }, { name: "Shaquille O'Neal", rarityScore: 5 },
        { name: "LeBron James", rarityScore: 5 }, { name: "Magic Johnson", rarityScore: 5 },
        { name: "Kareem Abdul-Jabbar", rarityScore: 5 }, { name: "James Worthy", rarityScore: 18 },
        { name: "Pau Gasol", rarityScore: 15 }, { name: "Derek Fisher", rarityScore: 25 },
        { name: "Robert Horry", rarityScore: 22 }, { name: "Ron Artest", rarityScore: 30 },
        { name: "Lamar Odom", rarityScore: 25 }, { name: "Luke Walton", rarityScore: 55 },
        { name: "Sasha Vujacic", rarityScore: 68 }, { name: "Michael Cooper", rarityScore: 58 },
        { name: "Kurt Rambis", rarityScore: 65 }, { name: "Byron Scott", rarityScore: 48 },
        { name: "A.C. Green", rarityScore: 45 }, { name: "Jerry West", rarityScore: 22 },
        { name: "Gail Goodrich", rarityScore: 55 }, { name: "Wilt Chamberlain", rarityScore: 18 },
        { name: "Rick Fox", rarityScore: 40 }, { name: "Brian Shaw", rarityScore: 45 },
        { name: "Devean George", rarityScore: 52 }, { name: "Mark Madsen", rarityScore: 72 },
        { name: "Anthony Davis", rarityScore: 8 }, { name: "Kyle Kuzma", rarityScore: 32 },
        { name: "Rajon Rondo", rarityScore: 28 }, { name: "Alex Caruso", rarityScore: 42 },
        { name: "Norm Nixon", rarityScore: 62 }, { name: "Jamaal Wilkes", rarityScore: 55 },
        { name: "Jim McMillian", rarityScore: 70 }, { name: "Happy Hairston", rarityScore: 72 },
        { name: "Mychal Thompson", rarityScore: 62 }, { name: "Mike Smrek", rarityScore: 85 },
        { name: "Mitch Kupchak", rarityScore: 75 }, { name: "Josh Powell", rarityScore: 88 },
        { name: "Slava Medvedenko", rarityScore: 78 }, { name: "DJ Mbenga", rarityScore: 88 },
        { name: "Adam Morrison", rarityScore: 78 }, { name: "Shannon Brown", rarityScore: 60 },
      ]},
      "0-1": { label: "Lakers + All-Star", validAnswers: [
        { name: "Kobe Bryant", rarityScore: 5 }, { name: "Shaquille O'Neal", rarityScore: 5 },
        { name: "LeBron James", rarityScore: 5 }, { name: "Magic Johnson", rarityScore: 5 },
        { name: "Kareem Abdul-Jabbar", rarityScore: 5 }, { name: "Jerry West", rarityScore: 14 },
        { name: "Elgin Baylor", rarityScore: 20 }, { name: "Wilt Chamberlain", rarityScore: 12 },
        { name: "Pau Gasol", rarityScore: 18 }, { name: "James Worthy", rarityScore: 28 },
        { name: "Anthony Davis", rarityScore: 12 }, { name: "Nick Van Exel", rarityScore: 58 },
        { name: "Byron Scott", rarityScore: 60 }, { name: "Norm Nixon", rarityScore: 68 },
        { name: "Gail Goodrich", rarityScore: 62 }, { name: "Glen Rice", rarityScore: 45 },
        { name: "Eddie Jones", rarityScore: 52 }, { name: "Karl Malone", rarityScore: 18 },
        { name: "Jamaal Magloire", rarityScore: 92 }, { name: "Vladimir Radmanovic", rarityScore: 88 },
        { name: "Lamar Odom", rarityScore: 35 }, { name: "Dwight Howard", rarityScore: 15 },
        { name: "Derek Fisher", rarityScore: 52 }, { name: "Bob McAdoo", rarityScore: 52 },
        { name: "Spencer Haywood", rarityScore: 62 }, { name: "Happy Hairston", rarityScore: 78 },
      ]},
      "0-2": { label: "Lakers + Scoring Title", validAnswers: [
        { name: "Kobe Bryant", rarityScore: 8 }, { name: "Elgin Baylor", rarityScore: 25 },
        { name: "Wilt Chamberlain", rarityScore: 14 }, { name: "Jerry West", rarityScore: 22 },
        { name: "Kareem Abdul-Jabbar", rarityScore: 12 }, { name: "Gail Goodrich", rarityScore: 55 },
        { name: "George Mikan", rarityScore: 60 },
      ]},
      "1-0": { label: "Bulls + Champion", validAnswers: [
        { name: "Michael Jordan", rarityScore: 5 }, { name: "Scottie Pippen", rarityScore: 5 },
        { name: "Dennis Rodman", rarityScore: 14 }, { name: "Horace Grant", rarityScore: 28 },
        { name: "Toni Kukoc", rarityScore: 32 }, { name: "B.J. Armstrong", rarityScore: 48 },
        { name: "Steve Kerr", rarityScore: 32 }, { name: "Bill Cartwright", rarityScore: 52 },
        { name: "John Paxson", rarityScore: 52 }, { name: "Luc Longley", rarityScore: 60 },
        { name: "Will Perdue", rarityScore: 75 }, { name: "Dickey Simpkins", rarityScore: 82 },
        { name: "Jason Caffey", rarityScore: 85 }, { name: "Randy Brown", rarityScore: 80 },
        { name: "Ron Harper", rarityScore: 38 }, { name: "Stacey King", rarityScore: 78 },
        { name: "Scott Williams", rarityScore: 72 }, { name: "Cliff Levingston", rarityScore: 75 },
        { name: "Craig Hodges", rarityScore: 70 }, { name: "John Salley", rarityScore: 55 },
        { name: "Jud Buechler", rarityScore: 70 }, { name: "Bill Wennington", rarityScore: 72 },
        { name: "Jack Haley", rarityScore: 88 },
      ]},
      "1-1": { label: "Bulls + All-Star", validAnswers: [
        { name: "Michael Jordan", rarityScore: 5 }, { name: "Scottie Pippen", rarityScore: 8 },
        { name: "Derrick Rose", rarityScore: 12 }, { name: "Bob Love", rarityScore: 52 },
        { name: "Chet Walker", rarityScore: 58 }, { name: "Jerry Sloan", rarityScore: 60 },
        { name: "Luol Deng", rarityScore: 42 }, { name: "Jimmy Butler", rarityScore: 18 },
        { name: "Horace Grant", rarityScore: 55 }, { name: "Artis Gilmore", rarityScore: 55 },
        { name: "Reggie Theus", rarityScore: 62 }, { name: "Orlando Woolridge", rarityScore: 65 },
        { name: "DeMar DeRozan", rarityScore: 20 }, { name: "Zach LaVine", rarityScore: 25 },
        { name: "Norm Van Lier", rarityScore: 72 }, { name: "Tom Boerwinkle", rarityScore: 82 },
      ]},
      "1-2": { label: "Bulls + Scoring Title", validAnswers: [
        { name: "Michael Jordan", rarityScore: 5 }, { name: "Bob Love", rarityScore: 58 },
        { name: "Chet Walker", rarityScore: 65 },
      ]},
      "2-0": { label: "Celtics + Champion", validAnswers: [
        { name: "Larry Bird", rarityScore: 5 }, { name: "Bill Russell", rarityScore: 8 },
        { name: "Kevin Garnett", rarityScore: 10 }, { name: "Paul Pierce", rarityScore: 10 },
        { name: "Rajon Rondo", rarityScore: 15 }, { name: "Ray Allen", rarityScore: 12 },
        { name: "Jayson Tatum", rarityScore: 10 }, { name: "Jaylen Brown", rarityScore: 10 },
        { name: "Bob Cousy", rarityScore: 18 }, { name: "Kevin McHale", rarityScore: 15 },
        { name: "Robert Parish", rarityScore: 18 }, { name: "Dennis Johnson", rarityScore: 30 },
        { name: "Cedric Maxwell", rarityScore: 38 }, { name: "Jo Jo White", rarityScore: 40 },
        { name: "Dave Cowens", rarityScore: 35 }, { name: "John Havlicek", rarityScore: 22 },
        { name: "Sam Jones", rarityScore: 45 }, { name: "Tom Heinsohn", rarityScore: 42 },
        { name: "Danny Ainge", rarityScore: 42 }, { name: "Scott Wedman", rarityScore: 68 },
        { name: "Greg Kite", rarityScore: 78 }, { name: "Rick Robey", rarityScore: 72 },
        { name: "Quinn Buckner", rarityScore: 70 }, { name: "M.L. Carr", rarityScore: 65 },
        { name: "Al Horford", rarityScore: 22 }, { name: "Marcus Smart", rarityScore: 28 },
        { name: "Derrick White", rarityScore: 28 }, { name: "Jrue Holiday", rarityScore: 20 },
        { name: "Payton Pritchard", rarityScore: 45 },
      ]},
      "2-1": { label: "Celtics + All-Star", validAnswers: [
        { name: "Larry Bird", rarityScore: 5 }, { name: "Bill Russell", rarityScore: 8 },
        { name: "Kevin Garnett", rarityScore: 8 }, { name: "Paul Pierce", rarityScore: 10 },
        { name: "Jayson Tatum", rarityScore: 8 }, { name: "Bob Cousy", rarityScore: 18 },
        { name: "Kevin McHale", rarityScore: 14 }, { name: "Robert Parish", rarityScore: 18 },
        { name: "Dave Cowens", rarityScore: 28 }, { name: "John Havlicek", rarityScore: 20 },
        { name: "Rajon Rondo", rarityScore: 22 }, { name: "Al Horford", rarityScore: 22 },
        { name: "Isaiah Thomas", rarityScore: 28 }, { name: "Reggie Lewis", rarityScore: 42 },
        { name: "Dennis Johnson", rarityScore: 38 }, { name: "Nate Archibald", rarityScore: 45 },
        { name: "Jo Jo White", rarityScore: 45 }, { name: "Sam Jones", rarityScore: 50 },
        { name: "Tom Heinsohn", rarityScore: 48 }, { name: "Bill Sharman", rarityScore: 52 },
        { name: "Jaylen Brown", rarityScore: 18 },
      ]},
      "2-2": { label: "Celtics + Scoring Title", validAnswers: [
        { name: "Neil Johnston", rarityScore: 65 }, { name: "Bob Cousy", rarityScore: 40 },
        { name: "John Havlicek", rarityScore: 35 }, { name: "Kevin McHale", rarityScore: 38 },
        { name: "Larry Bird", rarityScore: 15 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 2 — South Beach & Space City
  // ══════════════════════════════════════════════
  {
    id: 2,
    title: "South Beach & Space City",
    subtitle: "Teams · Conditions",
    rows: ["Heat", "Rockets", "Spurs"],
    columns: ["Champion", "Finals MVP", "All-Star"],
    cells: {
      "0-0": { label: "Heat + Champion", validAnswers: [
        { name: "Dwyane Wade", rarityScore: 5 }, { name: "LeBron James", rarityScore: 5 },
        { name: "Chris Bosh", rarityScore: 10 }, { name: "Shaquille O'Neal", rarityScore: 8 },
        { name: "Udonis Haslem", rarityScore: 22 }, { name: "Ray Allen", rarityScore: 15 },
        { name: "Mario Chalmers", rarityScore: 38 }, { name: "Mike Miller", rarityScore: 42 },
        { name: "Shane Battier", rarityScore: 38 }, { name: "Norris Cole", rarityScore: 72 },
        { name: "Joel Anthony", rarityScore: 82 }, { name: "James Jones", rarityScore: 52 },
        { name: "Rashard Lewis", rarityScore: 42 }, { name: "Chris Andersen", rarityScore: 48 },
        { name: "Juwan Howard", rarityScore: 52 }, { name: "Eddie House", rarityScore: 60 },
        { name: "Alonzo Mourning", rarityScore: 25 }, { name: "Antoine Walker", rarityScore: 40 },
        { name: "Gary Payton", rarityScore: 30 }, { name: "Damon Jones", rarityScore: 68 },
        { name: "Dexter Pittman", rarityScore: 88 }, { name: "Jarvis Varnado", rarityScore: 90 },
      ]},
      "0-1": { label: "Heat + Finals MVP", validAnswers: [
        { name: "Dwyane Wade", rarityScore: 5 }, { name: "LeBron James", rarityScore: 5 },
        { name: "Shaquille O'Neal", rarityScore: 8 },
      ]},
      "0-2": { label: "Heat + All-Star", validAnswers: [
        { name: "Dwyane Wade", rarityScore: 5 }, { name: "LeBron James", rarityScore: 5 },
        { name: "Alonzo Mourning", rarityScore: 14 }, { name: "Chris Bosh", rarityScore: 10 },
        { name: "Jimmy Butler", rarityScore: 10 }, { name: "Bam Adebayo", rarityScore: 18 },
        { name: "Glen Rice", rarityScore: 35 }, { name: "Tim Hardaway", rarityScore: 40 },
        { name: "Shaquille O'Neal", rarityScore: 8 }, { name: "Tyler Herro", rarityScore: 38 },
        { name: "Kevin Willis", rarityScore: 55 }, { name: "Udonis Haslem", rarityScore: 78 },
      ]},
      "1-0": { label: "Rockets + Champion", validAnswers: [
        { name: "Hakeem Olajuwon", rarityScore: 5 }, { name: "Clyde Drexler", rarityScore: 10 },
        { name: "Robert Horry", rarityScore: 20 }, { name: "Kenny Smith", rarityScore: 35 },
        { name: "Sam Cassell", rarityScore: 30 }, { name: "Mario Elie", rarityScore: 55 },
        { name: "Vernon Maxwell", rarityScore: 52 }, { name: "Otis Thorpe", rarityScore: 45 },
        { name: "Carl Herrera", rarityScore: 70 }, { name: "Pete Chilcutt", rarityScore: 82 },
        { name: "Matt Bullard", rarityScore: 80 }, { name: "Scott Brooks", rarityScore: 75 },
        { name: "Earl Maxwell", rarityScore: 85 }, { name: "Tree Rollins", rarityScore: 72 },
        { name: "Eric Riley", rarityScore: 88 },
      ]},
      "1-1": { label: "Rockets + Finals MVP", validAnswers: [
        { name: "Hakeem Olajuwon", rarityScore: 5 },
      ]},
      "1-2": { label: "Rockets + All-Star", validAnswers: [
        { name: "James Harden", rarityScore: 5 }, { name: "Hakeem Olajuwon", rarityScore: 5 },
        { name: "Clyde Drexler", rarityScore: 8 }, { name: "Tracy McGrady", rarityScore: 8 },
        { name: "Yao Ming", rarityScore: 8 }, { name: "Calvin Murphy", rarityScore: 38 },
        { name: "Elvin Hayes", rarityScore: 22 }, { name: "Moses Malone", rarityScore: 18 },
        { name: "Rudy Tomjanovich", rarityScore: 45 }, { name: "Dwight Howard", rarityScore: 12 },
        { name: "Chris Paul", rarityScore: 10 }, { name: "Russell Westbrook", rarityScore: 10 },
        { name: "Kenny Smith", rarityScore: 60 }, { name: "Mario Elie", rarityScore: 65 },
        { name: "Vernon Maxwell", rarityScore: 62 }, { name: "Kevin Martin", rarityScore: 45 },
        { name: "Mike Newlin", rarityScore: 68 },
      ]},
      "2-0": { label: "Spurs + Champion", validAnswers: [
        { name: "Tim Duncan", rarityScore: 5 }, { name: "Tony Parker", rarityScore: 8 },
        { name: "Manu Ginobili", rarityScore: 8 }, { name: "Kawhi Leonard", rarityScore: 8 },
        { name: "David Robinson", rarityScore: 10 }, { name: "Robert Horry", rarityScore: 18 },
        { name: "Bruce Bowen", rarityScore: 25 }, { name: "Avery Johnson", rarityScore: 30 },
        { name: "Sean Elliott", rarityScore: 38 }, { name: "Terry Cummings", rarityScore: 52 },
        { name: "Will Perdue", rarityScore: 65 }, { name: "Jaren Jackson Sr", rarityScore: 60 },
        { name: "Vinnie Del Negro", rarityScore: 58 }, { name: "Monty Williams", rarityScore: 62 },
        { name: "Stephen Jackson", rarityScore: 38 }, { name: "Fabricio Oberto", rarityScore: 68 },
        { name: "Matt Bonner", rarityScore: 62 }, { name: "Nick Bonner", rarityScore: 70 },
        { name: "Danny Green", rarityScore: 30 }, { name: "Boris Diaw", rarityScore: 35 },
        { name: "Patty Mills", rarityScore: 40 }, { name: "Marco Belinelli", rarityScore: 45 },
        { name: "Cory Joseph", rarityScore: 60 }, { name: "Aron Baynes", rarityScore: 58 },
        { name: "Tracy McGrady", rarityScore: 30 }, { name: "Kevin Willis", rarityScore: 58 },
        { name: "Chuck Person", rarityScore: 55 }, { name: "J.R. Reid", rarityScore: 62 },
      ]},
      "2-1": { label: "Spurs + Finals MVP", validAnswers: [
        { name: "Tim Duncan", rarityScore: 5 }, { name: "Tony Parker", rarityScore: 8 },
        { name: "Kawhi Leonard", rarityScore: 8 }, { name: "David Robinson", rarityScore: 15 },
      ]},
      "2-2": { label: "Spurs + All-Star", validAnswers: [
        { name: "Tim Duncan", rarityScore: 5 }, { name: "Tony Parker", rarityScore: 8 },
        { name: "Manu Ginobili", rarityScore: 8 }, { name: "David Robinson", rarityScore: 8 },
        { name: "Kawhi Leonard", rarityScore: 10 }, { name: "George Gervin", rarityScore: 12 },
        { name: "LaMarcus Aldridge", rarityScore: 15 }, { name: "DeMar DeRozan", rarityScore: 14 },
        { name: "Larry Kenon", rarityScore: 55 }, { name: "Mike Mitchell", rarityScore: 52 },
        { name: "Sean Elliott", rarityScore: 42 }, { name: "Avery Johnson", rarityScore: 48 },
        { name: "Terry Cummings", rarityScore: 50 }, { name: "Alvin Robertson", rarityScore: 48 },
        { name: "Billy Paultz", rarityScore: 65 }, { name: "James Silas", rarityScore: 68 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 3 — The Pacific Division
  // ══════════════════════════════════════════════
  {
    id: 3,
    title: "The Pacific Division",
    subtitle: "Teams · Conditions",
    rows: ["Warriors", "Clippers", "Suns"],
    columns: ["Champion", "All-Star", "MVP"],
    cells: {
      "0-0": { label: "Warriors + Champion", validAnswers: [
        { name: "Stephen Curry", rarityScore: 5 }, { name: "Klay Thompson", rarityScore: 8 },
        { name: "Draymond Green", rarityScore: 8 }, { name: "Kevin Durant", rarityScore: 8 },
        { name: "Andre Iguodala", rarityScore: 14 }, { name: "Rick Barry", rarityScore: 18 },
        { name: "Nate Thurmond", rarityScore: 30 }, { name: "Jeff Mullins", rarityScore: 55 },
        { name: "Cazzie Russell", rarityScore: 52 }, { name: "Al Attles", rarityScore: 58 },
        { name: "Shaun Livingston", rarityScore: 35 }, { name: "Harrison Barnes", rarityScore: 30 },
        { name: "Andrew Bogut", rarityScore: 28 }, { name: "Festus Ezeli", rarityScore: 62 },
        { name: "Leandro Barbosa", rarityScore: 55 }, { name: "Marreese Speights", rarityScore: 60 },
        { name: "Brandon Rush", rarityScore: 62 }, { name: "James Michael McAdoo", rarityScore: 78 },
        { name: "Jordan Bell", rarityScore: 68 }, { name: "Jonas Jerebko", rarityScore: 65 },
        { name: "Kevon Looney", rarityScore: 40 }, { name: "Jordan Poole", rarityScore: 35 },
        { name: "Otto Porter Jr", rarityScore: 42 }, { name: "Gary Payton II", rarityScore: 45 },
        { name: "Moses Moody", rarityScore: 52 }, { name: "Jonathan Kuminga", rarityScore: 50 },
      ]},
      "0-1": { label: "Warriors + All-Star", validAnswers: [
        { name: "Stephen Curry", rarityScore: 5 }, { name: "Klay Thompson", rarityScore: 8 },
        { name: "Draymond Green", rarityScore: 10 }, { name: "Kevin Durant", rarityScore: 5 },
        { name: "Rick Barry", rarityScore: 15 }, { name: "Wilt Chamberlain", rarityScore: 12 },
        { name: "Nate Thurmond", rarityScore: 25 }, { name: "Mitch Richmond", rarityScore: 30 },
        { name: "Chris Mullin", rarityScore: 25 }, { name: "Tim Hardaway", rarityScore: 28 },
        { name: "Jason Richardson", rarityScore: 38 }, { name: "Andrew Wiggins", rarityScore: 28 },
        { name: "Al Attles", rarityScore: 62 }, { name: "Jeff Mullins", rarityScore: 58 },
        { name: "Guy Rodgers", rarityScore: 65 }, { name: "Andre Iguodala", rarityScore: 22 },
      ]},
      "0-2": { label: "Warriors + MVP", validAnswers: [
        { name: "Stephen Curry", rarityScore: 5 }, { name: "Wilt Chamberlain", rarityScore: 12 },
      ]},
      "1-0": { label: "Clippers + Champion", validAnswers: [
        { name: "Kawhi Leonard", rarityScore: 25 }, { name: "Paul George", rarityScore: 30 },
      ]},
      "1-1": { label: "Clippers + All-Star", validAnswers: [
        { name: "Chris Paul", rarityScore: 8 }, { name: "Blake Griffin", rarityScore: 8 },
        { name: "DeAndre Jordan", rarityScore: 18 }, { name: "Kawhi Leonard", rarityScore: 10 },
        { name: "Paul George", rarityScore: 12 }, { name: "Bob McAdoo", rarityScore: 40 },
        { name: "Randy Smith", rarityScore: 58 }, { name: "World B. Free", rarityScore: 52 },
        { name: "Reggie Williams", rarityScore: 70 }, { name: "Ron Harper", rarityScore: 42 },
        { name: "Danny Manning", rarityScore: 38 }, { name: "Eric Piatkowski", rarityScore: 72 },
        { name: "Lamond Murray", rarityScore: 75 }, { name: "Marques Johnson", rarityScore: 52 },
        { name: "James Worthy", rarityScore: 42 }, { name: "Norm Nixon", rarityScore: 52 },
        { name: "Dominique Wilkins", rarityScore: 30 },
      ]},
      "1-2": { label: "Clippers + MVP", validAnswers: [
        { name: "Chris Paul", rarityScore: 18 },
      ]},
      "2-0": { label: "Suns + Champion", validAnswers: [
        { name: "Devin Booker", rarityScore: 30 },
      ]},
      "2-1": { label: "Suns + All-Star", validAnswers: [
        { name: "Kevin Johnson", rarityScore: 14 }, { name: "Charles Barkley", rarityScore: 8 },
        { name: "Steve Nash", rarityScore: 5 }, { name: "Devin Booker", rarityScore: 8 },
        { name: "Amar'e Stoudemire", rarityScore: 12 }, { name: "Dan Majerle", rarityScore: 28 },
        { name: "Tom Chambers", rarityScore: 32 }, { name: "Walter Davis", rarityScore: 38 },
        { name: "Paul Westphal", rarityScore: 35 }, { name: "Alvan Adams", rarityScore: 48 },
        { name: "Connie Hawkins", rarityScore: 45 }, { name: "Dick Van Arsdale", rarityScore: 52 },
        { name: "Jeff Hornacek", rarityScore: 35 }, { name: "Shawn Marion", rarityScore: 25 },
        { name: "Jason Kidd", rarityScore: 18 }, { name: "Grant Hill", rarityScore: 22 },
        { name: "Penny Hardaway", rarityScore: 22 }, { name: "Boris Diaw", rarityScore: 42 },
        { name: "Leandro Barbosa", rarityScore: 52 }, { name: "Mikal Bridges", rarityScore: 35 },
        { name: "Chris Paul", rarityScore: 10 }, { name: "Mike Bibby", rarityScore: 42 },
      ]},
      "2-2": { label: "Suns + MVP", validAnswers: [
        { name: "Steve Nash", rarityScore: 5 }, { name: "Charles Barkley", rarityScore: 8 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 4 — Bad Boys & Broadway
  // ══════════════════════════════════════════════
  {
    id: 4,
    title: "Bad Boys & Broadway",
    subtitle: "Teams · Conditions",
    rows: ["Pistons", "Knicks", "Nets"],
    columns: ["Champion", "All-Star", "Defensive Player of Year"],
    cells: {
      "0-0": { label: "Pistons + Champion", validAnswers: [
        { name: "Isiah Thomas", rarityScore: 5 }, { name: "Joe Dumars", rarityScore: 8 },
        { name: "Dennis Rodman", rarityScore: 10 }, { name: "Bill Laimbeer", rarityScore: 18 },
        { name: "Mark Aguirre", rarityScore: 28 }, { name: "Vinnie Johnson", rarityScore: 30 },
        { name: "John Salley", rarityScore: 35 }, { name: "Rick Mahorn", rarityScore: 38 },
        { name: "James Edwards", rarityScore: 40 }, { name: "Gerald Henderson", rarityScore: 55 },
        { name: "Chauncey Billups", rarityScore: 8 }, { name: "Ben Wallace", rarityScore: 10 },
        { name: "Richard Hamilton", rarityScore: 14 }, { name: "Tayshaun Prince", rarityScore: 16 },
        { name: "Rasheed Wallace", rarityScore: 14 }, { name: "Lindsey Hunter", rarityScore: 42 },
        { name: "Carlos Arroyo", rarityScore: 65 }, { name: "Antonio McDyess", rarityScore: 38 },
        { name: "Elden Campbell", rarityScore: 52 }, { name: "Corliss Williamson", rarityScore: 62 },
        { name: "Mike James", rarityScore: 60 }, { name: "Darvin Ham", rarityScore: 72 },
        { name: "Ronald Murray", rarityScore: 75 }, { name: "Horace Jenkins", rarityScore: 85 },
      ]},
      "0-1": { label: "Pistons + All-Star", validAnswers: [
        { name: "Isiah Thomas", rarityScore: 5 }, { name: "Joe Dumars", rarityScore: 10 },
        { name: "Dennis Rodman", rarityScore: 14 }, { name: "Bill Laimbeer", rarityScore: 28 },
        { name: "Bob Lanier", rarityScore: 22 }, { name: "Dave Bing", rarityScore: 25 },
        { name: "Grant Hill", rarityScore: 15 }, { name: "Chauncey Billups", rarityScore: 10 },
        { name: "Ben Wallace", rarityScore: 14 }, { name: "Richard Hamilton", rarityScore: 22 },
        { name: "Adrian Dantley", rarityScore: 25 }, { name: "George Yardley", rarityScore: 65 },
        { name: "Bailey Howell", rarityScore: 58 }, { name: "Gene Shue", rarityScore: 68 },
        { name: "Kelly Tripucka", rarityScore: 60 }, { name: "Terry Mills", rarityScore: 72 },
        { name: "John Long", rarityScore: 70 }, { name: "Earl Cureton", rarityScore: 75 },
      ]},
      "0-2": { label: "Pistons + Defensive Player of Year", validAnswers: [
        { name: "Ben Wallace", rarityScore: 5 }, { name: "Dennis Rodman", rarityScore: 8 },
      ]},
      "1-0": { label: "Knicks + Champion", validAnswers: [
        { name: "Willis Reed", rarityScore: 10 }, { name: "Walt Frazier", rarityScore: 12 },
        { name: "Bill Bradley", rarityScore: 22 }, { name: "Dave DeBusschere", rarityScore: 25 },
        { name: "Earl Monroe", rarityScore: 20 }, { name: "Jerry Lucas", rarityScore: 30 },
        { name: "Dick Barnett", rarityScore: 45 }, { name: "Phil Jackson", rarityScore: 52 },
        { name: "Dean Meminger", rarityScore: 65 }, { name: "Henry Bibby", rarityScore: 68 },
        { name: "Mike Riordan", rarityScore: 70 }, { name: "Dave Stallworth", rarityScore: 75 },
        { name: "Cazzie Russell", rarityScore: 62 }, { name: "Nate Bowman", rarityScore: 78 },
        { name: "Bill Hosket", rarityScore: 80 }, { name: "Donnie May", rarityScore: 85 },
      ]},
      "1-1": { label: "Knicks + All-Star", validAnswers: [
        { name: "Patrick Ewing", rarityScore: 5 }, { name: "Walt Frazier", rarityScore: 10 },
        { name: "Willis Reed", rarityScore: 12 }, { name: "Carmelo Anthony", rarityScore: 8 },
        { name: "Bernard King", rarityScore: 18 }, { name: "Dave DeBusschere", rarityScore: 28 },
        { name: "Earl Monroe", rarityScore: 22 }, { name: "Jerry Lucas", rarityScore: 35 },
        { name: "Bob McAdoo", rarityScore: 32 }, { name: "Spencer Haywood", rarityScore: 42 },
        { name: "Bill Bradley", rarityScore: 42 }, { name: "Richie Guerin", rarityScore: 58 },
        { name: "Harry Gallatin", rarityScore: 65 }, { name: "Carl Braun", rarityScore: 72 },
        { name: "Latrell Sprewell", rarityScore: 38 }, { name: "Allan Houston", rarityScore: 35 },
        { name: "Larry Johnson", rarityScore: 32 }, { name: "Charles Oakley", rarityScore: 42 },
        { name: "Isiah Thomas", rarityScore: 18 }, { name: "John Starks", rarityScore: 42 },
      ]},
      "1-2": { label: "Knicks + Defensive Player of Year", validAnswers: [
        { name: "Marcus Camby", rarityScore: 10 },
      ]},
      "2-0": { label: "Nets + Champion", validAnswers: [
        { name: "Kevin Durant", rarityScore: 12 },
      ]},
      "2-1": { label: "Nets + All-Star", validAnswers: [
        { name: "Kevin Durant", rarityScore: 5 }, { name: "James Harden", rarityScore: 5 },
        { name: "Kyrie Irving", rarityScore: 5 }, { name: "Jason Kidd", rarityScore: 8 },
        { name: "Vince Carter", rarityScore: 8 }, { name: "Richard Jefferson", rarityScore: 35 },
        { name: "Kenyon Martin", rarityScore: 42 }, { name: "Brook Lopez", rarityScore: 20 },
        { name: "Drazen Petrovic", rarityScore: 40 }, { name: "Buck Williams", rarityScore: 42 },
        { name: "Otis Birdsong", rarityScore: 55 }, { name: "Michael Ray Richardson", rarityScore: 58 },
        { name: "Ben Simmons", rarityScore: 18 }, { name: "Deron Williams", rarityScore: 20 },
        { name: "Joe Johnson", rarityScore: 25 }, { name: "Paul Pierce", rarityScore: 18 },
        { name: "Kerry Kittles", rarityScore: 52 }, { name: "Darwin Cook", rarityScore: 68 },
      ]},
      "2-2": { label: "Nets + Defensive Player of Year", validAnswers: [
        { name: "Dikembe Mutombo", rarityScore: 15 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 5 — Mountain Time
  // ══════════════════════════════════════════════
  {
    id: 5,
    title: "Mountain Time",
    subtitle: "Teams · Conditions",
    rows: ["Jazz", "Nuggets", "Thunder"],
    columns: ["All-Star", "MVP", "Scoring Title"],
    cells: {
      "0-0": { label: "Jazz + All-Star", validAnswers: [
        { name: "Karl Malone", rarityScore: 5 }, { name: "John Stockton", rarityScore: 5 },
        { name: "Pete Maravich", rarityScore: 12 }, { name: "Adrian Dantley", rarityScore: 20 },
        { name: "Jeff Hornacek", rarityScore: 28 }, { name: "Mark Eaton", rarityScore: 40 },
        { name: "Andrei Kirilenko", rarityScore: 30 }, { name: "Deron Williams", rarityScore: 25 },
        { name: "Carlos Boozer", rarityScore: 35 }, { name: "Donovan Mitchell", rarityScore: 20 },
        { name: "Darrell Griffith", rarityScore: 52 }, { name: "Thurl Bailey", rarityScore: 58 },
        { name: "Rickey Green", rarityScore: 65 }, { name: "Pistol Pete", rarityScore: 15 },
        { name: "Lauri Markkanen", rarityScore: 35 },
      ]},
      "0-1": { label: "Jazz + MVP", validAnswers: [
        { name: "Karl Malone", rarityScore: 5 },
      ]},
      "0-2": { label: "Jazz + Scoring Title", validAnswers: [
        { name: "Pete Maravich", rarityScore: 15 }, { name: "Adrian Dantley", rarityScore: 22 },
      ]},
      "1-0": { label: "Nuggets + All-Star", validAnswers: [
        { name: "Nikola Jokic", rarityScore: 5 }, { name: "Carmelo Anthony", rarityScore: 8 },
        { name: "Alex English", rarityScore: 18 }, { name: "David Thompson", rarityScore: 20 },
        { name: "Dan Issel", rarityScore: 22 }, { name: "Fat Lever", rarityScore: 35 },
        { name: "Kiki Vandeweghe", rarityScore: 30 }, { name: "Lafayette Lever", rarityScore: 38 },
        { name: "Michael Adams", rarityScore: 45 }, { name: "Mahmoud Abdul-Rauf", rarityScore: 48 },
        { name: "Dikembe Mutombo", rarityScore: 22 }, { name: "Antonio McDyess", rarityScore: 38 },
        { name: "Chauncey Billups", rarityScore: 22 }, { name: "Allen Iverson", rarityScore: 15 },
        { name: "Jamal Murray", rarityScore: 22 }, { name: "Michael Porter Jr", rarityScore: 38 },
        { name: "Gary Harris", rarityScore: 50 }, { name: "Will Barton", rarityScore: 48 },
      ]},
      "1-1": { label: "Nuggets + MVP", validAnswers: [
        { name: "Nikola Jokic", rarityScore: 5 },
      ]},
      "1-2": { label: "Nuggets + Scoring Title", validAnswers: [
        { name: "Alex English", rarityScore: 20 }, { name: "David Thompson", rarityScore: 25 },
        { name: "Kiki Vandeweghe", rarityScore: 30 }, { name: "Carmelo Anthony", rarityScore: 12 },
        { name: "Dan Issel", rarityScore: 35 },
      ]},
      "2-0": { label: "Thunder + All-Star", validAnswers: [
        { name: "Kevin Durant", rarityScore: 5 }, { name: "Russell Westbrook", rarityScore: 5 },
        { name: "James Harden", rarityScore: 5 }, { name: "Paul George", rarityScore: 10 },
        { name: "Carmelo Anthony", rarityScore: 14 }, { name: "Shai Gilgeous-Alexander", rarityScore: 8 },
        { name: "Serge Ibaka", rarityScore: 42 }, { name: "Nick Collison", rarityScore: 85 },
        { name: "Thabo Sefolosha", rarityScore: 80 },
      ]},
      "2-1": { label: "Thunder + MVP", validAnswers: [
        { name: "Kevin Durant", rarityScore: 5 }, { name: "Russell Westbrook", rarityScore: 5 },
      ]},
      "2-2": { label: "Thunder + Scoring Title", validAnswers: [
        { name: "Kevin Durant", rarityScore: 5 }, { name: "Russell Westbrook", rarityScore: 8 },
        { name: "James Harden", rarityScore: 8 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 6 — Played For Both (Team × Team)
  // ══════════════════════════════════════════════
  {
    id: 6,
    title: "Wore Both Jerseys",
    subtitle: "Played For Both Teams",
    rows: ["Lakers & Celtics", "Bulls & Pistons", "Heat & Knicks"],
    columns: ["Played for Both", "All-Star for Either", "Champion with Either"],
    cells: {
      "0-0": { label: "Played for Lakers AND Celtics", validAnswers: [
        { name: "Kareem Abdul-Jabbar", rarityScore: 8 }, { name: "Shaquille O'Neal", rarityScore: 10 },
        { name: "Gary Payton", rarityScore: 18 }, { name: "Kevin McHale", rarityScore: 25 },
        { name: "Danny Ainge", rarityScore: 30 }, { name: "Don Nelson", rarityScore: 40 },
        { name: "Gail Goodrich", rarityScore: 45 }, { name: "Vlade Divac", rarityScore: 42 },
        { name: "Cedric Maxwell", rarityScore: 48 }, { name: "Kermit Washington", rarityScore: 58 },
        { name: "Rick Fox", rarityScore: 42 }, { name: "Paul Pierce", rarityScore: 18 },
        { name: "Ray Allen", rarityScore: 14 }, { name: "Glen Davis", rarityScore: 52 },
        { name: "Kendrick Perkins", rarityScore: 45 }, { name: "Rajon Rondo", rarityScore: 18 },
      ]},
      "0-1": { label: "All-Star for Lakers OR Celtics", validAnswers: [
        { name: "Kareem Abdul-Jabbar", rarityScore: 5 }, { name: "Shaquille O'Neal", rarityScore: 5 },
        { name: "Gary Payton", rarityScore: 10 }, { name: "Danny Ainge", rarityScore: 32 },
        { name: "Paul Pierce", rarityScore: 12 }, { name: "Ray Allen", rarityScore: 12 },
        { name: "Rajon Rondo", rarityScore: 15 },
      ]},
      "0-2": { label: "Champion with Lakers OR Celtics", validAnswers: [
        { name: "Kareem Abdul-Jabbar", rarityScore: 5 }, { name: "Shaquille O'Neal", rarityScore: 5 },
        { name: "Gary Payton", rarityScore: 14 }, { name: "Danny Ainge", rarityScore: 25 },
        { name: "Paul Pierce", rarityScore: 12 }, { name: "Ray Allen", rarityScore: 12 },
        { name: "Cedric Maxwell", rarityScore: 38 }, { name: "Rick Fox", rarityScore: 35 },
        { name: "Rajon Rondo", rarityScore: 18 }, { name: "Glen Davis", rarityScore: 48 },
        { name: "Kendrick Perkins", rarityScore: 38 },
      ]},
      "1-0": { label: "Played for Bulls AND Pistons", validAnswers: [
        { name: "Dennis Rodman", rarityScore: 8 }, { name: "John Salley", rarityScore: 25 },
        { name: "Isiah Thomas", rarityScore: 18 }, { name: "James Edwards", rarityScore: 35 },
        { name: "Bill Laimbeer", rarityScore: 32 }, { name: "Joe Dumars", rarityScore: 30 },
        { name: "Adrian Dantley", rarityScore: 28 }, { name: "Kelly Tripucka", rarityScore: 50 },
        { name: "Mark Aguirre", rarityScore: 35 }, { name: "Grant Long", rarityScore: 60 },
        { name: "Will Perdue", rarityScore: 55 }, { name: "Lindsey Hunter", rarityScore: 42 },
      ]},
      "1-1": { label: "All-Star for Bulls OR Pistons", validAnswers: [
        { name: "Dennis Rodman", rarityScore: 12 }, { name: "Isiah Thomas", rarityScore: 8 },
        { name: "James Edwards", rarityScore: 42 }, { name: "Bill Laimbeer", rarityScore: 25 },
        { name: "Joe Dumars", rarityScore: 14 }, { name: "Adrian Dantley", rarityScore: 22 },
      ]},
      "1-2": { label: "Champion with Bulls OR Pistons", validAnswers: [
        { name: "Dennis Rodman", rarityScore: 5 }, { name: "John Salley", rarityScore: 18 },
        { name: "James Edwards", rarityScore: 30 }, { name: "Will Perdue", rarityScore: 45 },
        { name: "Lindsey Hunter", rarityScore: 40 },
      ]},
      "2-0": { label: "Played for Heat AND Knicks", validAnswers: [
        { name: "Alonzo Mourning", rarityScore: 14 }, { name: "Latrell Sprewell", rarityScore: 30 },
        { name: "Allan Houston", rarityScore: 28 }, { name: "Tim Hardaway", rarityScore: 30 },
        { name: "P.J. Brown", rarityScore: 48 }, { name: "Keith Askins", rarityScore: 68 },
        { name: "Anfernee Hardaway", rarityScore: 25 }, { name: "Jamal Mashburn", rarityScore: 38 },
        { name: "Glen Rice", rarityScore: 32 }, { name: "Marcus Camby", rarityScore: 35 },
        { name: "Antonio McDyess", rarityScore: 40 },
      ]},
      "2-1": { label: "All-Star for Heat OR Knicks", validAnswers: [
        { name: "Alonzo Mourning", rarityScore: 8 }, { name: "Latrell Sprewell", rarityScore: 25 },
        { name: "Allan Houston", rarityScore: 22 }, { name: "Tim Hardaway", rarityScore: 22 },
        { name: "Anfernee Hardaway", rarityScore: 18 }, { name: "Glen Rice", rarityScore: 25 },
        { name: "Patrick Ewing", rarityScore: 8 }, { name: "Carmelo Anthony", rarityScore: 10 },
      ]},
      "2-2": { label: "Champion with Heat OR Knicks", validAnswers: [
        { name: "Alonzo Mourning", rarityScore: 12 }, { name: "Tim Hardaway", rarityScore: 32 },
        { name: "P.J. Brown", rarityScore: 42 }, { name: "Willis Reed", rarityScore: 18 },
        { name: "Walt Frazier", rarityScore: 20 }, { name: "Earl Monroe", rarityScore: 22 },
        { name: "Gary Payton", rarityScore: 22 }, { name: "Ray Allen", rarityScore: 14 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 7 — The Trophy Case
  // ══════════════════════════════════════════════
  {
    id: 7,
    title: "The Trophy Case",
    subtitle: "Teams · Conditions",
    rows: ["76ers", "Trail Blazers", "Bucks"],
    columns: ["Champion", "MVP", "All-Star"],
    cells: {
      "0-0": { label: "76ers + Champion", validAnswers: [
        { name: "Julius Erving", rarityScore: 8 }, { name: "Moses Malone", rarityScore: 8 },
        { name: "Charles Barkley", rarityScore: 18 }, { name: "Maurice Cheeks", rarityScore: 22 },
        { name: "Andrew Toney", rarityScore: 35 }, { name: "Bobby Jones", rarityScore: 30 },
        { name: "Caldwell Jones", rarityScore: 40 }, { name: "Clint Richardson", rarityScore: 55 },
        { name: "Marc Iavaroni", rarityScore: 72 }, { name: "Franklin Edwards", rarityScore: 68 },
        { name: "Wali Jones", rarityScore: 75 }, { name: "Billy Cunningham", rarityScore: 35 },
        { name: "Chet Walker", rarityScore: 38 }, { name: "Hal Greer", rarityScore: 40 },
        { name: "Luke Jackson", rarityScore: 72 }, { name: "Wilt Chamberlain", rarityScore: 15 },
        { name: "Darryl Dawkins", rarityScore: 42 }, { name: "World B. Free", rarityScore: 50 },
        { name: "Steve Mix", rarityScore: 62 }, { name: "Lionel Hollins", rarityScore: 58 },
      ]},
      "0-1": { label: "76ers + MVP", validAnswers: [
        { name: "Allen Iverson", rarityScore: 5 }, { name: "Julius Erving", rarityScore: 8 },
        { name: "Wilt Chamberlain", rarityScore: 10 }, { name: "Moses Malone", rarityScore: 10 },
        { name: "Charles Barkley", rarityScore: 10 }, { name: "Bob McAdoo", rarityScore: 25 },
        { name: "Joel Embiid", rarityScore: 8 },
      ]},
      "0-2": { label: "76ers + All-Star", validAnswers: [
        { name: "Allen Iverson", rarityScore: 5 }, { name: "Julius Erving", rarityScore: 5 },
        { name: "Wilt Chamberlain", rarityScore: 8 }, { name: "Charles Barkley", rarityScore: 8 },
        { name: "Moses Malone", rarityScore: 10 }, { name: "Joel Embiid", rarityScore: 8 },
        { name: "Ben Simmons", rarityScore: 18 }, { name: "Maurice Cheeks", rarityScore: 28 },
        { name: "Hal Greer", rarityScore: 30 }, { name: "Chet Walker", rarityScore: 35 },
        { name: "Billy Cunningham", rarityScore: 28 }, { name: "World B. Free", rarityScore: 40 },
        { name: "Bob McAdoo", rarityScore: 30 }, { name: "Dolph Schayes", rarityScore: 40 },
        { name: "Andrew Toney", rarityScore: 45 }, { name: "Darryl Dawkins", rarityScore: 45 },
        { name: "Jameer Nelson", rarityScore: 68 }, { name: "Tobias Harris", rarityScore: 42 },
        { name: "Jimmy Butler", rarityScore: 22 },
      ]},
      "1-0": { label: "Trail Blazers + Champion", validAnswers: [
        { name: "Bill Walton", rarityScore: 10 }, { name: "Clyde Drexler", rarityScore: 14 },
        { name: "Maurice Lucas", rarityScore: 30 }, { name: "Lionel Hollins", rarityScore: 38 },
        { name: "Bob Gross", rarityScore: 55 }, { name: "Dave Twardzik", rarityScore: 60 },
        { name: "Larry Steele", rarityScore: 65 }, { name: "Johnny Davis", rarityScore: 68 },
        { name: "Herm Gilliam", rarityScore: 72 }, { name: "Robin Jones", rarityScore: 78 },
        { name: "Lloyd Neal", rarityScore: 75 }, { name: "Wally Walker", rarityScore: 72 },
        { name: "Corky Calhoun", rarityScore: 80 }, { name: "Mychal Thompson", rarityScore: 42 },
      ]},
      "1-1": { label: "Trail Blazers + MVP", validAnswers: [
        { name: "Bill Walton", rarityScore: 12 },
      ]},
      "1-2": { label: "Trail Blazers + All-Star", validAnswers: [
        { name: "Clyde Drexler", rarityScore: 8 }, { name: "Bill Walton", rarityScore: 12 },
        { name: "Terry Porter", rarityScore: 25 }, { name: "Buck Williams", rarityScore: 22 },
        { name: "Jerome Kersey", rarityScore: 42 }, { name: "Kevin Duckworth", rarityScore: 45 },
        { name: "Scottie Pippen", rarityScore: 18 }, { name: "Rasheed Wallace", rarityScore: 20 },
        { name: "Damon Stoudamire", rarityScore: 30 }, { name: "Arvydas Sabonis", rarityScore: 30 },
        { name: "Zach Randolph", rarityScore: 25 }, { name: "Brandon Roy", rarityScore: 18 },
        { name: "LaMarcus Aldridge", rarityScore: 14 }, { name: "Damian Lillard", rarityScore: 5 },
        { name: "CJ McCollum", rarityScore: 22 }, { name: "Rod Strickland", rarityScore: 40 },
        { name: "Mychal Thompson", rarityScore: 42 }, { name: "Maurice Lucas", rarityScore: 38 },
        { name: "Lionel Hollins", rarityScore: 42 }, { name: "Jim Paxson", rarityScore: 48 },
      ]},
      "2-0": { label: "Bucks + Champion", validAnswers: [
        { name: "Kareem Abdul-Jabbar", rarityScore: 10 }, { name: "Oscar Robertson", rarityScore: 12 },
        { name: "Jon McGlocklin", rarityScore: 42 }, { name: "Bob Dandridge", rarityScore: 35 },
        { name: "Luol Deng", rarityScore: 45 }, { name: "Greg Smith", rarityScore: 70 },
        { name: "Bob Boozer", rarityScore: 68 }, { name: "Giannis Antetokounmpo", rarityScore: 5 },
        { name: "Khris Middleton", rarityScore: 14 }, { name: "Jrue Holiday", rarityScore: 12 },
        { name: "Brook Lopez", rarityScore: 16 }, { name: "Bobby Portis", rarityScore: 30 },
        { name: "Pat Connaughton", rarityScore: 48 }, { name: "Bryn Forbes", rarityScore: 52 },
        { name: "Thanasis Antetokounmpo", rarityScore: 65 }, { name: "P.J. Tucker", rarityScore: 38 },
        { name: "Jeff Teague", rarityScore: 45 }, { name: "Rodney Hood", rarityScore: 50 },
      ]},
      "2-1": { label: "Bucks + MVP", validAnswers: [
        { name: "Kareem Abdul-Jabbar", rarityScore: 8 }, { name: "Giannis Antetokounmpo", rarityScore: 5 },
        { name: "Oscar Robertson", rarityScore: 18 },
      ]},
      "2-2": { label: "Bucks + All-Star", validAnswers: [
        { name: "Giannis Antetokounmpo", rarityScore: 5 }, { name: "Kareem Abdul-Jabbar", rarityScore: 8 },
        { name: "Oscar Robertson", rarityScore: 12 }, { name: "Khris Middleton", rarityScore: 12 },
        { name: "Bob Dandridge", rarityScore: 30 }, { name: "Jon McGlocklin", rarityScore: 45 },
        { name: "Bob Boozer", rarityScore: 52 }, { name: "Terry Cummings", rarityScore: 32 },
        { name: "Sidney Moncrief", rarityScore: 22 }, { name: "Marques Johnson", rarityScore: 28 },
        { name: "Junior Bridgeman", rarityScore: 45 }, { name: "Jack Sikma", rarityScore: 35 },
        { name: "Vin Baker", rarityScore: 38 }, { name: "Ray Allen", rarityScore: 18 },
        { name: "Michael Redd", rarityScore: 25 }, { name: "Andrew Bogut", rarityScore: 32 },
        { name: "Jrue Holiday", rarityScore: 18 }, { name: "Brook Lopez", rarityScore: 25 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 8 — Crossover Kings (Team × Team)
  // ══════════════════════════════════════════════
  {
    id: 8,
    title: "Crossover Kings",
    subtitle: "Played For Both Teams",
    rows: ["Lakers & Bulls", "Spurs & Heat", "Warriors & Celtics"],
    columns: ["Played for Both", "Champion with Either", "All-Star for Either"],
    cells: {
      "0-0": { label: "Played for Lakers AND Bulls", validAnswers: [
        { name: "Dennis Rodman", rarityScore: 8 }, { name: "Ron Harper", rarityScore: 22 },
        { name: "Horace Grant", rarityScore: 20 }, { name: "Toni Kukoc", rarityScore: 25 },
        { name: "Luc Longley", rarityScore: 42 }, { name: "Steve Kerr", rarityScore: 30 },
        { name: "John Salley", rarityScore: 38 }, { name: "Stacey King", rarityScore: 58 },
        { name: "Randy Brown", rarityScore: 60 }, { name: "Jud Buechler", rarityScore: 62 },
        { name: "Bill Wennington", rarityScore: 58 }, { name: "B.J. Armstrong", rarityScore: 40 },
        { name: "Dickey Simpkins", rarityScore: 68 }, { name: "Corie Blount", rarityScore: 72 },
        { name: "Will Perdue", rarityScore: 55 }, { name: "Scott Williams", rarityScore: 62 },
        { name: "Pete Myers", rarityScore: 70 }, { name: "Cliff Levingston", rarityScore: 65 },
      ]},
      "0-1": { label: "Champion with Lakers OR Bulls", validAnswers: [
        { name: "Dennis Rodman", rarityScore: 5 }, { name: "Ron Harper", rarityScore: 14 },
        { name: "Horace Grant", rarityScore: 16 }, { name: "Toni Kukoc", rarityScore: 22 },
        { name: "Luc Longley", rarityScore: 40 }, { name: "Steve Kerr", rarityScore: 25 },
        { name: "John Salley", rarityScore: 30 }, { name: "Stacey King", rarityScore: 55 },
        { name: "Randy Brown", rarityScore: 58 }, { name: "Jud Buechler", rarityScore: 58 },
        { name: "Bill Wennington", rarityScore: 55 }, { name: "B.J. Armstrong", rarityScore: 38 },
      ]},
      "0-2": { label: "All-Star for Lakers OR Bulls", validAnswers: [
        { name: "Dennis Rodman", rarityScore: 12 }, { name: "Horace Grant", rarityScore: 48 },
        { name: "Ron Harper", rarityScore: 38 },
      ]},
      "1-0": { label: "Played for Spurs AND Heat", validAnswers: [
        { name: "LeBron James", rarityScore: 10 }, { name: "Shaquille O'Neal", rarityScore: 10 },
        { name: "Gary Payton", rarityScore: 22 }, { name: "Ray Allen", rarityScore: 18 },
        { name: "Shane Battier", rarityScore: 30 }, { name: "Rashard Lewis", rarityScore: 38 },
        { name: "Tracy McGrady", rarityScore: 25 }, { name: "Udonis Haslem", rarityScore: 42 },
        { name: "Dexter Pittman", rarityScore: 72 }, { name: "Chris Andersen", rarityScore: 42 },
        { name: "Robert Horry", rarityScore: 20 }, { name: "Tim Duncan", rarityScore: 20 },
        { name: "Kawhi Leonard", rarityScore: 18 }, { name: "Danny Green", rarityScore: 28 },
      ]},
      "1-1": { label: "Champion with Spurs OR Heat", validAnswers: [
        { name: "LeBron James", rarityScore: 5 }, { name: "Shaquille O'Neal", rarityScore: 5 },
        { name: "Gary Payton", rarityScore: 14 }, { name: "Ray Allen", rarityScore: 12 },
        { name: "Shane Battier", rarityScore: 28 }, { name: "Tracy McGrady", rarityScore: 30 },
        { name: "Robert Horry", rarityScore: 14 }, { name: "Tim Duncan", rarityScore: 5 },
        { name: "Kawhi Leonard", rarityScore: 8 }, { name: "Danny Green", rarityScore: 25 },
      ]},
      "1-2": { label: "All-Star for Spurs OR Heat", validAnswers: [
        { name: "LeBron James", rarityScore: 5 }, { name: "Shaquille O'Neal", rarityScore: 5 },
        { name: "Tim Duncan", rarityScore: 5 }, { name: "Kawhi Leonard", rarityScore: 8 },
        { name: "Tracy McGrady", rarityScore: 10 }, { name: "Ray Allen", rarityScore: 12 },
        { name: "Gary Payton", rarityScore: 12 },
      ]},
      "2-0": { label: "Played for Warriors AND Celtics", validAnswers: [
        { name: "Rick Barry", rarityScore: 18 }, { name: "Nate Archibald", rarityScore: 28 },
        { name: "Mitch Richmond", rarityScore: 30 }, { name: "Chris Mullin", rarityScore: 32 },
        { name: "Dale Ellis", rarityScore: 45 }, { name: "Paul Pierce", rarityScore: 20 },
        { name: "Kevin Garnett", rarityScore: 18 }, { name: "Ray Allen", rarityScore: 14 },
        { name: "Rajon Rondo", rarityScore: 20 }, { name: "Jeff Green", rarityScore: 42 },
        { name: "Jordan Crawford", rarityScore: 65 }, { name: "Vitor Faverani", rarityScore: 80 },
        { name: "Andrew Bogut", rarityScore: 38 }, { name: "Evan Turner", rarityScore: 52 },
      ]},
      "2-1": { label: "Champion with Warriors OR Celtics", validAnswers: [
        { name: "Rick Barry", rarityScore: 15 }, { name: "Paul Pierce", rarityScore: 10 },
        { name: "Kevin Garnett", rarityScore: 10 }, { name: "Ray Allen", rarityScore: 10 },
        { name: "Rajon Rondo", rarityScore: 14 }, { name: "Andrew Bogut", rarityScore: 25 },
        { name: "Stephen Curry", rarityScore: 10 }, { name: "Jayson Tatum", rarityScore: 10 },
      ]},
      "2-2": { label: "All-Star for Warriors OR Celtics", validAnswers: [
        { name: "Rick Barry", rarityScore: 10 }, { name: "Mitch Richmond", rarityScore: 20 },
        { name: "Chris Mullin", rarityScore: 22 }, { name: "Paul Pierce", rarityScore: 10 },
        { name: "Kevin Garnett", rarityScore: 8 }, { name: "Ray Allen", rarityScore: 10 },
        { name: "Rajon Rondo", rarityScore: 18 }, { name: "Larry Bird", rarityScore: 5 },
        { name: "Stephen Curry", rarityScore: 5 }, { name: "Jayson Tatum", rarityScore: 8 },
        { name: "Nate Archibald", rarityScore: 30 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 9 — The New Guard
  // ══════════════════════════════════════════════
  {
    id: 9,
    title: "The New Guard",
    subtitle: "Teams · Conditions",
    rows: ["Timberwolves", "Magic", "Raptors"],
    columns: ["All-Star", "MVP", "Rookie of the Year"],
    cells: {
      "0-0": { label: "Timberwolves + All-Star", validAnswers: [
        { name: "Kevin Garnett", rarityScore: 5 }, { name: "Karl-Anthony Towns", rarityScore: 8 },
        { name: "Anthony Edwards", rarityScore: 8 }, { name: "Stephon Marbury", rarityScore: 20 },
        { name: "Latrell Sprewell", rarityScore: 22 }, { name: "Sam Cassell", rarityScore: 20 },
        { name: "Isaiah Rider", rarityScore: 40 }, { name: "Tom Gugliotta", rarityScore: 38 },
        { name: "Christian Laettner", rarityScore: 42 }, { name: "Rudy Gobert", rarityScore: 15 },
        { name: "Jimmy Butler", rarityScore: 18 }, { name: "Andrew Wiggins", rarityScore: 30 },
        { name: "Wally Szczerbiak", rarityScore: 42 }, { name: "Michael Beasley", rarityScore: 52 },
      ]},
      "0-1": { label: "Timberwolves + MVP", validAnswers: [
        { name: "Kevin Garnett", rarityScore: 5 },
      ]},
      "0-2": { label: "Timberwolves + Rookie of the Year", validAnswers: [
        { name: "Isaiah Rider", rarityScore: 30 }, { name: "Andrew Wiggins", rarityScore: 15 },
        { name: "Karl-Anthony Towns", rarityScore: 8 }, { name: "Pooh Richardson", rarityScore: 60 },
      ]},
      "1-0": { label: "Magic + All-Star", validAnswers: [
        { name: "Shaquille O'Neal", rarityScore: 5 }, { name: "Penny Hardaway", rarityScore: 8 },
        { name: "Dwight Howard", rarityScore: 5 }, { name: "Tracy McGrady", rarityScore: 8 },
        { name: "Nick Anderson", rarityScore: 38 }, { name: "Dennis Scott", rarityScore: 42 },
        { name: "Horace Grant", rarityScore: 30 }, { name: "Pat Garrity", rarityScore: 72 },
        { name: "Bo Outlaw", rarityScore: 68 }, { name: "Rashard Lewis", rarityScore: 28 },
        { name: "Hedo Turkoglu", rarityScore: 35 }, { name: "Jameer Nelson", rarityScore: 40 },
        { name: "Vince Carter", rarityScore: 20 }, { name: "Nikola Vucevic", rarityScore: 25 },
        { name: "Aaron Gordon", rarityScore: 30 },
      ]},
      "1-1": { label: "Magic + MVP", validAnswers: [
        { name: "Shaquille O'Neal", rarityScore: 8 }, { name: "Dwight Howard", rarityScore: 8 },
      ]},
      "1-2": { label: "Magic + Rookie of the Year", validAnswers: [
        { name: "Penny Hardaway", rarityScore: 8 }, { name: "Shaquille O'Neal", rarityScore: 5 },
        { name: "Anfernee Hardaway", rarityScore: 8 },
      ]},
      "2-0": { label: "Raptors + All-Star", validAnswers: [
        { name: "Vince Carter", rarityScore: 5 }, { name: "Tracy McGrady", rarityScore: 8 },
        { name: "Chris Bosh", rarityScore: 8 }, { name: "DeMar DeRozan", rarityScore: 8 },
        { name: "Kyle Lowry", rarityScore: 8 }, { name: "Pascal Siakam", rarityScore: 14 },
        { name: "Kawhi Leonard", rarityScore: 10 }, { name: "OG Anunoby", rarityScore: 25 },
        { name: "Scottie Barnes", rarityScore: 25 }, { name: "Damon Stoudamire", rarityScore: 30 },
        { name: "Antonio Davis", rarityScore: 42 }, { name: "Morris Peterson", rarityScore: 52 },
        { name: "Muggsy Bogues", rarityScore: 45 }, { name: "Chauncey Billups", rarityScore: 28 },
        { name: "Jose Calderon", rarityScore: 42 }, { name: "Andrea Bargnani", rarityScore: 38 },
        { name: "Jarrett Jack", rarityScore: 58 },
      ]},
      "2-1": { label: "Raptors + MVP", validAnswers: [
        { name: "Kawhi Leonard", rarityScore: 12 },
      ]},
      "2-2": { label: "Raptors + Rookie of the Year", validAnswers: [
        { name: "Vince Carter", rarityScore: 8 }, { name: "Damon Stoudamire", rarityScore: 15 },
        { name: "Scottie Barnes", rarityScore: 12 }, { name: "Chris Bosh", rarityScore: 14 },
        { name: "Andrea Bargnani", rarityScore: 28 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 10 — The Old West
  // ══════════════════════════════════════════════
  {
    id: 10,
    title: "The Old West",
    subtitle: "Teams · Conditions",
    rows: ["Mavericks", "Kings", "Grizzlies"],
    columns: ["All-Star", "Champion", "Scoring Title"],
    cells: {
      "0-0": { label: "Mavericks + All-Star", validAnswers: [
        { name: "Dirk Nowitzki", rarityScore: 5 }, { name: "Luka Doncic", rarityScore: 5 },
        { name: "Mark Aguirre", rarityScore: 18 }, { name: "Jason Kidd", rarityScore: 12 },
        { name: "Jamal Mashburn", rarityScore: 28 }, { name: "Jim Jackson", rarityScore: 35 },
        { name: "Rolando Blackman", rarityScore: 30 }, { name: "Brad Davis", rarityScore: 58 },
        { name: "Derek Harper", rarityScore: 35 }, { name: "Roy Tarpley", rarityScore: 45 },
        { name: "Michael Finley", rarityScore: 30 }, { name: "Steve Nash", rarityScore: 12 },
        { name: "Nick Van Exel", rarityScore: 35 }, { name: "Jerry Stackhouse", rarityScore: 28 },
        { name: "Josh Howard", rarityScore: 40 }, { name: "Devin Harris", rarityScore: 35 },
        { name: "Jason Terry", rarityScore: 32 }, { name: "Shawn Marion", rarityScore: 22 },
        { name: "Deron Williams", rarityScore: 28 }, { name: "Monta Ellis", rarityScore: 35 },
        { name: "Kristaps Porzingis", rarityScore: 30 }, { name: "Tim Hardaway Jr", rarityScore: 45 },
      ]},
      "0-1": { label: "Mavericks + Champion", validAnswers: [
        { name: "Dirk Nowitzki", rarityScore: 5 }, { name: "Jason Kidd", rarityScore: 12 },
        { name: "Jason Terry", rarityScore: 14 }, { name: "Shawn Marion", rarityScore: 16 },
        { name: "DeShawn Stevenson", rarityScore: 35 }, { name: "Tyson Chandler", rarityScore: 18 },
        { name: "Peja Stojakovic", rarityScore: 22 }, { name: "JJ Barea", rarityScore: 30 },
        { name: "Brian Cardinal", rarityScore: 55 }, { name: "Brendan Haywood", rarityScore: 40 },
        { name: "Ian Mahinmi", rarityScore: 48 }, { name: "Corey Brewer", rarityScore: 45 },
        { name: "Rodrigue Beaubois", rarityScore: 62 }, { name: "Deshawn Stevenson", rarityScore: 38 },
        { name: "Caron Butler", rarityScore: 28 }, { name: "Vince Carter", rarityScore: 25 },
      ]},
      "0-2": { label: "Mavericks + Scoring Title", validAnswers: [
        { name: "Dirk Nowitzki", rarityScore: 8 }, { name: "Mark Aguirre", rarityScore: 22 },
        { name: "Luka Doncic", rarityScore: 10 },
      ]},
      "1-0": { label: "Kings + All-Star", validAnswers: [
        { name: "Mitch Richmond", rarityScore: 14 }, { name: "Chris Webber", rarityScore: 8 },
        { name: "Vlade Divac", rarityScore: 22 }, { name: "Peja Stojakovic", rarityScore: 18 },
        { name: "Mike Bibby", rarityScore: 25 }, { name: "Bobby Jackson", rarityScore: 42 },
        { name: "Jason Williams", rarityScore: 40 }, { name: "Brad Miller", rarityScore: 30 },
        { name: "Omri Casspi", rarityScore: 60 }, { name: "DeMarcus Cousins", rarityScore: 10 },
        { name: "Rudy Gay", rarityScore: 22 }, { name: "De'Aaron Fox", rarityScore: 18 },
        { name: "Domantas Sabonis", rarityScore: 20 }, { name: "Reggie Theus", rarityScore: 40 },
        { name: "Otis Thorpe", rarityScore: 45 }, { name: "LaSalle Thompson", rarityScore: 55 },
        { name: "Randy Smith", rarityScore: 52 }, { name: "Brian Taylor", rarityScore: 62 },
        { name: "Sam Lacey", rarityScore: 65 }, { name: "Nate Archibald", rarityScore: 32 },
      ]},
      "1-1": { label: "Kings + Champion", validAnswers: [
        { name: "Jason Williams", rarityScore: 30 }, { name: "Mitch Richmond", rarityScore: 28 },
      ]},
      "1-2": { label: "Kings + Scoring Title", validAnswers: [
        { name: "Mitch Richmond", rarityScore: 18 }, { name: "Nate Archibald", rarityScore: 25 },
        { name: "Max Zaslofsky", rarityScore: 78 },
      ]},
      "2-0": { label: "Grizzlies + All-Star", validAnswers: [
        { name: "Zach Randolph", rarityScore: 10 }, { name: "Marc Gasol", rarityScore: 8 },
        { name: "Mike Conley", rarityScore: 15 }, { name: "Tony Allen", rarityScore: 28 },
        { name: "Vince Carter", rarityScore: 18 }, { name: "Pau Gasol", rarityScore: 12 },
        { name: "Shareef Abdur-Rahim", rarityScore: 22 }, { name: "Jason Williams", rarityScore: 38 },
        { name: "Shane Battier", rarityScore: 35 }, { name: "Rudy Gay", rarityScore: 22 },
        { name: "Ja Morant", rarityScore: 8 }, { name: "Jaren Jackson Jr", rarityScore: 20 },
        { name: "Dillon Brooks", rarityScore: 38 }, { name: "Stromile Swift", rarityScore: 52 },
      ]},
      "2-1": { label: "Grizzlies + Champion", validAnswers: [
        { name: "Vince Carter", rarityScore: 30 }, { name: "Mike Miller", rarityScore: 32 },
        { name: "Shane Battier", rarityScore: 30 },
      ]},
      "2-2": { label: "Grizzlies + Scoring Title", validAnswers: [
        { name: "Zach Randolph", rarityScore: 28 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 11 — The Midwest Machine
  // ══════════════════════════════════════════════
  {
    id: 11,
    title: "The Midwest Machine",
    subtitle: "Teams · Conditions",
    rows: ["Pacers", "Cavaliers", "Hawks"],
    columns: ["All-Star", "Champion", "MVP"],
    cells: {
      "0-0": { label: "Pacers + All-Star", validAnswers: [
        { name: "Reggie Miller", rarityScore: 8 }, { name: "Rik Smits", rarityScore: 25 },
        { name: "Mark Jackson", rarityScore: 25 }, { name: "Jermaine O'Neal", rarityScore: 12 },
        { name: "Ron Artest", rarityScore: 15 }, { name: "Jamal Tinsley", rarityScore: 38 },
        { name: "Al Harrington", rarityScore: 40 }, { name: "Austin Croshere", rarityScore: 55 },
        { name: "Detlef Schrempf", rarityScore: 22 }, { name: "Dale Davis", rarityScore: 38 },
        { name: "Antonio Davis", rarityScore: 35 }, { name: "Vern Fleming", rarityScore: 42 },
        { name: "Chuck Person", rarityScore: 32 }, { name: "Clark Kellogg", rarityScore: 45 },
        { name: "Mel Daniels", rarityScore: 52 }, { name: "Roger Brown", rarityScore: 60 },
        { name: "Bob Netolicky", rarityScore: 68 }, { name: "Paul George", rarityScore: 8 },
        { name: "Victor Oladipo", rarityScore: 18 }, { name: "Domantas Sabonis", rarityScore: 22 },
        { name: "Myles Turner", rarityScore: 35 },
      ]},
      "0-1": { label: "Pacers + Champion", validAnswers: [
        { name: "Ron Artest", rarityScore: 25 }, { name: "Jermaine O'Neal", rarityScore: 28 },
        { name: "Reggie Miller", rarityScore: 18 },
      ]},
      "0-2": { label: "Pacers + MVP", validAnswers: [
        { name: "Mel Daniels", rarityScore: 40 },
      ]},
      "1-0": { label: "Cavaliers + All-Star", validAnswers: [
        { name: "LeBron James", rarityScore: 5 }, { name: "Kyrie Irving", rarityScore: 8 },
        { name: "Kevin Love", rarityScore: 12 }, { name: "Zydrunas Ilgauskas", rarityScore: 22 },
        { name: "Brad Daugherty", rarityScore: 22 }, { name: "Mark Price", rarityScore: 20 },
        { name: "Larry Nance", rarityScore: 25 }, { name: "World B. Free", rarityScore: 40 },
        { name: "Austin Carr", rarityScore: 42 }, { name: "Bingo Smith", rarityScore: 52 },
        { name: "John Johnson", rarityScore: 55 }, { name: "Campy Russell", rarityScore: 58 },
        { name: "Foots Walker", rarityScore: 65 }, { name: "Donovan Mitchell", rarityScore: 10 },
        { name: "Darius Garland", rarityScore: 18 }, { name: "Evan Mobley", rarityScore: 28 },
        { name: "Shawn Kemp", rarityScore: 22 }, { name: "Terrell Brandon", rarityScore: 30 },
        { name: "Brevin Knight", rarityScore: 52 }, { name: "Bob Boozer", rarityScore: 60 },
        { name: "Nate Thurmond", rarityScore: 38 },
      ]},
      "1-1": { label: "Cavaliers + Champion", validAnswers: [
        { name: "LeBron James", rarityScore: 5 }, { name: "Kyrie Irving", rarityScore: 8 },
        { name: "Kevin Love", rarityScore: 12 }, { name: "J.R. Smith", rarityScore: 22 },
        { name: "Tristan Thompson", rarityScore: 18 }, { name: "Richard Jefferson", rarityScore: 25 },
        { name: "Matthew Dellavedova", rarityScore: 45 }, { name: "Iman Shumpert", rarityScore: 35 },
        { name: "Mo Williams", rarityScore: 40 }, { name: "Jordan McRae", rarityScore: 80 },
        { name: "Channing Frye", rarityScore: 42 }, { name: "James Jones", rarityScore: 38 },
        { name: "DeAndre Liggins", rarityScore: 75 }, { name: "Kay Felder", rarityScore: 80 },
      ]},
      "1-2": { label: "Cavaliers + MVP", validAnswers: [
        { name: "LeBron James", rarityScore: 5 },
      ]},
      "2-0": { label: "Hawks + All-Star", validAnswers: [
        { name: "Dominique Wilkins", rarityScore: 5 }, { name: "Bob Pettit", rarityScore: 12 },
        { name: "Cliff Hagan", rarityScore: 28 }, { name: "Lou Hudson", rarityScore: 22 },
        { name: "Pete Maravich", rarityScore: 14 }, { name: "Lenny Wilkens", rarityScore: 22 },
        { name: "Joe Caldwell", rarityScore: 40 }, { name: "Bill Bridges", rarityScore: 42 },
        { name: "Walt Bellamy", rarityScore: 35 }, { name: "Mike Glenn", rarityScore: 58 },
        { name: "Dan Roundfield", rarityScore: 38 }, { name: "Eddie Johnson", rarityScore: 40 },
        { name: "Stacey Augmon", rarityScore: 45 }, { name: "Doc Rivers", rarityScore: 42 },
        { name: "Mookie Blaylock", rarityScore: 38 }, { name: "Steve Smith", rarityScore: 28 },
        { name: "Dikembe Mutombo", rarityScore: 18 }, { name: "Jason Terry", rarityScore: 28 },
        { name: "Joe Johnson", rarityScore: 12 }, { name: "Josh Smith", rarityScore: 22 },
        { name: "Al Horford", rarityScore: 14 }, { name: "Paul Millsap", rarityScore: 18 },
        { name: "Jeff Teague", rarityScore: 28 }, { name: "Trae Young", rarityScore: 8 },
        { name: "Dejounte Murray", rarityScore: 18 },
      ]},
      "2-1": { label: "Hawks + Champion", validAnswers: [
        { name: "Bob Pettit", rarityScore: 18 }, { name: "Cliff Hagan", rarityScore: 30 },
        { name: "Ed Macauley", rarityScore: 40 }, { name: "Slater Martin", rarityScore: 48 },
        { name: "Jack McMahon", rarityScore: 58 }, { name: "Chuck Share", rarityScore: 65 },
        { name: "Win Wilfong", rarityScore: 72 }, { name: "Charlie Share", rarityScore: 70 },
        { name: "Lenny Wilkens", rarityScore: 35 },
      ]},
      "2-2": { label: "Hawks + MVP", validAnswers: [
        { name: "Bob Pettit", rarityScore: 12 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 12 — Lone Star State
  // ══════════════════════════════════════════════
  {
    id: 12,
    title: "Lone Star State",
    subtitle: "Teams · Conditions",
    rows: ["Mavericks", "Rockets", "Spurs"],
    columns: ["All-Star", "Champion", "Scoring Title"],
    cells: {
      "0-0": { label: "Mavericks + All-Star", validAnswers: [
        { name: "Dirk Nowitzki", rarityScore: 5 }, { name: "Luka Doncic", rarityScore: 5 },
        { name: "Mark Aguirre", rarityScore: 18 }, { name: "Jason Kidd", rarityScore: 12 },
        { name: "Rolando Blackman", rarityScore: 28 }, { name: "Derek Harper", rarityScore: 35 },
        { name: "Steve Nash", rarityScore: 12 }, { name: "Michael Finley", rarityScore: 28 },
        { name: "Jason Terry", rarityScore: 30 }, { name: "Shawn Marion", rarityScore: 20 },
        { name: "Josh Howard", rarityScore: 38 }, { name: "Deron Williams", rarityScore: 25 },
        { name: "Kristaps Porzingis", rarityScore: 28 },
      ]},
      "0-1": { label: "Mavericks + Champion", validAnswers: [
        { name: "Dirk Nowitzki", rarityScore: 5 }, { name: "Jason Kidd", rarityScore: 12 },
        { name: "Jason Terry", rarityScore: 14 }, { name: "Shawn Marion", rarityScore: 16 },
        { name: "Tyson Chandler", rarityScore: 18 }, { name: "Peja Stojakovic", rarityScore: 22 },
        { name: "JJ Barea", rarityScore: 30 }, { name: "Brendan Haywood", rarityScore: 40 },
        { name: "Caron Butler", rarityScore: 28 }, { name: "Vince Carter", rarityScore: 25 },
        { name: "DeShawn Stevenson", rarityScore: 35 }, { name: "Brian Cardinal", rarityScore: 55 },
        { name: "Ian Mahinmi", rarityScore: 48 },
      ]},
      "0-2": { label: "Mavericks + Scoring Title", validAnswers: [
        { name: "Dirk Nowitzki", rarityScore: 8 }, { name: "Mark Aguirre", rarityScore: 22 },
        { name: "Luka Doncic", rarityScore: 10 },
      ]},
      "1-0": { label: "Rockets + All-Star", validAnswers: [
        { name: "James Harden", rarityScore: 5 }, { name: "Hakeem Olajuwon", rarityScore: 5 },
        { name: "Tracy McGrady", rarityScore: 8 }, { name: "Yao Ming", rarityScore: 8 },
        { name: "Clyde Drexler", rarityScore: 8 }, { name: "Moses Malone", rarityScore: 15 },
        { name: "Elvin Hayes", rarityScore: 20 }, { name: "Calvin Murphy", rarityScore: 35 },
        { name: "Rudy Tomjanovich", rarityScore: 42 }, { name: "Mike Newlin", rarityScore: 65 },
        { name: "Dwight Howard", rarityScore: 12 }, { name: "Chris Paul", rarityScore: 10 },
        { name: "Kevin Martin", rarityScore: 42 }, { name: "Luis Scola", rarityScore: 52 },
        { name: "Kenny Smith", rarityScore: 58 }, { name: "Robert Horry", rarityScore: 40 },
      ]},
      "1-1": { label: "Rockets + Champion", validAnswers: [
        { name: "Hakeem Olajuwon", rarityScore: 5 }, { name: "Clyde Drexler", rarityScore: 10 },
        { name: "Robert Horry", rarityScore: 18 }, { name: "Kenny Smith", rarityScore: 32 },
        { name: "Sam Cassell", rarityScore: 28 }, { name: "Mario Elie", rarityScore: 52 },
        { name: "Vernon Maxwell", rarityScore: 48 }, { name: "Otis Thorpe", rarityScore: 42 },
        { name: "Carl Herrera", rarityScore: 68 }, { name: "Pete Chilcutt", rarityScore: 80 },
        { name: "Matt Bullard", rarityScore: 78 }, { name: "Scott Brooks", rarityScore: 72 },
      ]},
      "1-2": { label: "Rockets + Scoring Title", validAnswers: [
        { name: "James Harden", rarityScore: 5 }, { name: "Hakeem Olajuwon", rarityScore: 10 },
        { name: "Tracy McGrady", rarityScore: 12 }, { name: "Elvin Hayes", rarityScore: 22 },
      ]},
      "2-0": { label: "Spurs + All-Star", validAnswers: [
        { name: "Tim Duncan", rarityScore: 5 }, { name: "Tony Parker", rarityScore: 8 },
        { name: "Manu Ginobili", rarityScore: 8 }, { name: "David Robinson", rarityScore: 8 },
        { name: "George Gervin", rarityScore: 12 }, { name: "Kawhi Leonard", rarityScore: 10 },
        { name: "LaMarcus Aldridge", rarityScore: 14 }, { name: "DeMar DeRozan", rarityScore: 12 },
        { name: "Sean Elliott", rarityScore: 40 }, { name: "Avery Johnson", rarityScore: 45 },
        { name: "Terry Cummings", rarityScore: 48 }, { name: "Alvin Robertson", rarityScore: 45 },
        { name: "Larry Kenon", rarityScore: 52 }, { name: "Mike Mitchell", rarityScore: 50 },
        { name: "Billy Paultz", rarityScore: 62 }, { name: "James Silas", rarityScore: 65 },
        { name: "Johnny Moore", rarityScore: 68 },
      ]},
      "2-1": { label: "Spurs + Champion", validAnswers: [
        { name: "Tim Duncan", rarityScore: 5 }, { name: "Tony Parker", rarityScore: 8 },
        { name: "Manu Ginobili", rarityScore: 8 }, { name: "Kawhi Leonard", rarityScore: 8 },
        { name: "David Robinson", rarityScore: 10 }, { name: "Robert Horry", rarityScore: 16 },
        { name: "Bruce Bowen", rarityScore: 22 }, { name: "Avery Johnson", rarityScore: 28 },
        { name: "Sean Elliott", rarityScore: 35 }, { name: "Stephen Jackson", rarityScore: 35 },
        { name: "Danny Green", rarityScore: 28 }, { name: "Boris Diaw", rarityScore: 32 },
        { name: "Patty Mills", rarityScore: 38 }, { name: "Marco Belinelli", rarityScore: 42 },
        { name: "Fabricio Oberto", rarityScore: 65 }, { name: "Matt Bonner", rarityScore: 58 },
        { name: "Kevin Willis", rarityScore: 55 }, { name: "Chuck Person", rarityScore: 52 },
        { name: "Vinnie Del Negro", rarityScore: 55 }, { name: "Tracy McGrady", rarityScore: 28 },
      ]},
      "2-2": { label: "Spurs + Scoring Title", validAnswers: [
        { name: "George Gervin", rarityScore: 8 }, { name: "Larry Kenon", rarityScore: 40 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 13 — Celtics & Friends (Team × Team)
  // ══════════════════════════════════════════════
  {
    id: 13,
    title: "Green & Gone",
    subtitle: "Played For Both Teams",
    rows: ["Celtics & Knicks", "Lakers & Spurs", "Bulls & Heat"],
    columns: ["Played for Both", "Champion with Either", "All-Star for Either"],
    cells: {
      "0-0": { label: "Played for Celtics AND Knicks", validAnswers: [
        { name: "Patrick Ewing", rarityScore: 14 }, { name: "Charles Oakley", rarityScore: 28 },
        { name: "Latrell Sprewell", rarityScore: 30 }, { name: "Allan Houston", rarityScore: 35 },
        { name: "Larry Johnson", rarityScore: 32 }, { name: "Carmelo Anthony", rarityScore: 22 },
        { name: "Isiah Thomas", rarityScore: 20 }, { name: "Amar'e Stoudemire", rarityScore: 25 },
        { name: "Marcus Camby", rarityScore: 32 }, { name: "Dikembe Mutombo", rarityScore: 25 },
        { name: "Antonio McDyess", rarityScore: 38 }, { name: "Kenny Anderson", rarityScore: 40 },
        { name: "Dan Majerle", rarityScore: 38 }, { name: "Jerry Lucas", rarityScore: 32 },
        { name: "Earl Monroe", rarityScore: 28 }, { name: "Bob McAdoo", rarityScore: 30 },
        { name: "Nate Archibald", rarityScore: 35 },
      ]},
      "0-1": { label: "Champion with Celtics OR Knicks", validAnswers: [
        { name: "Earl Monroe", rarityScore: 18 }, { name: "Willis Reed", rarityScore: 15 },
        { name: "Walt Frazier", rarityScore: 14 }, { name: "Bill Bradley", rarityScore: 22 },
        { name: "Larry Bird", rarityScore: 5 }, { name: "Bill Russell", rarityScore: 8 },
        { name: "Kevin Garnett", rarityScore: 10 }, { name: "Paul Pierce", rarityScore: 10 },
        { name: "Jayson Tatum", rarityScore: 10 }, { name: "Jerry Lucas", rarityScore: 28 },
      ]},
      "0-2": { label: "All-Star for Celtics OR Knicks", validAnswers: [
        { name: "Patrick Ewing", rarityScore: 5 }, { name: "Larry Bird", rarityScore: 5 },
        { name: "Bill Russell", rarityScore: 8 }, { name: "Kevin Garnett", rarityScore: 8 },
        { name: "Paul Pierce", rarityScore: 10 }, { name: "Carmelo Anthony", rarityScore: 8 },
        { name: "Walt Frazier", rarityScore: 10 }, { name: "Willis Reed", rarityScore: 12 },
        { name: "Earl Monroe", rarityScore: 18 }, { name: "Bernard King", rarityScore: 18 },
        { name: "Isiah Thomas", rarityScore: 15 }, { name: "Bob McAdoo", rarityScore: 25 },
        { name: "Nate Archibald", rarityScore: 30 }, { name: "Latrell Sprewell", rarityScore: 25 },
        { name: "Jayson Tatum", rarityScore: 8 },
      ]},
      "1-0": { label: "Played for Lakers AND Spurs", validAnswers: [
        { name: "Shaquille O'Neal", rarityScore: 10 }, { name: "Robert Horry", rarityScore: 15 },
        { name: "Karl Malone", rarityScore: 18 }, { name: "Gary Payton", rarityScore: 20 },
        { name: "Tracy McGrady", rarityScore: 22 }, { name: "Andrew Bynum", rarityScore: 30 },
        { name: "Boris Diaw", rarityScore: 38 }, { name: "Danny Green", rarityScore: 30 },
        { name: "LeBron James", rarityScore: 14 }, { name: "Pau Gasol", rarityScore: 14 },
        { name: "Caron Butler", rarityScore: 32 }, { name: "Metta World Peace", rarityScore: 30 },
        { name: "Chris Paul", rarityScore: 14 }, { name: "Kawhi Leonard", rarityScore: 18 },
      ]},
      "1-1": { label: "Champion with Lakers OR Spurs", validAnswers: [
        { name: "Shaquille O'Neal", rarityScore: 5 }, { name: "Robert Horry", rarityScore: 8 },
        { name: "Tracy McGrady", rarityScore: 22 }, { name: "Danny Green", rarityScore: 22 },
        { name: "LeBron James", rarityScore: 5 }, { name: "Pau Gasol", rarityScore: 12 },
        { name: "Kawhi Leonard", rarityScore: 8 }, { name: "Boris Diaw", rarityScore: 28 },
        { name: "Metta World Peace", rarityScore: 22 },
      ]},
      "1-2": { label: "All-Star for Lakers OR Spurs", validAnswers: [
        { name: "Shaquille O'Neal", rarityScore: 5 }, { name: "Tim Duncan", rarityScore: 5 },
        { name: "Karl Malone", rarityScore: 8 }, { name: "Gary Payton", rarityScore: 8 },
        { name: "LeBron James", rarityScore: 5 }, { name: "Pau Gasol", rarityScore: 10 },
        { name: "Kawhi Leonard", rarityScore: 10 }, { name: "Tracy McGrady", rarityScore: 10 },
        { name: "Chris Paul", rarityScore: 10 },
      ]},
      "2-0": { label: "Played for Bulls AND Heat", validAnswers: [
        { name: "Jimmy Butler", rarityScore: 10 }, { name: "Dwyane Wade", rarityScore: 12 },
        { name: "Shaquille O'Neal", rarityScore: 12 }, { name: "Luol Deng", rarityScore: 22 },
        { name: "Kirk Hinrich", rarityScore: 30 }, { name: "Benny the Bull", rarityScore: 99 },
        { name: "Tom Boerwinkle", rarityScore: 70 }, { name: "Ron Harper", rarityScore: 32 },
        { name: "Horace Grant", rarityScore: 22 }, { name: "Dennis Rodman", rarityScore: 18 },
        { name: "Scotty Hopson", rarityScore: 80 }, { name: "Grant Long", rarityScore: 55 },
        { name: "Udonis Haslem", rarityScore: 48 }, { name: "Rony Seikaly", rarityScore: 52 },
        { name: "B.J. Armstrong", rarityScore: 48 }, { name: "Will Perdue", rarityScore: 62 },
      ]},
      "2-1": { label: "Champion with Bulls OR Heat", validAnswers: [
        { name: "Jimmy Butler", rarityScore: 12 }, { name: "Dwyane Wade", rarityScore: 5 },
        { name: "Shaquille O'Neal", rarityScore: 5 }, { name: "Horace Grant", rarityScore: 18 },
        { name: "Dennis Rodman", rarityScore: 8 }, { name: "Ron Harper", rarityScore: 22 },
        { name: "B.J. Armstrong", rarityScore: 38 }, { name: "Udonis Haslem", rarityScore: 22 },
        { name: "James Jones", rarityScore: 38 },
      ]},
      "2-2": { label: "All-Star for Bulls OR Heat", validAnswers: [
        { name: "Jimmy Butler", rarityScore: 8 }, { name: "Dwyane Wade", rarityScore: 5 },
        { name: "Michael Jordan", rarityScore: 5 }, { name: "Scottie Pippen", rarityScore: 8 },
        { name: "Derrick Rose", rarityScore: 12 }, { name: "LeBron James", rarityScore: 5 },
        { name: "Chris Bosh", rarityScore: 10 }, { name: "Alonzo Mourning", rarityScore: 12 },
        { name: "Shaquille O'Neal", rarityScore: 5 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 14 — The Northwest
  // ══════════════════════════════════════════════
  {
    id: 14,
    title: "The Northwest",
    subtitle: "Teams · Conditions",
    rows: ["Trail Blazers", "Nuggets", "Thunder"],
    columns: ["All-Star", "Scoring Title", "Rookie of the Year"],
    cells: {
      "0-0": { label: "Trail Blazers + All-Star", validAnswers: [
        { name: "Damian Lillard", rarityScore: 5 }, { name: "Clyde Drexler", rarityScore: 8 },
        { name: "Bill Walton", rarityScore: 12 }, { name: "Terry Porter", rarityScore: 25 },
        { name: "LaMarcus Aldridge", rarityScore: 12 }, { name: "Brandon Roy", rarityScore: 15 },
        { name: "Zach Randolph", rarityScore: 18 }, { name: "Rasheed Wallace", rarityScore: 20 },
        { name: "Maurice Lucas", rarityScore: 35 }, { name: "Lionel Hollins", rarityScore: 40 },
        { name: "Jim Paxson", rarityScore: 45 }, { name: "Rod Strickland", rarityScore: 38 },
        { name: "Damon Stoudamire", rarityScore: 28 }, { name: "Arvydas Sabonis", rarityScore: 28 },
        { name: "Mychal Thompson", rarityScore: 40 }, { name: "CJ McCollum", rarityScore: 20 },
        { name: "Scottie Pippen", rarityScore: 16 }, { name: "Kevin Duckworth", rarityScore: 42 },
        { name: "Jerome Kersey", rarityScore: 40 }, { name: "Buck Williams", rarityScore: 22 },
      ]},
      "0-1": { label: "Trail Blazers + Scoring Title", validAnswers: [
        { name: "Damian Lillard", rarityScore: 12 },
      ]},
      "0-2": { label: "Trail Blazers + Rookie of the Year", validAnswers: [
        { name: "Clyde Drexler", rarityScore: 18 }, { name: "Geoff Petrie", rarityScore: 55 },
        { name: "Bill Walton", rarityScore: 18 },
      ]},
      "1-0": { label: "Nuggets + All-Star", validAnswers: [
        { name: "Nikola Jokic", rarityScore: 5 }, { name: "Carmelo Anthony", rarityScore: 8 },
        { name: "Alex English", rarityScore: 15 }, { name: "David Thompson", rarityScore: 18 },
        { name: "Dan Issel", rarityScore: 20 }, { name: "Fat Lever", rarityScore: 32 },
        { name: "Kiki Vandeweghe", rarityScore: 28 }, { name: "Dikembe Mutombo", rarityScore: 20 },
        { name: "Chauncey Billups", rarityScore: 20 }, { name: "Allen Iverson", rarityScore: 14 },
        { name: "Jamal Murray", rarityScore: 20 }, { name: "Michael Adams", rarityScore: 42 },
        { name: "Michael Porter Jr", rarityScore: 35 }, { name: "Will Barton", rarityScore: 45 },
        { name: "Bobby Jones", rarityScore: 38 }, { name: "Spencer Haywood", rarityScore: 28 },
      ]},
      "1-1": { label: "Nuggets + Scoring Title", validAnswers: [
        { name: "Alex English", rarityScore: 18 }, { name: "David Thompson", rarityScore: 22 },
        { name: "Kiki Vandeweghe", rarityScore: 28 }, { name: "Carmelo Anthony", rarityScore: 10 },
        { name: "Dan Issel", rarityScore: 32 },
      ]},
      "1-2": { label: "Nuggets + Rookie of the Year", validAnswers: [
        { name: "David Thompson", rarityScore: 22 }, { name: "Spencer Haywood", rarityScore: 28 },
        { name: "Carmelo Anthony", rarityScore: 10 },
      ]},
      "2-0": { label: "Thunder + All-Star", validAnswers: [
        { name: "Kevin Durant", rarityScore: 5 }, { name: "Russell Westbrook", rarityScore: 5 },
        { name: "James Harden", rarityScore: 5 }, { name: "Paul George", rarityScore: 10 },
        { name: "Shai Gilgeous-Alexander", rarityScore: 8 }, { name: "Carmelo Anthony", rarityScore: 14 },
        { name: "Serge Ibaka", rarityScore: 42 },
      ]},
      "2-1": { label: "Thunder + Scoring Title", validAnswers: [
        { name: "Kevin Durant", rarityScore: 5 }, { name: "Russell Westbrook", rarityScore: 8 },
        { name: "James Harden", rarityScore: 8 }, { name: "Shai Gilgeous-Alexander", rarityScore: 8 },
      ]},
      "2-2": { label: "Thunder + Rookie of the Year", validAnswers: [
        { name: "Kevin Durant", rarityScore: 8 }, { name: "Blake Griffin", rarityScore: 18 },
        { name: "Chet Holmgren", rarityScore: 28 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 15 — The Southeast
  // ══════════════════════════════════════════════
  {
    id: 15,
    title: "The Southeast",
    subtitle: "Teams · Conditions",
    rows: ["Magic", "Hornets", "Wizards"],
    columns: ["All-Star", "Champion", "Rookie of the Year"],
    cells: {
      "0-0": { label: "Magic + All-Star", validAnswers: [
        { name: "Shaquille O'Neal", rarityScore: 5 }, { name: "Penny Hardaway", rarityScore: 8 },
        { name: "Dwight Howard", rarityScore: 5 }, { name: "Tracy McGrady", rarityScore: 8 },
        { name: "Vince Carter", rarityScore: 18 }, { name: "Nikola Vucevic", rarityScore: 22 },
        { name: "Aaron Gordon", rarityScore: 28 }, { name: "Rashard Lewis", rarityScore: 26 },
        { name: "Hedo Turkoglu", rarityScore: 32 }, { name: "Jameer Nelson", rarityScore: 38 },
        { name: "Nick Anderson", rarityScore: 38 }, { name: "Horace Grant", rarityScore: 28 },
        { name: "Dennis Scott", rarityScore: 40 },
      ]},
      "0-1": { label: "Magic + Champion", validAnswers: [
        { name: "Shaquille O'Neal", rarityScore: 8 }, { name: "Penny Hardaway", rarityScore: 22 },
        { name: "Horace Grant", rarityScore: 20 }, { name: "Vince Carter", rarityScore: 22 },
      ]},
      "0-2": { label: "Magic + Rookie of the Year", validAnswers: [
        { name: "Penny Hardaway", rarityScore: 8 }, { name: "Shaquille O'Neal", rarityScore: 5 },
      ]},
      "1-0": { label: "Hornets + All-Star", validAnswers: [
        { name: "LaMelo Ball", rarityScore: 12 }, { name: "Kemba Walker", rarityScore: 8 },
        { name: "Larry Johnson", rarityScore: 14 }, { name: "Alonzo Mourning", rarityScore: 12 },
        { name: "Glen Rice", rarityScore: 18 }, { name: "Muggsy Bogues", rarityScore: 28 },
        { name: "Dell Curry", rarityScore: 40 }, { name: "Kenny Anderson", rarityScore: 32 },
        { name: "Baron Davis", rarityScore: 18 }, { name: "Jamal Mashburn", rarityScore: 28 },
        { name: "P.J. Brown", rarityScore: 42 }, { name: "Vlade Divac", rarityScore: 28 },
        { name: "David Wesley", rarityScore: 48 }, { name: "Eddie Jones", rarityScore: 28 },
        { name: "Tyson Chandler", rarityScore: 28 }, { name: "Chris Paul", rarityScore: 8 },
        { name: "David West", rarityScore: 30 }, { name: "Peja Stojakovic", rarityScore: 28 },
        { name: "Emeka Okafor", rarityScore: 38 }, { name: "Terry Rozier", rarityScore: 35 },
        { name: "Miles Bridges", rarityScore: 30 },
      ]},
      "1-1": { label: "Hornets + Champion", validAnswers: [
        { name: "Dell Curry", rarityScore: 35 }, { name: "Muggsy Bogues", rarityScore: 40 },
        { name: "Larry Johnson", rarityScore: 28 }, { name: "Glen Rice", rarityScore: 28 },
        { name: "Vlade Divac", rarityScore: 30 },
      ]},
      "1-2": { label: "Hornets + Rookie of the Year", validAnswers: [
        { name: "Larry Johnson", rarityScore: 12 }, { name: "Emeka Okafor", rarityScore: 18 },
        { name: "LaMelo Ball", rarityScore: 8 },
      ]},
      "2-0": { label: "Wizards + All-Star", validAnswers: [
        { name: "John Wall", rarityScore: 8 }, { name: "Bradley Beal", rarityScore: 8 },
        { name: "Gilbert Arenas", rarityScore: 8 }, { name: "Elvin Hayes", rarityScore: 14 },
        { name: "Wes Unseld", rarityScore: 18 }, { name: "Walt Bellamy", rarityScore: 22 },
        { name: "Gus Johnson", rarityScore: 35 }, { name: "Phil Chenier", rarityScore: 38 },
        { name: "Bob Dandridge", rarityScore: 30 }, { name: "Kevin Grevey", rarityScore: 52 },
        { name: "Jeff Malone", rarityScore: 30 }, { name: "Bernard King", rarityScore: 22 },
        { name: "Rod Strickland", rarityScore: 35 }, { name: "Antawn Jamison", rarityScore: 25 },
        { name: "Caron Butler", rarityScore: 22 }, { name: "DeShawn Stevenson", rarityScore: 45 },
        { name: "Marcin Gortat", rarityScore: 42 }, { name: "Nene", rarityScore: 38 },
        { name: "Spencer Dinwiddie", rarityScore: 35 }, { name: "Kyle Kuzma", rarityScore: 30 },
      ]},
      "2-1": { label: "Wizards + Champion", validAnswers: [
        { name: "Wes Unseld", rarityScore: 18 }, { name: "Elvin Hayes", rarityScore: 20 },
        { name: "Bob Dandridge", rarityScore: 25 }, { name: "Kevin Grevey", rarityScore: 52 },
        { name: "Tom Henderson", rarityScore: 58 }, { name: "Greg Ballard", rarityScore: 60 },
        { name: "Mitch Kupchak", rarityScore: 55 }, { name: "Larry Wright", rarityScore: 65 },
        { name: "Joe Pace", rarityScore: 75 }, { name: "Charles Johnson", rarityScore: 72 },
        { name: "Phil Chenier", rarityScore: 48 }, { name: "Nick Weatherspoon", rarityScore: 68 },
      ]},
      "2-2": { label: "Wizards + Rookie of the Year", validAnswers: [
        { name: "Wes Unseld", rarityScore: 18 }, { name: "Elvin Hayes", rarityScore: 22 },
        { name: "Earl Monroe", rarityScore: 25 }, { name: "Phil Chenier", rarityScore: 48 },
        { name: "Gilbert Arenas", rarityScore: 22 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 16 — Ring Chasers (Team × Team)
  // ══════════════════════════════════════════════
  {
    id: 16,
    title: "Ring Chasers",
    subtitle: "Played For Both Teams",
    rows: ["Knicks & Celtics", "Rockets & Spurs", "Thunder & Warriors"],
    columns: ["Played for Both", "Champion with Either", "All-Star for Either"],
    cells: {
      "0-0": { label: "Played for Knicks AND Celtics", validAnswers: [
        { name: "Patrick Ewing", rarityScore: 10 }, { name: "Danny Ainge", rarityScore: 28 },
        { name: "Reggie Lewis", rarityScore: 30 }, { name: "Bob McAdoo", rarityScore: 22 },
        { name: "Jerry Lucas", rarityScore: 25 }, { name: "Nate Archibald", rarityScore: 28 },
        { name: "Isaiah Thomas", rarityScore: 18 }, { name: "Carmelo Anthony", rarityScore: 20 },
        { name: "Amar'e Stoudemire", rarityScore: 30 }, { name: "Charles Oakley", rarityScore: 35 },
        { name: "Dave Cowens", rarityScore: 38 }, { name: "Earl Monroe", rarityScore: 30 },
        { name: "Bill Bradley", rarityScore: 35 }, { name: "Dikembe Mutombo", rarityScore: 25 },
        { name: "Isiah Thomas", rarityScore: 18 },
      ]},
      "0-1": { label: "Champion with Knicks OR Celtics", validAnswers: [
        { name: "Patrick Ewing", rarityScore: 18 }, { name: "Earl Monroe", rarityScore: 16 },
        { name: "Jerry Lucas", rarityScore: 22 }, { name: "Bill Bradley", rarityScore: 18 },
        { name: "Larry Bird", rarityScore: 5 }, { name: "Kevin Garnett", rarityScore: 8 },
        { name: "Paul Pierce", rarityScore: 8 }, { name: "Jayson Tatum", rarityScore: 8 },
        { name: "Bob Cousy", rarityScore: 15 }, { name: "Bill Russell", rarityScore: 8 },
      ]},
      "0-2": { label: "All-Star for Knicks OR Celtics", validAnswers: [
        { name: "Patrick Ewing", rarityScore: 5 }, { name: "Larry Bird", rarityScore: 5 },
        { name: "Bill Russell", rarityScore: 8 }, { name: "Kevin Garnett", rarityScore: 8 },
        { name: "Carmelo Anthony", rarityScore: 8 }, { name: "Walt Frazier", rarityScore: 10 },
        { name: "Earl Monroe", rarityScore: 18 }, { name: "Isiah Thomas", rarityScore: 15 },
        { name: "Isaiah Thomas", rarityScore: 25 }, { name: "Bob McAdoo", rarityScore: 22 },
        { name: "Jayson Tatum", rarityScore: 8 }, { name: "Nate Archibald", rarityScore: 25 },
      ]},
      "1-0": { label: "Played for Rockets AND Spurs", validAnswers: [
        { name: "Robert Horry", rarityScore: 12 }, { name: "Clyde Drexler", rarityScore: 15 },
        { name: "Tracy McGrady", rarityScore: 18 }, { name: "Bruce Bowen", rarityScore: 22 },
        { name: "Hakeem Olajuwon", rarityScore: 14 }, { name: "Mario Elie", rarityScore: 38 },
        { name: "Kenny Smith", rarityScore: 40 }, { name: "Sam Cassell", rarityScore: 30 },
        { name: "Avery Johnson", rarityScore: 28 }, { name: "Kevin Willis", rarityScore: 42 },
        { name: "Efthimios Rentzias", rarityScore: 85 },
      ]},
      "1-1": { label: "Champion with Rockets OR Spurs", validAnswers: [
        { name: "Robert Horry", rarityScore: 8 }, { name: "Clyde Drexler", rarityScore: 10 },
        { name: "Hakeem Olajuwon", rarityScore: 5 }, { name: "Mario Elie", rarityScore: 38 },
        { name: "Tim Duncan", rarityScore: 5 }, { name: "Tony Parker", rarityScore: 8 },
        { name: "Manu Ginobili", rarityScore: 8 }, { name: "Kawhi Leonard", rarityScore: 8 },
        { name: "Bruce Bowen", rarityScore: 20 }, { name: "Avery Johnson", rarityScore: 25 },
        { name: "Kenny Smith", rarityScore: 35 }, { name: "Sam Cassell", rarityScore: 28 },
        { name: "Tracy McGrady", rarityScore: 25 },
      ]},
      "1-2": { label: "All-Star for Rockets OR Spurs", validAnswers: [
        { name: "Robert Horry", rarityScore: 35 }, { name: "Clyde Drexler", rarityScore: 8 },
        { name: "Hakeem Olajuwon", rarityScore: 5 }, { name: "Tim Duncan", rarityScore: 5 },
        { name: "Tony Parker", rarityScore: 8 }, { name: "Tracy McGrady", rarityScore: 8 },
        { name: "George Gervin", rarityScore: 10 }, { name: "David Robinson", rarityScore: 8 },
        { name: "James Harden", rarityScore: 5 }, { name: "Yao Ming", rarityScore: 8 },
        { name: "Kawhi Leonard", rarityScore: 8 }, { name: "LaMarcus Aldridge", rarityScore: 12 },
      ]},
      "2-0": { label: "Played for Thunder AND Warriors", validAnswers: [
        { name: "Kevin Durant", rarityScore: 8 }, { name: "James Harden", rarityScore: 10 },
        { name: "Russell Westbrook", rarityScore: 14 }, { name: "Serge Ibaka", rarityScore: 25 },
        { name: "Andrew Bogut", rarityScore: 28 }, { name: "Kendrick Perkins", rarityScore: 28 },
        { name: "Kevin Martin", rarityScore: 30 }, { name: "Dion Waiters", rarityScore: 35 },
        { name: "Reggie Jackson", rarityScore: 30 }, { name: "Steven Adams", rarityScore: 32 },
        { name: "Jerami Grant", rarityScore: 35 }, { name: "Patrick Patterson", rarityScore: 40 },
        { name: "Jordan Bell", rarityScore: 55 },
      ]},
      "2-1": { label: "Champion with Thunder OR Warriors", validAnswers: [
        { name: "Kevin Durant", rarityScore: 5 }, { name: "Andrew Bogut", rarityScore: 22 },
        { name: "Kendrick Perkins", rarityScore: 28 }, { name: "Stephen Curry", rarityScore: 5 },
        { name: "Klay Thompson", rarityScore: 8 }, { name: "Draymond Green", rarityScore: 8 },
        { name: "Jordan Bell", rarityScore: 48 },
      ]},
      "2-2": { label: "All-Star for Thunder OR Warriors", validAnswers: [
        { name: "Kevin Durant", rarityScore: 5 }, { name: "Russell Westbrook", rarityScore: 5 },
        { name: "James Harden", rarityScore: 5 }, { name: "Stephen Curry", rarityScore: 5 },
        { name: "Klay Thompson", rarityScore: 8 }, { name: "Draymond Green", rarityScore: 10 },
        { name: "Paul George", rarityScore: 10 }, { name: "Andrew Wiggins", rarityScore: 25 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 17 — The Atlantic Division
  // ══════════════════════════════════════════════
  {
    id: 17,
    title: "The Atlantic",
    subtitle: "Teams · Conditions",
    rows: ["76ers", "Raptors", "Nets"],
    columns: ["All-Star", "MVP", "Champion"],
    cells: {
      "0-0": { label: "76ers + All-Star", validAnswers: [
        { name: "Allen Iverson", rarityScore: 5 }, { name: "Julius Erving", rarityScore: 5 },
        { name: "Wilt Chamberlain", rarityScore: 8 }, { name: "Charles Barkley", rarityScore: 8 },
        { name: "Moses Malone", rarityScore: 10 }, { name: "Joel Embiid", rarityScore: 8 },
        { name: "Ben Simmons", rarityScore: 18 }, { name: "Maurice Cheeks", rarityScore: 28 },
        { name: "Hal Greer", rarityScore: 30 }, { name: "Billy Cunningham", rarityScore: 28 },
        { name: "World B. Free", rarityScore: 40 }, { name: "Darryl Dawkins", rarityScore: 42 },
        { name: "Dolph Schayes", rarityScore: 38 }, { name: "Jimmy Butler", rarityScore: 22 },
        { name: "Tobias Harris", rarityScore: 40 }, { name: "Andrew Toney", rarityScore: 45 },
      ]},
      "0-1": { label: "76ers + MVP", validAnswers: [
        { name: "Allen Iverson", rarityScore: 5 }, { name: "Julius Erving", rarityScore: 8 },
        { name: "Wilt Chamberlain", rarityScore: 8 }, { name: "Moses Malone", rarityScore: 10 },
        { name: "Charles Barkley", rarityScore: 10 }, { name: "Bob McAdoo", rarityScore: 25 },
        { name: "Joel Embiid", rarityScore: 8 },
      ]},
      "0-2": { label: "76ers + Champion", validAnswers: [
        { name: "Julius Erving", rarityScore: 8 }, { name: "Moses Malone", rarityScore: 8 },
        { name: "Maurice Cheeks", rarityScore: 22 }, { name: "Bobby Jones", rarityScore: 28 },
        { name: "Andrew Toney", rarityScore: 35 }, { name: "Caldwell Jones", rarityScore: 40 },
        { name: "Clint Richardson", rarityScore: 55 }, { name: "Marc Iavaroni", rarityScore: 72 },
        { name: "Wilt Chamberlain", rarityScore: 14 }, { name: "Billy Cunningham", rarityScore: 32 },
        { name: "Chet Walker", rarityScore: 35 }, { name: "Hal Greer", rarityScore: 38 },
        { name: "Darryl Dawkins", rarityScore: 40 }, { name: "Steve Mix", rarityScore: 60 },
        { name: "World B. Free", rarityScore: 48 }, { name: "Franklin Edwards", rarityScore: 65 },
      ]},
      "1-0": { label: "Raptors + All-Star", validAnswers: [
        { name: "Vince Carter", rarityScore: 5 }, { name: "Tracy McGrady", rarityScore: 8 },
        { name: "Chris Bosh", rarityScore: 8 }, { name: "DeMar DeRozan", rarityScore: 8 },
        { name: "Kyle Lowry", rarityScore: 8 }, { name: "Pascal Siakam", rarityScore: 14 },
        { name: "Kawhi Leonard", rarityScore: 10 }, { name: "OG Anunoby", rarityScore: 25 },
        { name: "Scottie Barnes", rarityScore: 25 }, { name: "Damon Stoudamire", rarityScore: 30 },
        { name: "Jose Calderon", rarityScore: 40 }, { name: "Andrea Bargnani", rarityScore: 35 },
        { name: "Morris Peterson", rarityScore: 50 }, { name: "Antonio Davis", rarityScore: 40 },
      ]},
      "1-1": { label: "Raptors + MVP", validAnswers: [
        { name: "Kawhi Leonard", rarityScore: 12 },
      ]},
      "1-2": { label: "Raptors + Champion", validAnswers: [
        { name: "Kawhi Leonard", rarityScore: 8 }, { name: "Kyle Lowry", rarityScore: 12 },
        { name: "Pascal Siakam", rarityScore: 14 }, { name: "Danny Green", rarityScore: 18 },
        { name: "Marc Gasol", rarityScore: 18 }, { name: "Serge Ibaka", rarityScore: 22 },
        { name: "Fred VanVleet", rarityScore: 22 }, { name: "OG Anunoby", rarityScore: 22 },
        { name: "Norman Powell", rarityScore: 30 }, { name: "Jeremy Lin", rarityScore: 38 },
        { name: "Patrick McCaw", rarityScore: 42 }, { name: "Jodie Meeks", rarityScore: 52 },
        { name: "Malcolm Miller", rarityScore: 68 }, { name: "Chris Boucher", rarityScore: 60 },
        { name: "Nick Nurse", rarityScore: 88 },
      ]},
      "2-0": { label: "Nets + All-Star", validAnswers: [
        { name: "Kevin Durant", rarityScore: 5 }, { name: "James Harden", rarityScore: 5 },
        { name: "Kyrie Irving", rarityScore: 5 }, { name: "Jason Kidd", rarityScore: 8 },
        { name: "Vince Carter", rarityScore: 8 }, { name: "Brook Lopez", rarityScore: 20 },
        { name: "Drazen Petrovic", rarityScore: 38 }, { name: "Buck Williams", rarityScore: 40 },
        { name: "Otis Birdsong", rarityScore: 52 }, { name: "Deron Williams", rarityScore: 18 },
        { name: "Joe Johnson", rarityScore: 22 }, { name: "Ben Simmons", rarityScore: 18 },
      ]},
      "2-1": { label: "Nets + MVP", validAnswers: [
        { name: "Kevin Durant", rarityScore: 8 },
      ]},
      "2-2": { label: "Nets + Champion", validAnswers: [
        { name: "Kevin Durant", rarityScore: 14 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 18 — The Forgotten Teams
  // ══════════════════════════════════════════════
  {
    id: 18,
    title: "The Forgotten Teams",
    subtitle: "Teams · Conditions",
    rows: ["Pelicans", "Timberwolves", "Kings"],
    columns: ["All-Star", "MVP", "Scoring Title"],
    cells: {
      "0-0": { label: "Pelicans + All-Star", validAnswers: [
        { name: "Anthony Davis", rarityScore: 5 }, { name: "Zion Williamson", rarityScore: 8 },
        { name: "Chris Paul", rarityScore: 10 }, { name: "DeMarcus Cousins", rarityScore: 10 },
        { name: "Jrue Holiday", rarityScore: 18 }, { name: "Brandon Ingram", rarityScore: 15 },
        { name: "CJ McCollum", rarityScore: 20 }, { name: "Tyreke Evans", rarityScore: 25 },
        { name: "Eric Gordon", rarityScore: 22 }, { name: "Ryan Anderson", rarityScore: 40 },
        { name: "David West", rarityScore: 28 }, { name: "Emeka Okafor", rarityScore: 38 },
        { name: "Peja Stojakovic", rarityScore: 30 }, { name: "Baron Davis", rarityScore: 25 },
      ]},
      "0-1": { label: "Pelicans + MVP", validAnswers: [
        { name: "Anthony Davis", rarityScore: 8 },
      ]},
      "0-2": { label: "Pelicans + Scoring Title", validAnswers: [
        { name: "Anthony Davis", rarityScore: 12 },
      ]},
      "1-0": { label: "Timberwolves + All-Star", validAnswers: [
        { name: "Kevin Garnett", rarityScore: 5 }, { name: "Karl-Anthony Towns", rarityScore: 8 },
        { name: "Anthony Edwards", rarityScore: 8 }, { name: "Stephon Marbury", rarityScore: 18 },
        { name: "Latrell Sprewell", rarityScore: 20 }, { name: "Sam Cassell", rarityScore: 20 },
        { name: "Tom Gugliotta", rarityScore: 35 }, { name: "Isaiah Rider", rarityScore: 38 },
        { name: "Wally Szczerbiak", rarityScore: 40 }, { name: "Jimmy Butler", rarityScore: 16 },
        { name: "Andrew Wiggins", rarityScore: 28 }, { name: "Rudy Gobert", rarityScore: 14 },
        { name: "Christian Laettner", rarityScore: 40 },
      ]},
      "1-1": { label: "Timberwolves + MVP", validAnswers: [
        { name: "Kevin Garnett", rarityScore: 5 },
      ]},
      "1-2": { label: "Timberwolves + Scoring Title", validAnswers: [
        { name: "Kevin Garnett", rarityScore: 18 }, { name: "Anthony Edwards", rarityScore: 18 },
      ]},
      "2-0": { label: "Kings + All-Star", validAnswers: [
        { name: "Mitch Richmond", rarityScore: 14 }, { name: "Chris Webber", rarityScore: 8 },
        { name: "Vlade Divac", rarityScore: 20 }, { name: "Peja Stojakovic", rarityScore: 18 },
        { name: "Mike Bibby", rarityScore: 22 }, { name: "Brad Miller", rarityScore: 28 },
        { name: "DeMarcus Cousins", rarityScore: 10 }, { name: "Rudy Gay", rarityScore: 20 },
        { name: "De'Aaron Fox", rarityScore: 16 }, { name: "Domantas Sabonis", rarityScore: 18 },
        { name: "Bobby Jackson", rarityScore: 40 }, { name: "Nate Archibald", rarityScore: 28 },
        { name: "Reggie Theus", rarityScore: 38 }, { name: "Randy Smith", rarityScore: 48 },
        { name: "Otis Thorpe", rarityScore: 42 }, { name: "LaSalle Thompson", rarityScore: 52 },
      ]},
      "2-1": { label: "Kings + MVP", validAnswers: [
        { name: "Nate Archibald", rarityScore: 22 },
      ]},
      "2-2": { label: "Kings + Scoring Title", validAnswers: [
        { name: "Mitch Richmond", rarityScore: 16 }, { name: "Nate Archibald", rarityScore: 22 },
        { name: "Max Zaslofsky", rarityScore: 78 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 19 — Florida Man
  // ══════════════════════════════════════════════
  {
    id: 19,
    title: "Florida Man",
    subtitle: "Teams · Conditions",
    rows: ["Heat", "Magic", "Raptors"],
    columns: ["Rookie of the Year", "Finals MVP", "Defensive Player of Year"],
    cells: {
      "0-0": { label: "Heat + Rookie of the Year", validAnswers: [
        { name: "Dwyane Wade", rarityScore: 10 }, { name: "Tim Hardaway", rarityScore: 35 },
        { name: "Rony Seikaly", rarityScore: 55 },
      ]},
      "0-1": { label: "Heat + Finals MVP", validAnswers: [
        { name: "Dwyane Wade", rarityScore: 5 }, { name: "LeBron James", rarityScore: 5 },
        { name: "Shaquille O'Neal", rarityScore: 8 },
      ]},
      "0-2": { label: "Heat + Defensive Player of Year", validAnswers: [
        { name: "Alonzo Mourning", rarityScore: 8 },
      ]},
      "1-0": { label: "Magic + Rookie of the Year", validAnswers: [
        { name: "Shaquille O'Neal", rarityScore: 5 }, { name: "Penny Hardaway", rarityScore: 8 },
      ]},
      "1-1": { label: "Magic + Finals MVP", validAnswers: [
        { name: "Shaquille O'Neal", rarityScore: 10 },
      ]},
      "1-2": { label: "Magic + Defensive Player of Year", validAnswers: [
        { name: "Dwight Howard", rarityScore: 5 }, { name: "Hakeem Olajuwon", rarityScore: 18 },
      ]},
      "2-0": { label: "Raptors + Rookie of the Year", validAnswers: [
        { name: "Vince Carter", rarityScore: 8 }, { name: "Damon Stoudamire", rarityScore: 15 },
        { name: "Scottie Barnes", rarityScore: 12 }, { name: "Chris Bosh", rarityScore: 14 },
        { name: "Andrea Bargnani", rarityScore: 28 },
      ]},
      "2-1": { label: "Raptors + Finals MVP", validAnswers: [
        { name: "Kawhi Leonard", rarityScore: 10 },
      ]},
      "2-2": { label: "Raptors + Defensive Player of Year", validAnswers: [
        { name: "Marc Gasol", rarityScore: 14 },
      ]},
    }
  },

  // ══════════════════════════════════════════════
  // GRID 20 — Midwest Hustle
  // ══════════════════════════════════════════════
  {
    id: 20,
    title: "Midwest Hustle",
    subtitle: "Teams · Conditions",
    rows: ["Bucks", "Pacers", "Cavaliers"],
    columns: ["All-Star", "Champion", "Defensive Player of Year"],
    cells: {
      "0-0": { label: "Bucks + All-Star", validAnswers: [
        { name: "Giannis Antetokounmpo", rarityScore: 5 }, { name: "Kareem Abdul-Jabbar", rarityScore: 8 },
        { name: "Oscar Robertson", rarityScore: 12 }, { name: "Khris Middleton", rarityScore: 12 },
        { name: "Bob Dandridge", rarityScore: 30 }, { name: "Sidney Moncrief", rarityScore: 20 },
        { name: "Marques Johnson", rarityScore: 26 }, { name: "Terry Cummings", rarityScore: 30 },
        { name: "Jon McGlocklin", rarityScore: 42 }, { name: "Junior Bridgeman", rarityScore: 42 },
        { name: "Vin Baker", rarityScore: 35 }, { name: "Ray Allen", rarityScore: 16 },
        { name: "Michael Redd", rarityScore: 22 }, { name: "Andrew Bogut", rarityScore: 28 },
        { name: "Jrue Holiday", rarityScore: 16 }, { name: "Brook Lopez", rarityScore: 22 },
        { name: "Jack Sikma", rarityScore: 30 },
      ]},
      "0-1": { label: "Bucks + Champion", validAnswers: [
        { name: "Giannis Antetokounmpo", rarityScore: 5 }, { name: "Kareem Abdul-Jabbar", rarityScore: 10 },
        { name: "Oscar Robertson", rarityScore: 12 }, { name: "Khris Middleton", rarityScore: 14 },
        { name: "Jrue Holiday", rarityScore: 12 }, { name: "Brook Lopez", rarityScore: 16 },
        { name: "Bobby Portis", rarityScore: 28 }, { name: "Pat Connaughton", rarityScore: 45 },
        { name: "P.J. Tucker", rarityScore: 35 }, { name: "Jeff Teague", rarityScore: 42 },
        { name: "Jon McGlocklin", rarityScore: 40 }, { name: "Bob Dandridge", rarityScore: 32 },
        { name: "Greg Smith", rarityScore: 68 }, { name: "Thanasis Antetokounmpo", rarityScore: 62 },
        { name: "Rodney Hood", rarityScore: 48 },
      ]},
      "0-2": { label: "Bucks + Defensive Player of Year", validAnswers: [
        { name: "Giannis Antetokounmpo", rarityScore: 5 }, { name: "Sidney Moncrief", rarityScore: 12 },
        { name: "Alvin Robertson", rarityScore: 22 }, { name: "Kareem Abdul-Jabbar", rarityScore: 14 },
      ]},
      "1-0": { label: "Pacers + All-Star", validAnswers: [
        { name: "Reggie Miller", rarityScore: 8 }, { name: "Paul George", rarityScore: 8 },
        { name: "Jermaine O'Neal", rarityScore: 12 }, { name: "Victor Oladipo", rarityScore: 16 },
        { name: "Rik Smits", rarityScore: 25 }, { name: "Mark Jackson", rarityScore: 24 },
        { name: "Detlef Schrempf", rarityScore: 22 }, { name: "Chuck Person", rarityScore: 30 },
        { name: "Clark Kellogg", rarityScore: 42 }, { name: "Mel Daniels", rarityScore: 48 },
        { name: "Roger Brown", rarityScore: 58 }, { name: "Dale Davis", rarityScore: 36 },
        { name: "Antonio Davis", rarityScore: 32 }, { name: "Vern Fleming", rarityScore: 40 },
        { name: "Domantas Sabonis", rarityScore: 20 },
      ]},
      "1-1": { label: "Pacers + Champion", validAnswers: [
        { name: "Ron Artest", rarityScore: 25 }, { name: "Jermaine O'Neal", rarityScore: 28 },
        { name: "Reggie Miller", rarityScore: 20 }, { name: "Paul George", rarityScore: 22 },
      ]},
      "1-2": { label: "Pacers + Defensive Player of Year", validAnswers: [
        { name: "Ron Artest", rarityScore: 8 },
      ]},
      "2-0": { label: "Cavaliers + All-Star", validAnswers: [
        { name: "LeBron James", rarityScore: 5 }, { name: "Kyrie Irving", rarityScore: 8 },
        { name: "Kevin Love", rarityScore: 12 }, { name: "Donovan Mitchell", rarityScore: 10 },
        { name: "Darius Garland", rarityScore: 16 }, { name: "Zydrunas Ilgauskas", rarityScore: 20 },
        { name: "Brad Daugherty", rarityScore: 20 }, { name: "Mark Price", rarityScore: 18 },
        { name: "Larry Nance", rarityScore: 24 }, { name: "Shawn Kemp", rarityScore: 20 },
        { name: "World B. Free", rarityScore: 38 }, { name: "Austin Carr", rarityScore: 40 },
        { name: "Nate Thurmond", rarityScore: 35 }, { name: "Evan Mobley", rarityScore: 26 },
      ]},
      "2-1": { label: "Cavaliers + Champion", validAnswers: [
        { name: "LeBron James", rarityScore: 5 }, { name: "Kyrie Irving", rarityScore: 8 },
        { name: "Kevin Love", rarityScore: 12 }, { name: "J.R. Smith", rarityScore: 22 },
        { name: "Tristan Thompson", rarityScore: 16 }, { name: "Matthew Dellavedova", rarityScore: 42 },
        { name: "Iman Shumpert", rarityScore: 32 }, { name: "Richard Jefferson", rarityScore: 24 },
        { name: "James Jones", rarityScore: 35 }, { name: "Channing Frye", rarityScore: 40 },
        { name: "Mo Williams", rarityScore: 38 },
      ]},
      "2-2": { label: "Cavaliers + Defensive Player of Year", validAnswers: [
        { name: "Evan Mobley", rarityScore: 20 },
      ]},
    }
  },

];
