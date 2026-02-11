const { useEffect, useMemo, useState } = React;

const DB = {
  Teams: [
    { team_id: 1, team_name: "מכבי תל אביב", team_city: "תל אביב", team_founded: 1906 },
    { team_id: 2, team_name: "הפועל תל אביב", team_city: "תל אביב", team_founded: 1923 },
    { team_id: 3, team_name: "מכבי חיפה", team_city: "חיפה", team_founded: 1913 },
    { team_id: 4, team_name: "הפועל באר שבע", team_city: "באר שבע", team_founded: 1949 },
    { team_id: 5, team_name: "בית"ר ירושלים", team_city: "ירושלים", team_founded: 1936 },
    { team_id: 6, team_name: "מכבי נתניה", team_city: "נתניה", team_founded: 1934 }
  ],
  Players: [
    { player_id: 10, player_name: "יונתן כהן", player_position: "קשר", player_age: 27, player_team: 1 },
    { player_id: 11, player_name: "ערן זהבי", player_position: "חלוץ", player_age: 35, player_team: 1 },
    { player_id: 12, player_name: "עידן נחמיאס", player_position: "בלם", player_age: 26, player_team: 1 },
    { player_id: 13, player_name: "דן איינבינדר", player_position: "קשר", player_age: 34, player_team: 2 },
    { player_id: 14, player_name: "תומר יוספי", player_position: "קשר", player_age: 26, player_team: 4 },
    { player_id: 15, player_name: "רועי גורדנה", player_position: "קשר", player_age: 33, player_team: 4 },
    { player_id: 16, player_name: "עומר אצילי", player_position: "קיצוני", player_age: 31, player_team: 3 },
    { player_id: 17, player_name: "דין דוד", player_position: "חלוץ", player_age: 28, player_team: 3 },
    { player_id: 18, player_name: "ציון מזרחי", player_position: "מגן", player_age: 21, player_team: 6 },
    { player_id: 19, player_name: "אלמוג כהן", player_position: "קשר", player_age: 24, player_team: 6 }
  ],
  Stadiums: [
    { stadium_id: 100, stadium_name: "בלומפילד", stadium_city: "תל אביב", stadium_capacity: 29000 },
    { stadium_id: 101, stadium_name: "סמי עופר", stadium_city: "חיפה", stadium_capacity: 30000 },
    { stadium_id: 102, stadium_name: "טרנר", stadium_city: "באר שבע", stadium_capacity: 16000 },
    { stadium_id: 103, stadium_name: "טדי", stadium_city: "ירושלים", stadium_capacity: 34000 },
    { stadium_id: 104, stadium_name: "היהלום", stadium_city: "נתניה", stadium_capacity: 14000 }
  ],
  Matches: [
    { match_id: 1000, match_date: "2024-09-01", match_home: 1, match_away: 3, match_stadium: 100 },
    { match_id: 1001, match_date: "2024-09-08", match_home: 2, match_away: 4, match_stadium: 100 },
    { match_id: 1002, match_date: "2024-09-15", match_home: 5, match_away: 1, match_stadium: 103 },
    { match_id: 1003, match_date: "2024-09-22", match_home: 3, match_away: 6, match_stadium: 101 },
    { match_id: 1004, match_date: "2024-09-29", match_home: 4, match_away: 5, match_stadium: 102 }
  ],
  Goals: [
    { goal_id: 5001, goal_match: 1000, goal_player: 11, goal_minute: 12, goal_team: 1 },
    { goal_id: 5002, goal_match: 1000, goal_player: 17, goal_minute: 55, goal_team: 3 },
    { goal_id: 5003, goal_match: 1001, goal_player: 13, goal_minute: 33, goal_team: 2 },
    { goal_id: 5004, goal_match: 1001, goal_player: 14, goal_minute: 67, goal_team: 4 },
    { goal_id: 5005, goal_match: 1002, goal_player: 11, goal_minute: 80, goal_team: 1 },
    { goal_id: 5006, goal_match: 1003, goal_player: 16, goal_minute: 21, goal_team: 3 },
    { goal_id: 5007, goal_match: 1003, goal_player: 19, goal_minute: 88, goal_team: 6 },
    { goal_id: 5008, goal_match: 1004, goal_player: 15, goal_minute: 44, goal_team: 4 }
  ]
};

const RELATIONS = [
  "Players.player_team → Teams.team_id (N:1)",
  "Matches.match_home → Teams.team_id (N:1)",
  "Matches.match_away → Teams.team_id (N:1)",
  "Matches.match_stadium → Stadiums.stadium_id (N:1)",
  "Goals.goal_match → Matches.match_id (N:1)",
  "Goals.goal_player → Players.player_id (N:1)",
  "Goals.goal_team → Teams.team_id (N:1)",
  "Stadiums.stadium_city → Teams.team_city (N:1)"
];

const LEVEL_POINTS = {
  1: 5,
  2: 10,
  3: 15
};

const QUESTION_TYPES = {
  predict: "חיזוי פלט",
  fill: "השלמת שאילתה",
  schema_tf: "נכון/לא נכון על מבנה",
  command: "בחירת פקודה",
  write_query: "כתיבת שאילתה",
  dml: "כתיבת INSERT/UPDATE/DELETE",
  compare: "ניתוח שאילתות תלמידים"
};

const baseQuestions = [
  {
    id: "q1",
    type: "schema_tf",
    level: 1,
    prompt: "קבעו אם ההיגד נכון או לא נכון:",
    statement: "המפתח הראשי בטבלת Teams הוא השדה team_id.",
    options: ["נכון", "לא נכון"],
    correctIndex: 0,
    tables: ["Teams"],
    explanation:
      "ב-Teams השדה team_id מזהה כל קבוצה באופן ייחודי ולכן הוא המפתח הראשי."
  },
  {
    id: "q2",
    type: "command",
    level: 1,
    prompt: "הוחלט להוסיף לטבלת Players שדה חדש בשם player_height. איזו פקודה תבצע זאת?",
    options: [
      "ALTER TABLE Players ADD player_height INT;",
      "INSERT INTO Players ADD player_height INT;",
      "UPDATE TABLE Players ADD player_height INT;",
      "ALTER TABLE Players INSERT player_height INT;"
    ],
    correctIndex: 0,
    tables: ["Players"],
    explanation:
      "הוספת שדה לטבלה נעשית עם ALTER TABLE ... ADD. INSERT/UPDATE אינם משנים מבנה."
  },
  {
    id: "q3",
    type: "predict",
    level: 1,
    prompt: "מה תהיה טבלת התוצאה של השאילתה הבאה?",
    sql:
      "SELECT player_name, player_age\nFROM Players\nWHERE player_age BETWEEN 24 AND 30\nORDER BY player_age ASC;",
    options: [
      {
        headers: ["player_name", "player_age"],
        rows: [
          ["אלמוג כהן", 24],
          ["תומר יוספי", 26],
          ["עידן נחמיאס", 26],
          ["יונתן כהן", 27],
          ["דין דוד", 28]
        ]
      },
      {
        headers: ["player_name", "player_age"],
        rows: [
          ["תומר יוספי", 26],
          ["דין דוד", 28],
          ["יונתן כהן", 27]
        ]
      },
      {
        headers: ["player_name", "player_age"],
        rows: [
          ["יונתן כהן", 27],
          ["עידן נחמיאס", 26],
          ["תומר יוספי", 26]
        ]
      },
      {
        headers: ["player_name", "player_age"],
        rows: [
          ["דן איינבינדר", 34],
          ["ערן זהבי", 35]
        ]
      }
    ],
    correctIndex: 0,
    tables: ["Players"],
    explanation:
      "הטווח BETWEEN כולל 24–30. השחקנים בטווח: אלמוג (24), תומר (26), עידן (26), יונתן (27), דין (28). המיון עולה לפי גיל."
  },
  {
    id: "q4",
    type: "dml",
    level: 1,
    prompt:
      "הוסיפו קבוצה חדשה לטבלת Teams: team_id=7, team_name='הפועל פתח תקווה', team_city='פתח תקווה', team_founded=1934. איזו פקודה נכונה?",
    options: [
      "INSERT INTO Teams (team_id, team_name, team_city, team_founded) VALUES (7, 'הפועל פתח תקווה', 'פתח תקווה', 1934);",
      "INSERT INTO Teams VALUES ('הפועל פתח תקווה', 7, 'פתח תקווה', 1934);",
      "UPDATE Teams SET team_name='הפועל פתח תקווה', team_city='פתח תקווה', team_founded=1934 WHERE team_id=7;",
      "INSERT INTO Teams (team_id, team_name, team_city) VALUES (7, 'הפועל פתח תקווה', 'פתח תקווה');"
    ],
    correctIndex: 0,
    tables: ["Teams"],
    explanation:
      "INSERT INTO מוסיף רשומה חדשה עם כל השדות. UPDATE לא מוסיף רשומה חדשה ושדה חסר אינו תקין."
  },
  {
    id: "q5",
    type: "schema_tf",
    level: 1,
    prompt: "קבעו אם ההיגד נכון או לא נכון:",
    statement:
      "הקשר בין Teams ל-Players הוא 1:N — קבוצה אחת יכולה להכיל הרבה שחקנים, וכל שחקן שייך לקבוצה אחת.",
    options: ["נכון", "לא נכון"],
    correctIndex: 0,
    tables: ["Teams", "Players"],
    explanation:
      "Players.player_team הוא מפתח זר ל-Teams.team_id. לכן כל שחקן שייך לקבוצה אחת, וקבוצה יכולה לכלול שחקנים רבים."
  },
  {
    id: "q6",
    type: "fill",
    level: 2,
    prompt: "השלימו את החסרים כך שהשאילתה תחזיר את שמות הקבוצות מתל אביב.",
    code:
      "SELECT Teams.team_name\nFROM Teams\nWHERE Teams.team_city = \"{{1}}\";",
    blanks: [
      {
        options: ["תל אביב", "חיפה", "באר שבע", "ירושלים"],
        answer: "תל אביב"
      }
    ],
    tables: ["Teams"],
    explanation:
      "מסננים לפי team_city, ולכן הערך הנכון הוא תל אביב."
  },
  {
    id: "q7",
    type: "command",
    level: 2,
    prompt: "רוצים למחוק את הטבלה Goals לגמרי מהמסד. איזו פקודה נכונה?",
    options: [
      "DROP TABLE Goals;",
      "DELETE FROM Goals;",
      "DROP Goals;",
      "ALTER TABLE Goals DROP;"
    ],
    correctIndex: 0,
    tables: ["Goals"],
    explanation:
      "DROP TABLE מוחק את הטבלה עצמה. DELETE מוחק רשומות אך משאיר את הטבלה."
  },
  {
    id: "q8",
    type: "predict",
    level: 2,
    prompt: "מה תהיה טבלת התוצאה של השאילתה הבאה?",
    sql:
      "SELECT Teams.team_name, COUNT(Goals.goal_id) AS total\nFROM Teams\nJOIN Goals ON Teams.team_id = Goals.goal_team\nGROUP BY Teams.team_name\nHAVING COUNT(Goals.goal_id) >= 2\nORDER BY total DESC, Teams.team_name ASC;",
    options: [
      {
        headers: ["team_name", "total"],
        rows: [["מכבי תל אביב", 2]]
      },
      {
        headers: ["team_name", "total"],
        rows: [
          ["מכבי תל אביב", 2],
          ["מכבי חיפה", 2]
        ]
      },
      {
        headers: ["team_name", "total"],
        rows: [
          ["מכבי חיפה", 2],
          ["מכבי תל אביב", 2]
        ]
      },
      {
        headers: ["team_name", "total"],
        rows: [["הפועל באר שבע", 2]]
      }
    ],
    correctIndex: 0,
    tables: ["Teams", "Goals"],
    explanation:
      "למכבי תל אביב יש שני שערים (זהבי דקה 12 ו-80). לשאר הקבוצות יש לכל היותר שער אחד. לכן רק מכבי תל אביב עומדת ב-HAVING."
  },
  {
    id: "q9",
    type: "fill",
    level: 2,
    prompt: "השלימו כך שהשאילתה תציג את שמות השחקנים והקבוצות שלהם מהעיר חיפה.",
    code:
      "SELECT Players.player_name, Teams.team_name\nFROM Players\nJOIN Teams ON Players.{{1}} = Teams.{{2}}\nWHERE Teams.team_city = \"{{3}}\";",
    blanks: [
      {
        options: ["player_team", "player_id", "player_age", "player_position"],
        answer: "player_team"
      },
      {
        options: ["team_id", "team_name", "team_city", "team_founded"],
        answer: "team_id"
      },
      {
        options: ["חיפה", "תל אביב", "באר שבע", "ירושלים"],
        answer: "חיפה"
      }
    ],
    tables: ["Players", "Teams"],
    explanation:
      "החיבור בין Players ל-Teams מתבצע על player_team מול team_id. לאחר מכן מסננים לפי עיר חיפה."
  },
  {
    id: "q10",
    type: "write_query",
    level: 2,
    prompt: "איזו שאילתה תחזיר את שמות האצטדיונים עם קיבולת מעל 20000, ממוינים מהגדול לקטן?",
    options: [
      "SELECT stadium_name, stadium_capacity\nFROM Stadiums\nWHERE stadium_capacity > 20000\nORDER BY stadium_capacity DESC;",
      "SELECT stadium_name, stadium_capacity\nFROM Stadiums\nWHERE stadium_capacity >= 20000\nORDER BY stadium_capacity ASC;",
      "SELECT stadium_name\nFROM Stadiums\nWHERE stadium_capacity > 20000\nORDER BY stadium_capacity ASC;",
      "SELECT DISTINCT stadium_name, stadium_capacity\nFROM Teams\nWHERE stadium_capacity > 20000\nORDER BY stadium_capacity DESC;"
    ],
    correctIndex: 0,
    tables: ["Stadiums"],
    explanation:
      "צריך לסנן קיבולת מעל 20000 ולמיין מהגדול לקטן (DESC). הטבלה הנכונה היא Stadiums."
  },
  {
    id: "q11",
    type: "compare",
    level: 3,
    prompt:
      "שלושה תלמידים כתבו שאילתה שמחזירה פעם אחת את שמות הקבוצות שהבקיעו שער במגרש 'בלומפילד'. מי כתב נכון?",
    students: [
      {
        name: "נועה",
        sql:
          "SELECT DISTINCT Teams.team_name\nFROM Teams\nJOIN Goals ON Teams.team_id = Goals.goal_team\nJOIN Matches ON Goals.goal_match = Matches.match_id\nJOIN Stadiums ON Matches.match_stadium = Stadiums.stadium_id\nWHERE Stadiums.stadium_name = \"בלומפילד\";"
      },
      {
        name: "ירין",
        sql:
          "SELECT Teams.team_name\nFROM Teams\nJOIN Goals ON Teams.team_id = Goals.goal_team\nWHERE Goals.goal_match = 1000;"
      },
      {
        name: "ליאב",
        sql:
          "SELECT DISTINCT Teams.team_name\nFROM Teams\nJOIN Matches ON Teams.team_id = Matches.match_home\nWHERE Matches.match_stadium = 100;"
      }
    ],
    options: ["נועה", "ירין", "ליאב"],
    correctIndex: 0,
    tables: ["Teams", "Goals", "Matches", "Stadiums"],
    explanation:
      "צריך להגיע לאצטדיון דרך Matches, לחבר Goals כדי לזהות מי הבקיע, ולהחזיר DISTINCT כדי למנוע כפילויות. לכן השאילתה של נועה נכונה."
  },
  {
    id: "q12",
    type: "predict",
    level: 3,
    prompt: "מה תהיה טבלת התוצאה של השאילתה הבאה?",
    sql:
      "SELECT Teams.team_name, AVG(Players.player_age) AS avg_age\nFROM Teams\nJOIN Players ON Teams.team_id = Players.player_team\nGROUP BY Teams.team_name\nHAVING AVG(Players.player_age) >= 30\nORDER BY avg_age DESC;",
    options: [
      {
        headers: ["team_name", "avg_age"],
        rows: [
          ["הפועל תל אביב", 34],
          ["מכבי תל אביב", 29.3]
        ]
      },
      {
        headers: ["team_name", "avg_age"],
        rows: [
          ["הפועל תל אביב", 34],
          ["הפועל באר שבע", 29.5]
        ]
      },
      {
        headers: ["team_name", "avg_age"],
        rows: [["הפועל תל אביב", 34]]
      },
      {
        headers: ["team_name", "avg_age"],
        rows: [
          ["מכבי תל אביב", 29.3],
          ["הפועל תל אביב", 34]
        ]
      }
    ],
    correctIndex: 2,
    tables: ["Teams", "Players"],
    explanation:
      "הממוצע של הפועל תל אביב הוא 34 ולכן עומד ב-HAVING >= 30. למכבי תל אביב הממוצע 29.3 ולכן לא נכנסת. לכן רק שורה אחת."
  },
  {
    id: "q13",
    type: "write_query",
    level: 3,
    prompt: "איזו שאילתה תחזיר את שמות השחקנים שלא כבשו אף שער?",
    options: [
      "SELECT player_name\nFROM Players\nWHERE player_id NOT IN (SELECT goal_player FROM Goals);",
      "SELECT DISTINCT player_name\nFROM Players\nJOIN Goals ON Players.player_id = Goals.goal_player;",
      "SELECT player_name\nFROM Players\nWHERE player_id IN (SELECT goal_player FROM Goals);",
      "SELECT player_name\nFROM Players\nJOIN Goals ON Players.player_id = Goals.goal_team;"
    ],
    correctIndex: 0,
    tables: ["Players", "Goals"],
    explanation:
      "שחקנים שלא כבשו הם כאלה שה-id שלהם לא מופיע ב-Goals.goal_player. לכן NOT IN הוא הנכון."
  },
  {
    id: "q14",
    type: "dml",
    level: 3,
    prompt: "עדכנו את כל השחקנים של מכבי נתניה כך שהגיל שלהם יעלה ב-1. איזו פקודה נכונה?",
    options: [
      "UPDATE Players\nSET player_age = player_age + 1\nWHERE player_team = 6;",
      "UPDATE Players\nSET player_age = player_age + 1\nWHERE player_team = (SELECT team_id FROM Teams WHERE team_city = \"נתניה\");",
      "UPDATE Teams\nSET team_founded = team_founded + 1\nWHERE team_id = 6;",
      "UPDATE Players\nSET player_age = player_age + 1\nWHERE player_id IN (SELECT team_id FROM Teams WHERE team_name = \"מכבי נתניה\");"
    ],
    correctIndex: 0,
    tables: ["Players", "Teams"],
    explanation:
      "בנתונים ידוע שמכבי נתניה היא team_id=6, ולכן עדכון לפי player_team=6 הוא הנכון. שאר האפשרויות או בטבלה לא נכונה או עם תת-שאילתה שגויה."
  },
  {
    id: "q15",
    type: "compare",
    level: 3,
    prompt:
      "שלושה תלמידים כתבו שאילתה שמחזירה פעם אחת את שמות האצטדיונים בעיר תל אביב. מי כתב נכון?",
    students: [
      {
        name: "אורי",
        sql:
          "SELECT DISTINCT stadium_name\nFROM Stadiums\nWHERE stadium_city = \"תל אביב\";"
      },
      {
        name: "שני",
        sql:
          "SELECT stadium_name\nFROM Stadiums\nWHERE stadium_city = \"תל אביב\";"
      },
      {
        name: "דניאל",
        sql:
          "SELECT DISTINCT stadium_name\nFROM Teams\nWHERE team_city = \"תל אביב\";"
      }
    ],
    options: ["אורי", "שני", "דניאל"],
    correctIndex: 0,
    tables: ["Stadiums"],
    explanation:
      "כדי לקבל כל אצטדיון פעם אחת צריך DISTINCT ועל הטבלה Stadiums. שאלה זו עוסקת באצטדיונים, לכן אורי נכון."
  }
];

function shuffle(list) {
  const array = [...list];
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function prepareQuestions() {
  const byLevel = {
    1: baseQuestions.filter((q) => q.level === 1),
    2: baseQuestions.filter((q) => q.level === 2),
    3: baseQuestions.filter((q) => q.level === 3)
  };

  const ordered = [
    ...shuffle(byLevel[1]),
    ...shuffle(byLevel[2]),
    ...shuffle(byLevel[3])
  ];

  return ordered.map((question) => {
    if (question.type === "fill") {
      const blanks = question.blanks.map((blank) => ({
        ...blank,
        options: shuffle(blank.options)
      }));
      return { ...question, blanks };
    }

    if (Array.isArray(question.options)) {
      const withIndex = question.options.map((option, idx) => ({
        option,
        isCorrect: idx === question.correctIndex
      }));
      const shuffled = shuffle(withIndex);
      const correctIndex = shuffled.findIndex((item) => item.isCorrect);
      return {
        ...question,
        options: shuffled.map((item) => item.option),
        correctIndex
      };
    }

    return question;
  });
}

function formatLevel(level) {
  return "⭐".repeat(level);
}

function parseCode(codeText) {
  const fragments = [];
  const regex = /\{\{(\d+)\}\}/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(codeText)) !== null) {
    if (match.index > lastIndex) {
      fragments.push({ type: "text", value: codeText.slice(lastIndex, match.index) });
    }

    fragments.push({ type: "blank", index: Number(match[1]) - 1 });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < codeText.length) {
    fragments.push({ type: "text", value: codeText.slice(lastIndex) });
  }

  return fragments;
}

function Table({ headers, rows, compact }) {
  return (
    <table className={compact ? "mini-table" : "data-table"}>
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, idx) => (
          <tr key={idx}>
            {row.map((cell, cellIdx) => (
              <td key={cellIdx}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function DatabaseModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h3>טבלאות מסד הנתונים (כדורגל)</h3>
          <button className="ghost" onClick={onClose} type="button">
            סגור
          </button>
        </div>
        <div className="modal-content">
          <section>
            <h4>Teams</h4>
            <Table
              headers={["team_id", "team_name", "team_city", "team_founded"]}
              rows={DB.Teams.map((t) => [t.team_id, t.team_name, t.team_city, t.team_founded])}
            />
          </section>
          <section>
            <h4>Players</h4>
            <Table
              headers={["player_id", "player_name", "player_position", "player_age", "player_team"]}
              rows={DB.Players.map((p) => [p.player_id, p.player_name, p.player_position, p.player_age, p.player_team])}
            />
          </section>
          <section>
            <h4>Stadiums</h4>
            <Table
              headers={["stadium_id", "stadium_name", "stadium_city", "stadium_capacity"]}
              rows={DB.Stadiums.map((s) => [s.stadium_id, s.stadium_name, s.stadium_city, s.stadium_capacity])}
            />
          </section>
          <section>
            <h4>Matches</h4>
            <Table
              headers={["match_id", "match_date", "match_home", "match_away", "match_stadium"]}
              rows={DB.Matches.map((m) => [m.match_id, m.match_date, m.match_home, m.match_away, m.match_stadium])}
            />
          </section>
          <section>
            <h4>Goals</h4>
            <Table
              headers={["goal_id", "goal_match", "goal_player", "goal_minute", "goal_team"]}
              rows={DB.Goals.map((g) => [g.goal_id, g.goal_match, g.goal_player, g.goal_minute, g.goal_team])}
            />
          </section>
          <section className="relations">
            <h4>קשרים</h4>
            <ul>
              {RELATIONS.map((rel) => (
                <li key={rel}>{rel}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

function StartScreen({ onStart }) {
  return (
    <section className="start">
      <div className="start-hero">
        <p className="kicker">משחק הכנה לבגרות ב-SQL</p>
        <h1>אליפות ה-SQL — הכנה למבחן</h1>
        <p className="subtitle">
          15 שאלות מדויקות בסגנון הבגרות (שאלות 7–9) על מסד נתונים של ליגת כדורגל.
        </p>
        <button className="primary" onClick={onStart} type="button">
          התחל משחק
        </button>
      </div>
      <div className="start-db">
        <details open>
          <summary>טבלאות מסד הנתונים (לחצו לפתיחה/סגירה)</summary>
          <div className="table-grid">
            <div>
              <h4>Teams</h4>
              <Table
                compact
                headers={["team_id", "team_name", "team_city", "team_founded"]}
                rows={DB.Teams.map((t) => [t.team_id, t.team_name, t.team_city, t.team_founded])}
              />
            </div>
            <div>
              <h4>Players</h4>
              <Table
                compact
                headers={["player_id", "player_name", "player_position", "player_age", "player_team"]}
                rows={DB.Players.map((p) => [p.player_id, p.player_name, p.player_position, p.player_age, p.player_team])}
              />
            </div>
            <div>
              <h4>Stadiums</h4>
              <Table
                compact
                headers={["stadium_id", "stadium_name", "stadium_city", "stadium_capacity"]}
                rows={DB.Stadiums.map((s) => [s.stadium_id, s.stadium_name, s.stadium_city, s.stadium_capacity])}
              />
            </div>
            <div>
              <h4>Matches</h4>
              <Table
                compact
                headers={["match_id", "match_date", "match_home", "match_away", "match_stadium"]}
                rows={DB.Matches.map((m) => [m.match_id, m.match_date, m.match_home, m.match_away, m.match_stadium])}
              />
            </div>
            <div>
              <h4>Goals</h4>
              <Table
                compact
                headers={["goal_id", "goal_match", "goal_player", "goal_minute", "goal_team"]}
                rows={DB.Goals.map((g) => [g.goal_id, g.goal_match, g.goal_player, g.goal_minute, g.goal_team])}
              />
            </div>
          </div>
          <div className="relations">
            <h4>קשרים</h4>
            <ul>
              {RELATIONS.map((rel) => (
                <li key={rel}>{rel}</li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </section>
  );
}

function OptionCard({ selected, onSelect, children, disabled }) {
  return (
    <button
      type="button"
      className={`option ${selected ? "selected" : ""}`}
      onClick={onSelect}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

function ProgressBar({ current, total }) {
  const percentage = Math.round((current / total) * 100);
  return (
    <div className="progress">
      <div className="progress-meta">
        <span>
          שאלה {current} מתוך {total}
        </span>
        <span>{percentage}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

function RelevantTables({ tables }) {
  if (!tables || tables.length === 0) return null;

  return (
    <div className="relevant-tables">
      <h4>טבלאות רלוונטיות לשאלה</h4>
      <div className="table-accordion">
        {tables.map((tableName) => (
          <details key={tableName}>
            <summary>{tableName}</summary>
            {tableName === "Teams" && (
              <Table
                compact
                headers={["team_id", "team_name", "team_city", "team_founded"]}
                rows={DB.Teams.map((t) => [t.team_id, t.team_name, t.team_city, t.team_founded])}
              />
            )}
            {tableName === "Players" && (
              <Table
                compact
                headers={["player_id", "player_name", "player_position", "player_age", "player_team"]}
                rows={DB.Players.map((p) => [p.player_id, p.player_name, p.player_position, p.player_age, p.player_team])}
              />
            )}
            {tableName === "Stadiums" && (
              <Table
                compact
                headers={["stadium_id", "stadium_name", "stadium_city", "stadium_capacity"]}
                rows={DB.Stadiums.map((s) => [s.stadium_id, s.stadium_name, s.stadium_city, s.stadium_capacity])}
              />
            )}
            {tableName === "Matches" && (
              <Table
                compact
                headers={["match_id", "match_date", "match_home", "match_away", "match_stadium"]}
                rows={DB.Matches.map((m) => [m.match_id, m.match_date, m.match_home, m.match_away, m.match_stadium])}
              />
            )}
            {tableName === "Goals" && (
              <Table
                compact
                headers={["goal_id", "goal_match", "goal_player", "goal_minute", "goal_team"]}
                rows={DB.Goals.map((g) => [g.goal_id, g.goal_match, g.goal_player, g.goal_minute, g.goal_team])}
              />
            )}
          </details>
        ))}
      </div>
    </div>
  );
}

function Game() {
  const [questions, setQuestions] = useState(() => prepareQuestions());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState("game");
  const [selected, setSelected] = useState(null);
  const [fillAnswers, setFillAnswers] = useState({});
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);
  const [showTables, setShowTables] = useState(false);

  const totalQuestions = questions.length;
  const current = questions[currentIndex];

  useEffect(() => {
    setSelected(null);
    setFillAnswers({});
    setAnswered(false);
    setIsCorrect(false);
  }, [currentIndex]);

  const levelPoints = LEVEL_POINTS[current.level];

  function handleCheck() {
    if (answered) return;

    let correct = false;

    if (current.type === "fill") {
      const allAnswered = current.blanks.every((_, idx) => fillAnswers[idx]);
      if (!allAnswered) {
        return;
      }
      correct = current.blanks.every((blank, idx) => fillAnswers[idx] === blank.answer);
    } else {
      correct = selected === current.correctIndex;
    }

    let earned = 0;
    let bonus = 0;
    if (correct) {
      earned = levelPoints;
      if (streak >= 1) {
        bonus = 3;
        earned += bonus;
      }
    }

    setAnswered(true);
    setIsCorrect(correct);
    setScore((prev) => prev + earned);
    setStreak((prev) => (correct ? prev + 1 : 0));
    setHistory((prev) => [
      ...prev,
      {
        id: current.id,
        type: current.type,
        level: current.level,
        correct,
        earned,
        bonus
      }
    ]);
  }

  function handleNext() {
    if (currentIndex === totalQuestions - 1) {
      setPhase("end");
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  }

  function handleRestart() {
    setQuestions(prepareQuestions());
    setCurrentIndex(0);
    setSelected(null);
    setFillAnswers({});
    setAnswered(false);
    setIsCorrect(false);
    setScore(0);
    setStreak(0);
    setHistory([]);
    setPhase("game");
  }

  function renderOption(option) {
    if (option && option.headers) {
      return <Table headers={option.headers} rows={option.rows} compact />;
    }
    return <pre className="sql">{option}</pre>;
  }

  function renderQuestionBody() {
    if (current.type === "schema_tf") {
      return <p className="statement">{current.statement}</p>;
    }

    if (current.type === "predict") {
      return (
        <div className="prompt-block">
          <pre className="sql">{current.sql}</pre>
        </div>
      );
    }

    if (current.type === "fill") {
      const fragments = parseCode(current.code);
      return (
        <div className="prompt-block">
          <pre className="sql fill-code">
            {fragments.map((fragment, idx) => {
              if (fragment.type === "text") {
                return <span key={idx}>{fragment.value}</span>;
              }
              const blank = current.blanks[fragment.index];
              const value = fillAnswers[fragment.index] || "";
              return (
                <select
                  key={`blank-${idx}`}
                  className={`blank-select ${value ? "filled" : ""}`}
                  value={value}
                  onChange={(event) =>
                    setFillAnswers((prev) => ({
                      ...prev,
                      [fragment.index]: event.target.value
                    }))
                  }
                >
                  <option value="">____</option>
                  {blank.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              );
            })}
          </pre>
        </div>
      );
    }

    if (current.type === "compare") {
      return (
        <div className="prompt-block">
          {current.students.map((student) => (
            <div key={student.name} className="student">
              <div className="student-name">{student.name}</div>
              <pre className="sql">{student.sql}</pre>
            </div>
          ))}
        </div>
      );
    }

    return null;
  }

  function renderOptions() {
    if (current.type === "fill") {
      return null;
    }

    return (
      <div className="options">
        {current.options.map((option, idx) => (
          <OptionCard
            key={idx}
            selected={selected === idx}
            onSelect={() => setSelected(idx)}
            disabled={answered}
          >
            {renderOption(option)}
          </OptionCard>
        ))}
      </div>
    );
  }

  function renderFeedback() {
    if (!answered) return null;

    return (
      <div className={`feedback ${isCorrect ? "correct" : "incorrect"}`}>
        <div className="feedback-icon">{isCorrect ? "✓" : "✗"}</div>
        <div>
          <strong>{isCorrect ? "תשובה נכונה!" : "תשובה שגויה"}</strong>
          <p>{current.explanation}</p>
          {!isCorrect && current.type === "fill" && (
            <p>
              התשובה הנכונה: {current.blanks.map((blank) => blank.answer).join(" , ")}
            </p>
          )}
          {!isCorrect && current.type !== "fill" && (
            <div>
              <p className="highlight">התשובה הנכונה:</p>
              <div className="correct-option">{renderOption(current.options[current.correctIndex])}</div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const canCheck = useMemo(() => {
    if (answered) return false;
    if (current.type === "fill") {
      return current.blanks.every((_, idx) => fillAnswers[idx]);
    }
    return selected !== null;
  }, [answered, current, selected, fillAnswers]);

  if (phase === "end") {
    const baseScore = history.reduce((sum, item) => sum + (item.earned - item.bonus), 0);
    const bonusScore = history.reduce((sum, item) => sum + item.bonus, 0);
    const successRate = Math.round((baseScore / 150) * 100);
    const typeStats = Object.values(QUESTION_TYPES).map((label) => {
      const typeKey = Object.keys(QUESTION_TYPES).find((key) => QUESTION_TYPES[key] === label);
      const items = history.filter((item) => item.type === typeKey);
      const correctCount = items.filter((item) => item.correct).length;
      return {
        label,
        correct: correctCount,
        total: items.length
      };
    });

    return (
      <section className="end">
        <h2>סיימתם את המשחק!</h2>
        <div className="score-card">
          <div>
            <p>ציון בסיסי</p>
            <h3>{baseScore} / 150</h3>
          </div>
          <div>
            <p>בונוס רצף</p>
            <h3>+{bonusScore}</h3>
          </div>
          <div>
            <p>ציון סופי</p>
            <h3>{score}</h3>
          </div>
          <div>
            <p>אחוז הצלחה</p>
            <h3>{successRate}%</h3>
          </div>
        </div>
        <div className="stats">
          <h4>חלוקה לפי סוג שאלה</h4>
          <div className="stats-grid">
            {typeStats.map((stat) => (
              <div key={stat.label} className="stat">
                <span>{stat.label}</span>
                <strong>
                  {stat.correct} / {stat.total}
                </strong>
              </div>
            ))}
          </div>
        </div>
        <button className="primary" onClick={handleRestart} type="button">
          שחק שוב
        </button>
      </section>
    );
  }

  return (
    <section className="game">
      <div className="top-bar">
        <div>
          <p className="kicker">סבב שאלות</p>
          <h2>שאלה {currentIndex + 1}</h2>
          <p className="meta">
            {QUESTION_TYPES[current.type]} · רמת קושי {formatLevel(current.level)} · {levelPoints} נק'
          </p>
        </div>
        <div className="score">
          <div>
            <span>ניקוד</span>
            <strong>{score}</strong>
          </div>
          <div>
            <span>רצף</span>
            <strong>{streak}</strong>
          </div>
          <div>
            <span>בונוס</span>
            <strong>{streak >= 1 ? "+3" : "0"}</strong>
          </div>
        </div>
      </div>

      <ProgressBar current={currentIndex + 1} total={totalQuestions} />

      <div className="card">
        <div className="card-header">
          <p className="prompt">{current.prompt}</p>
          <button className="ghost" type="button" onClick={() => setShowTables(true)}>
            הצג טבלאות
          </button>
        </div>

        {renderQuestionBody()}
        {renderOptions()}

        <RelevantTables tables={current.tables} />

        <div className="actions">
          <button className="primary" type="button" disabled={!canCheck} onClick={handleCheck}>
            בדוק תשובה
          </button>
          <button className="ghost" type="button" disabled={!answered} onClick={handleNext}>
            {currentIndex === totalQuestions - 1 ? "לסיום" : "לשאלה הבאה"}
          </button>
        </div>

        {renderFeedback()}
      </div>

      <DatabaseModal open={showTables} onClose={() => setShowTables(false)} />

      <button className="floating" type="button" onClick={() => setShowTables(true)}>
        📋 טבלאות
      </button>
    </section>
  );
}

function App() {
  const [phase, setPhase] = useState("start");

  return (
    <main className="container">
      {phase === "start" ? <StartScreen onStart={() => setPhase("game")} /> : <Game />}
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
