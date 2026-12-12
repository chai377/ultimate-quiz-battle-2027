import React, { useEffect, useState } from "react";
import "./style.css";

const QUESTION_TIME = 60;

const rounds = [
  { name: "ROUND 01", start: 0, end: 7, code: "NEXUS25" },
  { name: "ROUND 02", start: 7, end: 14, code: "CYBER50" },
  { name: "ROUND 03", start: 14, end: 20, code: null }
];

const questions = [
  {
    type: "technical",
    title: "ALGORITHM COMPLEXITY CHALLENGE",
    question: "An outer loop doubles its counter until it exceeds n. An inner loop executes n times during every outer iteration. Find the overall time complexity.",
    answer: ["o(n log n)", "n log n", "o(nlogn)"],
    explanation: "The outer loop runs log₂n times and the inner loop n times. Complexity is O(n log n)."
  },
  {
    type: "sudoku",
    title: "SUDOKU — DIAGONAL DECRYPTION",
    question: "Find R1C1, R2C2 and R3C3. Enter all three digits in exact order.",
    answer: "578",
    grid: [
      [0,3,4,6,7,8,9,1,2],
      [6,0,2,1,9,5,3,4,8],
      [1,9,0,3,4,2,5,6,7],
      [8,5,9,7,6,1,4,2,3],
      [4,2,6,8,5,3,7,9,1],
      [7,1,3,9,2,4,8,5,6],
      [9,6,1,5,3,7,2,8,4],
      [2,8,7,4,1,9,6,3,5],
      [3,4,5,2,8,6,1,7,9]
    ],
    explanation: "The missing diagonal values are 5, 7 and 8."
  },
  {
    type: "logos",
    title: "FOUR LOGO FUSION — LEVEL 01",
    question: "Four real brand logos are merged together. Identify all four. Exact spelling is compulsory.",
    logos: [
      {
        name: "Ferrari",
        urls: [
          "https://commons.wikimedia.org/wiki/Special:FilePath/Ferrari-badge.jpg"
        ]
      },
      {
        name: "Domino's",
        urls: [
          "https://commons.wikimedia.org/wiki/Special:FilePath/Domino%27s_2025_%28symbol%29.svg",
          "https://commons.wikimedia.org/wiki/Special:FilePath/Domino%27s%20pizza%20logo.svg"
        ]
      },
      {
        name: "Mastercard",
        urls: [
          "https://cdn.simpleicons.org/mastercard"
        ]
      },
      {
        name: "Louis Vuitton",
        urls: [
          "https://commons.wikimedia.org/wiki/Special:FilePath/LV_Monogram.svg",
          "https://commons.wikimedia.org/wiki/Special:FilePath/Louis_Vuitton_SVG_Monogram_Logo.svg"
        ]
      }
    ],
    answerGroups: [
      ["ferrari"],
      ["dominos", "domino's", "domino"],
      ["mastercard", "master card"],
      ["louis vuitton", "louisvuitton", "lv"]
    ],
    explanation: "The four logos are Ferrari, Domino's, Mastercard and Louis Vuitton."
  },
  {
    type: "join",
    title: "PICTURE DECRYPTION — IP ADDRESS",
    question: "Combine the three visual clues in the correct sequence. Identify the technical term.",
    clues: ["👁️", "🫛", "📍"],
    answer: ["ip address"],
    explanation: "Eye + Pea + Address = IP Address."
  },
  {
    type: "captcha",
    title: "HALF-CUT WORDING DECODER",
    question: "Only half of the wording is displayed. Figure out the complete phrase.",
    captcha: "DISTRIBUTED SYSTEMS",
    half: "top",
    answer: ["distributed systems", "distributed system"],
    explanation: "The complete phrase is Distributed Systems."
  },
  {
    type: "word",
    title: "TECHNICAL WORD RECONSTRUCTION",
    question: "Identify and type the complete computer-science word.",
    wordPart: "INTEROPER...",
    answer: ["interoperability"],
    explanation: "Interoperability means different systems can exchange and use information."
  },
  {
    type: "sudoku",
    title: "SUDOKU — MATRIX DECRYPTION",
    question: "Find R4C4, R5C5 and R6C6. Enter the three digits in exact order.",
    answer: "754",
    grid: [
      [5,3,4,6,7,8,9,1,2],
      [6,7,2,1,9,5,3,4,8],
      [1,9,8,3,4,2,5,6,7],
      [8,5,9,0,6,1,4,2,3],
      [4,2,6,8,0,3,7,9,1],
      [7,1,3,9,2,0,8,5,6],
      [9,6,1,5,3,7,2,8,4],
      [2,8,7,4,1,9,6,3,5],
      [3,4,5,2,8,6,1,7,9]
    ],
    explanation: "The missing diagonal values are 7, 5 and 4."
  },
  {
    type: "mcq",
    title: "DATABASE TRANSACTION ANALYSIS",
    question: "Which concurrency-control protocol ensures conflict serializability using growing and shrinking lock phases?",
    options: [
      "Timestamp Ordering",
      "Two-Phase Locking",
      "Optimistic Concurrency Control",
      "Multiversion Concurrency Control"
    ],
    answer: ["two-phase locking"],
    explanation: "Two-Phase Locking uses a growing phase and a shrinking phase."
  },
  {
    type: "join",
    title: "PICTURE DECRYPTION — RECURSION",
    question: "Identify the computer science concept represented by a process that refers back to itself.",
    clues: ["🔁", "🔄"],
    answer: ["recursion"],
    explanation: "Recursion is a process in which a function calls itself."
  },
  {
    type: "logos",
    title: "TECHNOLOGY LOGO FUSION — LEVEL 02",
    question: "Identify all three technology logos. Any order is accepted.",
    logos: [
      {
        name: "GitHub",
        urls: [
          "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
        ]
      },
      {
        name: "OWASP ZAP",
        urls: [
          "https://commons.wikimedia.org/wiki/Special:FilePath/OWASP_ZAP_logo.svg",
          "https://www.zaproxy.org/img/zap-by-owasp.png"
        ]
      },
      {
        name: "Apache NetBeans",
        urls: [
          "https://netbeans.apache.org/_/images/apache-netbeans.svg",
          "https://netbeans.apache.org/_/images/apache-netbeansx1024.png"
        ]
      }
    ],
    answerGroups: [
      ["github", "git hub"],
      ["owasp zap", "zap"],
      ["apache netbeans", "netbeans"]
    ],
    explanation: "The three identities are GitHub, OWASP ZAP and Apache NetBeans."
  },

  // QUESTION 11 — NEW MATRIX PUZZLE
  {
    type: "matrix",
    title: "MATRIX CHALLENGE — MAGIC TOTAL",
    question: "Fill in the four missing numbers. Use each digit from 1 to 9 only once. Every row and every column must have a total of 15. Enter the missing digits in row order.",
    grid: [
      [8, 0, 6],
      [0, 5, 0],
      [4, 0, 2]
    ],
    answer: "1379",
    explanation: "The completed matrix is 8, 1, 6 / 3, 5, 7 / 4, 9, 2. Every row and every column totals 15."
  },
  {
    type: "captcha",
    title: "HALF-CUT WORDING — FINAL DECODER",
    question: "Only half of the wording is shown. Identify the full phrase.",
    captcha: "VIRTUAL MEMORY",
    half: "bottom",
    answer: ["virtual memory"],
    explanation: "The complete phrase is Virtual Memory."
  },
  {
    type: "mcq",
    title: "ALGORITHM COMPLEXITY TRAP",
    question: "Which algorithm selects the minimum-weight edge that does not create a cycle while constructing an MST?",
    options: [
      "Prim's Algorithm",
      "Dijkstra's Algorithm",
      "Kruskal's Algorithm",
      "Floyd-Warshall Algorithm"
    ],
    answer: ["kruskal's algorithm"],
    explanation: "Kruskal's algorithm selects edges in increasing weight order without creating cycles."
  },
  {
    type: "logic",
    title: "SEQUENCE DECRYPTION",
    question: "Find the next number: 2, 6, 12, 20, 30, 42, __",
    answer: ["56"],
    explanation: "The differences are 4, 6, 8, 10, 12 and 14. Answer: 56."
  },
  {
    type: "mcq",
    title: "OPERATING SYSTEMS — ADVANCED",
    question: "Which page-replacement algorithm can exhibit Belady's anomaly?",
    options: [
      "LRU",
      "FIFO",
      "Optimal Page Replacement",
      "None of these"
    ],
    answer: ["fifo"],
    explanation: "FIFO can exhibit Belady's anomaly."
  },

  // QUESTION 16 — BINARY SEARCH PICTURE CLUE
  {
    type: "join",
    title: "PICTURE DECRYPTION — BINARY SEARCH",
    question: "Combine the three picture clues in the correct order to identify the computer science concept.",
    clues: ["🐝", "🦵", "🔍"],
    answer: ["binary search", "binarysearch"],
    explanation: "The bee and leg provide the sound-based picture clue, while the magnifying glass represents searching. The intended answer is Binary Search."
  },
  {
    type: "logic",
    title: "LOGIC GRID — CODE BREAKER",
    question: "A three-digit code follows these clues: 682 — one digit correct and correctly placed; 614 — one correct but wrongly placed; 206 — two correct but wrongly placed; 738 — none correct; 780 — one correct but wrongly placed. Find the code.",
    answer: ["042"],
    explanation: "The correct code is 042."
  },
  {
    type: "technical",
    title: "NETWORK SUBNET CHALLENGE",
    question: "An IPv4 network uses subnet mask /26. How many usable host addresses are available?",
    answer: ["62"],
    explanation: "2⁶ − 2 = 62 usable host addresses."
  },
  {
    type: "technical",
    title: "HEAP STRUCTURE ANALYSIS",
    question: "A min-heap contains 4, 9, 7, 15, 12, 10, 8. What is the new root after deleting the minimum and restoring the heap?",
    answer: ["7"],
    explanation: "After deleting 4, the new root becomes 7."
  },

  // QUESTION 20 — NEW ADVANCED DBMS QUESTION
  {
    type: "dbms",
    title: "DATABASE QUERY — ADVANCED CHALLENGE",
    question: "An Employee table contains the records shown below. Study the SQL query and determine how many departments will appear in the output.",
    records: [
      ["IT", "45000"],
      ["IT", "32000"],
      ["IT", "28000"],
      ["HR", "40000"],
      ["HR", "25000"],
      ["Sales", "35000"],
      ["Sales", "38000"]
    ],
    sql: "SELECT Department, COUNT(*)\nFROM Employee\nWHERE Salary > 30000\nGROUP BY Department\nHAVING COUNT(*) >= 2;",
    answer: ["2"],
    explanation: "IT has two employees earning more than 30000. Sales also has two. HR has only one. Therefore, two departments appear in the output."
  }
];

const rules = [
  "There are 20 challenges divided into 3 rounds.",
  "Every question has 60 seconds.",
  "The timer resets for every new question.",
  "Solve the image puzzle to reveal the next round password.",
  "Type the revealed password to unlock the next round.",
  "All logos must be identified for full marks.",
  "Correct spelling is compulsory.",
  "Correct answer: +1 point.",
  "Partially identified logos or starting Sudoku digit: +0.5 points.",
  "Incorrect answer: −0.25 points.",
  "Time expired: −1 point.",
  "No mobile phones, smartwatches or outside assistance are allowed."
];

const puzzleImages = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
    <defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="#21104c"/><stop offset="1" stop-color="#071a36"/></linearGradient></defs>
    <rect width="300" height="300" fill="url(#a)"/>
    <g fill="none" stroke="#7c5cff" opacity=".65" stroke-width="2">
      <path d="M0 40H300 M0 80H300 M0 220H300 M0 260H300"/>
      <path d="M40 0V300 M80 0V300 M220 0V300 M260 0V300"/>
      <path d="M0 0L300 300 M300 0L0 300"/>
    </g>
    <circle cx="150" cy="145" r="84" fill="#301a70" stroke="#9a80ff" stroke-width="5"/>
    <path d="M108 135V112a42 42 0 0 1 84 0v23" fill="none" stroke="#d7c8ff" stroke-width="13"/>
    <rect x="91" y="130" width="118" height="94" rx="15" fill="#8a5cff" stroke="#d7c8ff" stroke-width="5"/>
    <circle cx="150" cy="169" r="13" fill="#fff"/>
    <path d="M150 180v22" stroke="#fff" stroke-width="9"/>
    <g fill="#d8d0ff"><circle cx="48" cy="48" r="7"/><circle cx="250" cy="50" r="7"/><circle cx="45" cy="250" r="7"/><circle cx="255" cy="250" r="7"/></g>
    <text x="150" y="282" text-anchor="middle" fill="#fff" font-size="13" font-family="Arial" letter-spacing="3">SECURITY ACCESS</text>
  </svg>`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
    <defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="#082c51"/><stop offset="1" stop-color="#160d45"/></linearGradient></defs>
    <rect width="300" height="300" fill="url(#b)"/>
    <g stroke="#37c9ff" stroke-width="3" fill="none" opacity=".75">
      <path d="M0 70H75L110 105H190L225 70H300"/>
      <path d="M0 225H75L110 190H190L225 225H300"/>
      <path d="M150 0V65 M150 235V300"/>
      <circle cx="75" cy="70" r="8"/><circle cx="225" cy="70" r="8"/><circle cx="75" cy="225" r="8"/><circle cx="225" cy="225" r="8"/>
    </g>
    <circle cx="150" cy="145" r="86" fill="#142c62" stroke="#53d5ff" stroke-width="5"/>
    <path d="M150 75L207 99V143C207 184 181 210 150 226C119 210 93 184 93 143V99Z" fill="#2563eb" stroke="#a5eaff" stroke-width="5"/>
    <path d="M122 147L143 168L181 121" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="150" y="282" text-anchor="middle" fill="#fff" font-size="13" font-family="Arial" letter-spacing="3">NETWORK SYSTEM</text>
  </svg>`
];

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[.,!?]/g, "");
}

function LogoImage({ logo, index, total }) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  const sources = logo.urls;

  const fourPositions = [
    { top: "0%", left: "1%", rotate: "-11deg" },
    { top: "0%", left: "43%", rotate: "10deg" },
    { top: "38%", left: "5%", rotate: "9deg" },
    { top: "38%", left: "45%", rotate: "-10deg" }
  ];

  const threePositions = [
    { top: "0%", left: "1%", rotate: "-10deg" },
    { top: "0%", left: "43%", rotate: "10deg" },
    { top: "38%", left: "23%", rotate: "-5deg" }
  ];

  const position = total === 4
    ? fourPositions[index]
    : threePositions[index];

  function tryNextSource() {
    if (sourceIndex < sources.length - 1) {
      setSourceIndex(value => value + 1);
    } else {
      setFailed(true);
    }
  }

  return (
    <div
      className="fusion-logo-wrap"
      style={{
        position: "absolute",
        top: position.top,
        left: position.left,
        width: "55%",
        height: "62%",
        transform: `rotate(${position.rotate})`,
        zIndex: index + 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "12px",
        boxSizing: "border-box",
        background: "#ffffff",
        border: "2px solid rgba(130,100,255,.65)",
        borderRadius: "18px",
        boxShadow: "0 8px 25px rgba(0,0,0,.35)",
        overflow: "hidden"
      }}
    >
      {!failed ? (
        <img
          key={sources[sourceIndex]}
          src={sources[sourceIndex]}
          alt="Mystery brand symbol"
          onError={tryNextSource}
          loading="eager"
          referrerPolicy="no-referrer"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            display: "block",
            filter: "none",
            opacity: 1
          }}
        />
      ) : (
        <div style={{
          color: "#222",
          fontSize: "12px",
          textAlign: "center"
        }}>
          Image failed to load
        </div>
      )}
    </div>
  );
}

function Visual({ q }) {
  if (q.type === "matrix") {
    return (
      <div className="visual-panel">
        <div className="visual-label">3 × 3 MAGIC MATRIX</div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            width: "min(100%, 270px)",
            aspectRatio: "1",
            margin: "0 auto",
            border: "3px solid #e8c5ff",
            background: "rgba(10, 6, 18, .95)"
          }}
        >
          {q.grid.flatMap((row, r) =>
            row.map((cell, c) => (
              <div
                key={`${r}-${c}`}
                style={{
                  display: "grid",
                  placeItems: "center",
                  border: "1px solid rgba(214, 181, 238, .5)",
                  color: cell === 0 ? "#ffd28c" : "#f8f0ff",
                  background: cell === 0
                    ? "rgba(176, 76, 236, .25)"
                    : "transparent",
                  font: "700 clamp(25px, 5vw, 38px) Orbitron, sans-serif",
                  textShadow: cell === 0 ? "0 0 12px #d78aff" : "none"
                }}
              >
                {cell === 0 ? "?" : cell}
              </div>
            ))
          )}
        </div>

        <p style={{
          marginTop: "15px",
          color: "#ffd28c",
          fontWeight: 700
        }}>
          ROW TOTAL = 15 | COLUMN TOTAL = 15
        </p>
      </div>
    );
  }

  if (q.type === "dbms") {
    return (
      <div className="visual-panel">
        <div className="visual-label">EMPLOYEE TABLE</div>

        <div style={{ overflowX: "auto" }}>
          <table style={{
            width: "100%",
            maxWidth: "440px",
            margin: "0 auto 20px",
            borderCollapse: "collapse",
            color: "#f5efff",
            fontSize: "15px"
          }}>
            <thead>
              <tr>
                {["Department", "Salary"].map(item => (
                  <th key={item} style={{
                    padding: "10px",
                    border: "1px solid #9c70c7",
                    color: "#ffd28c"
                  }}>
                    {item}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {q.records.map((record, i) => (
                <tr key={i}>
                  {record.map((value, j) => (
                    <td key={j} style={{
                      padding: "9px",
                      border: "1px solid rgba(205,143,255,.3)"
                    }}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="visual-label">SQL QUERY</div>
        <pre style={{
          width: "100%",
          overflowX: "auto",
          padding: "16px",
          margin: "0 auto",
          textAlign: "left",
          whiteSpace: "pre-wrap",
          overflowWrap: "anywhere",
          color: "#e8c5ff",
          background: "rgba(5,5,14,.85)",
          border: "1px solid rgba(202,145,255,.4)",
          borderRadius: "8px",
          fontSize: "clamp(11px, 2vw, 14px)",
          lineHeight: 1.7
        }}>
          {q.sql}
        </pre>
      </div>
    );
  }

  if (q.type === "sudoku") {
    return (
      <div className="visual-panel">
        <div className="visual-label">ADVANCED 9 × 9 MATRIX</div>
        <div className="sudoku-grid">
          {q.grid.flatMap((row, r) =>
            row.map((cell, c) => (
              <div
                key={`${r}-${c}`}
                className={[
                  "sudoku-cell",
                  (c + 1) % 3 === 0 && c !== 8 ? "thick-right" : "",
                  (r + 1) % 3 === 0 && r !== 8 ? "thick-bottom" : "",
                  cell === 0 ? "empty-cell" : ""
                ].join(" ")}
              >
                {cell === 0 ? "?" : cell}
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (q.type === "logos") {
    return (
      <div className="visual-panel logo-panel">
        <div className="visual-label">REAL BRAND LOGOS</div>

        <div
          className="logo-fusion"
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "470px",
            height: "290px",
            margin: "18px auto 10px",
            overflow: "hidden"
          }}
        >
          {q.logos.map((logo, i) => (
            <LogoImage
              key={logo.name}
              logo={logo}
              index={i}
              total={q.logos.length}
            />
          ))}
        </div>

        <div className="logo-caption">
          IDENTIFY EVERY LOGO — NO BRAND NAMES SHOWN
        </div>
      </div>
    );
  }

  if (q.type === "join") {
    return (
      <div className="visual-panel">
        <div className="visual-label">PICTURE CONNECTION</div>
        <div className="picture-equation emoji-equation">
          {q.clues.map((clue, i) => (
            <React.Fragment key={`${clue}-${i}`}>
              <div className="emoji-clue">{clue}</div>
              {i < q.clues.length - 1 && (
                <div className="plus-symbol">+</div>
              )}
            </React.Fragment>
          ))}
          <div className="equals-symbol">= ?</div>
        </div>
        <div className="logo-caption">DECODE THE VISUAL RELATIONSHIP</div>
      </div>
    );
  }

  if (q.type === "captcha") {
    const isBottom = q.half === "bottom";
    const clipId = `clip-${q.captcha.replace(/\s/g, "")}`;

    return (
      <div className="visual-panel captcha-panel">
        <div className="visual-label">HALF-DIVIDED WORDING</div>
        <div className="captcha-image">
          <svg viewBox="0 0 540 100">
            <defs>
              <clipPath id={clipId}>
                <rect
                  x="0"
                  y={isBottom ? "50" : "0"}
                  width="540"
                  height="50"
                />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              <text
                x="270"
                y="65"
                textAnchor="middle"
                fill="white"
                fontSize="36"
                fontWeight="900"
                fontFamily="monospace"
                letterSpacing="3"
              >
                {q.captcha}
              </text>
            </g>
            <line
              x1="12"
              y1="50"
              x2="528"
              y2="50"
              stroke="#8a70ff"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
          </svg>
        </div>
        <div className="captcha-note">
          {isBottom ? "BOTTOM HALF DISPLAYED" : "TOP HALF DISPLAYED"}
        </div>
      </div>
    );
  }

  if (q.type === "word") {
    return (
      <div className="visual-panel word-panel">
        <div className="visual-label">COMPLETE THE TECHNICAL TERM</div>
        <div className="word-display">{q.wordPart}</div>
      </div>
    );
  }

  return null;
}

function ImagePuzzle({ puzzleIndex, onSolved }) {
  const [tiles, setTiles] = useState([]);
  const [selected, setSelected] = useState(null);
  const [solved, setSolved] = useState(false);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    const shuffled = Array.from({ length: 9 }, (_, i) => i);

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    if (shuffled.every((value, i) => value === i)) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }

    setTiles(shuffled);
    setSelected(null);
    setSolved(false);
    setMoves(0);
  }, [puzzleIndex]);

  const imageUrl =
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(puzzleImages[puzzleIndex])}`;

  function clickTile(index) {
    if (solved) return;

    if (selected === null) {
      setSelected(index);
      return;
    }

    if (selected === index) {
      setSelected(null);
      return;
    }

    const updated = [...tiles];
    [updated[selected], updated[index]] = [
      updated[index],
      updated[selected]
    ];

    setTiles(updated);
    setSelected(null);
    setMoves(value => value + 1);

    if (updated.every((value, i) => value === i)) {
      setSolved(true);
      onSolved();
    }
  }

  return (
    <div className="puzzle-card">
      <div className="puzzle-heading">
        <span>IMAGE RECONSTRUCTION</span>
        <span>3 × 3 TILE PUZZLE</span>
      </div>

      <p className="puzzle-instruction">
        Reconstruct the original picture. Select one tile, then select another tile to swap their positions.
      </p>

      <div className="puzzle-grid">
        {tiles.map((piece, index) => {
          const row = Math.floor(piece / 3);
          const col = piece % 3;

          return (
            <button
              key={index}
              type="button"
              className={`puzzle-piece ${selected === index ? "puzzle-selected" : ""}`}
              onClick={() => clickTile(index)}
              disabled={solved}
              aria-label={`Puzzle tile ${index + 1}`}
              style={{
                backgroundImage: `url("${imageUrl}")`,
                backgroundSize: "300% 300%",
                backgroundPosition: `${col * 50}% ${row * 50}%`
              }}
            />
          );
        })}
      </div>

      <div className="puzzle-footer">
        <span>SWAPS: {moves}</span>
        <span>{solved ? "IMAGE RECONSTRUCTED" : "SELECT TWO TILES"}</span>
      </div>

      {solved && (
        <>
          <div className="puzzle-success">
            <strong>PICTURE SOLVED!</strong>
            <p>Your access code has been unlocked.</p>
          </div>
          <div className="puzzle-code">
            <small>YOUR ROUND ACCESS CODE</small>
            <strong>{rounds[puzzleIndex].code}</strong>
          </div>
        </>
      )}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [teamName, setTeamName] = useState("");
  const [acceptedRules, setAcceptedRules] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [showExplanation, setShowExplanation] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [puzzleSolved, setPuzzleSolved] = useState(false);

  const currentQuestion = questions[questionIndex];

  const currentRound = rounds.find(
    round => questionIndex >= round.start && questionIndex < round.end
  ) || rounds[2];

  const questionNumberInRound = questionIndex - currentRound.start + 1;
  const progress = ((questionIndex + 1) / questions.length) * 100;

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  useEffect(() => {
    if (screen !== "quiz" || submitted) return;

    if (timeLeft <= 0) {
      setSubmitted(true);
      setShowExplanation(true);
      setFeedback("TIME EXPIRED −1");
      setScore(old => old - 1);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(old => old - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [screen, timeLeft, submitted]);

  useEffect(() => {
    if (screen !== "countdown") return;

    if (countdown === 0) {
      const timer = setTimeout(() => setScreen("quiz"), 700);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCountdown(value => value - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [screen, countdown]);

  function resetQuestion(nextIndex) {
    setQuestionIndex(nextIndex);
    setAnswer("");
    setSelectedOption("");
    setSubmitted(false);
    setFeedback("");
    setShowExplanation(false);
    setTimeLeft(QUESTION_TIME);
  }

  function moveForward() {
    const nextIndex = questionIndex + 1;

    if (nextIndex >= questions.length) {
      setScreen("result");
      return;
    }

    if (nextIndex === currentRound.end && currentRound.code) {
      setPuzzleSolved(false);
      setPasswordInput("");
      setPasswordError("");
      setScreen("gate");
      return;
    }

    resetQuestion(nextIndex);
  }

  function submitAnswer(event) {
    event.preventDefault();

    const userAnswer =
      currentQuestion.type === "mcq" ? selectedOption : answer;

    if (submitted || !userAnswer.trim()) return;

    const cleanAnswer = normalize(userAnswer);
    const digitsOnly = cleanAnswer.replace(/[^0-9]/g, "");

    let points = -0.25;
    let message = "INCORRECT ANSWER −0.25";

    if (currentQuestion.type === "sudoku") {
      if (digitsOnly === currentQuestion.answer) {
        points = 1;
        message = "CORRECT ANSWER +1";
      } else if (
        digitsOnly.length > 0 &&
        digitsOnly[0] === currentQuestion.answer[0]
      ) {
        points = 0.5;
        message = "PARTIALLY RIGHT +0.5";
      }
    } else if (currentQuestion.type === "matrix") {
      if (digitsOnly === currentQuestion.answer) {
        points = 1;
        message = "CORRECT ANSWER +1";
      }
    } else if (currentQuestion.type === "logos") {
      const matched = currentQuestion.answerGroups.filter(group =>
        group.some(name => cleanAnswer.includes(normalize(name)))
      );

      if (matched.length === currentQuestion.answerGroups.length) {
        points = 1;
        message = "ALL LOGOS IDENTIFIED +1";
      } else if (matched.length > 0) {
        points = 0.5;
        message = "PARTIAL LOGO IDENTIFICATION +0.5";
      }
    } else if (
      currentQuestion.answer.map(normalize).includes(cleanAnswer)
    ) {
      points = 1;
      message = "CORRECT ANSWER +1";
    }

    setSubmitted(true);
    setShowExplanation(true);
    setScore(old => old + points);
    setFeedback(message);
  }

  function unlockRound(event) {
    event.preventDefault();

    if (!puzzleSolved) {
      setPasswordError("Solve the picture puzzle first.");
      return;
    }

    const codeIndex = questionIndex < 7 ? 0 : 1;
    const correctCode = rounds[codeIndex].code;

    if (normalize(passwordInput) === normalize(correctCode)) {
      const nextIndex = currentRound.end;
      setPasswordError("");
      resetQuestion(nextIndex);
      setScreen("quiz");
    } else {
      setPasswordError("Incorrect access code. Try again.");
    }
  }

  function startQuiz() {
    setScore(0);
    setTimeLeft(QUESTION_TIME);
    resetQuestion(0);
    setCountdown(3);
    setScreen("countdown");
  }

  function restart() {
    setTeamName("");
    setAcceptedRules(false);
    setScore(0);
    setTimeLeft(QUESTION_TIME);
    resetQuestion(0);
    setScreen("home");
  }

  return (
    <main className="app-shell">
      <div className="storm-grid"/>
      <div className="storm-glow glow-one"/>
      <div className="storm-glow glow-two"/>
      <div className="lightning lightning-one"/>
      <div className="lightning lightning-two"/>

      <header className="topbar">
        <div className="brand-mark">BB</div>
        <div>
          <div className="brand-name">BRAIN BATTLE</div>
          <div className="brand-subtitle">INTER-COLLEGIATE IT CHALLENGE</div>
        </div>
      </header>

      {screen === "home" && (
        <section className="screen hero-screen">
          <div className="eyebrow">THINK • TACKLE • TRIUMPH</div>
          <h1>THE ULTIMATE<br/><span>BRAIN BATTLE</span></h1>
          <p className="hero-description">
            Twenty challenges. Three rounds. One test of precision, logic and technical intelligence.
          </p>
          <div className="hero-stats">
            <div><strong>20</strong><small>CHALLENGES</small></div>
            <div><strong>03</strong><small>ROUNDS</small></div>
            <div><strong>60</strong><small>SECONDS / QUESTION</small></div>
          </div>
          <div className="entry-card">
            <label htmlFor="teamName">ENTER YOUR PARTICIPANT NAME</label>
            <input
              id="teamName"
              value={teamName}
              onChange={e => setTeamName(e.target.value)}
              placeholder="Type your name here..."
              maxLength={35}
            />
            <button
              className="primary-button"
              disabled={!teamName.trim()}
              onClick={() => setScreen("rules")}
            >
              CONTINUE →
            </button>
          </div>
        </section>
      )}

      {screen === "rules" && (
        <section className="screen content-screen">
          <div className="eyebrow">BEFORE THE BATTLE BEGINS</div>
          <h2>MISSION <span>PROTOCOL</span></h2>
          <p className="muted">Participant: {teamName}</p>
          <div className="rules-card">
            {rules.map((rule, i) => (
              <div className="rule-row" key={i}>
                <span className="rule-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p>{rule}</p>
              </div>
            ))}
          </div>
          <label className="agreement">
            <input
              type="checkbox"
              checked={acceptedRules}
              onChange={e => setAcceptedRules(e.target.checked)}
            />
            <span>I have read the instructions and agree to follow the rules.</span>
          </label>
          <button
            className="primary-button"
            disabled={!acceptedRules}
            onClick={startQuiz}
          >
            ENTER THE BATTLE →
          </button>
        </section>
      )}

      {screen === "countdown" && (
        <section className="screen countdown-screen">
          <div className="eyebrow">BRAIN BATTLE PRESENTS</div>
          <h1>GET READY,<br/><span>{teamName}</span></h1>
          <p className="countdown-message">YOUR CHALLENGE BEGINS IN</p>
          <div className="countdown-number">
            {countdown === 0 ? "START!" : countdown}
          </div>
          <p className="countdown-footer">
            THINK FAST. STAY FOCUSED. WIN THE BATTLE.
          </p>
        </section>
      )}

      {screen === "quiz" && (
        <section className="screen quiz-screen">
          <div className="quiz-topline">
            <div>
              <div className="eyebrow">{currentRound.name} / {teamName}</div>
              <h2>{currentQuestion.title}</h2>
            </div>
            <div className={`timer ${timeLeft <= 5 ? "timer-danger" : ""}`}>
              <span>QUESTION TIME</span>
              <strong>{formatTime(timeLeft)}</strong>
              <small>60 SECONDS</small>
            </div>
          </div>

          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }}/>
          </div>

          <div className="question-meta">
            <span>QUESTION {questionNumberInRound} / {currentRound.end - currentRound.start}</span>
            <span>OVERALL {questionIndex + 1} / {questions.length}</span>
            <span>SCORE {score.toFixed(2)}</span>
          </div>

          <article className="question-card">
            <div className="question-number">
              CHALLENGE {String(questionIndex + 1).padStart(2, "0")}
            </div>
            <h3>{currentQuestion.question}</h3>
            <Visual q={currentQuestion}/>

            <form onSubmit={submitAnswer} className="answer-form">
              <label>
                {currentQuestion.type === "mcq"
                  ? "SELECT THE CORRECT OPTION"
                  : "ENTER YOUR ANSWER"}
              </label>

              {currentQuestion.type === "mcq" ? (
                <div className="mcq-options">
                  {currentQuestion.options.map((option, i) => (
                    <label
                      className={`mcq-option ${selectedOption === option ? "selected-option" : ""}`}
                      key={i}
                    >
                      <input
                        type="radio"
                        name="mcq-answer"
                        value={option}
                        checked={selectedOption === option}
                        disabled={submitted}
                        onChange={e => setSelectedOption(e.target.value)}
                      />
                      <span>{String.fromCharCode(65 + i)}.</span>
                      {option}
                    </label>
                  ))}
                </div>
              ) : (
                <input
                  value={answer}
                  onChange={e => setAnswer(e.target.value)}
                  disabled={submitted}
                  autoComplete="off"
                  placeholder={
                    currentQuestion.type === "logos"
                      ? "Enter all logo names..."
                      : currentQuestion.type === "matrix"
                        ? "Enter four missing digits in order..."
                        : "Type your answer..."
                  }
                />
              )}

              {!submitted ? (
                <button
                  className="primary-button"
                  type="submit"
                  disabled={
                    currentQuestion.type === "mcq"
                      ? !selectedOption
                      : !answer.trim()
                  }
                >
                  SUBMIT ANSWER →
                </button>
              ) : (
                <div className={`feedback ${
                  feedback.includes("+1")
                    ? "correct"
                    : feedback.includes("PARTIAL")
                      ? "partial"
                      : "incorrect"
                }`}>
                  {feedback}
                </div>
              )}
            </form>

            {showExplanation && (
              <div className="explanation">
                <strong>CHALLENGE REVIEW</strong>
                <p>{currentQuestion.explanation}</p>
              </div>
            )}

            {submitted && (
              <button className="next-button" onClick={moveForward}>
                NEXT CHALLENGE →
              </button>
            )}
          </article>
        </section>
      )}

      {screen === "gate" && (
        <section className="screen content-screen gate-screen">
          <div className="eyebrow">ROUND COMPLETED</div>
          <h2>CRACK THE <span>ACCESS GATE</span></h2>
          <p className="muted">
            You have completed {questionIndex < 7 ? "ROUND 01" : "ROUND 02"}.
            Solve the image puzzle to discover the next round's code.
          </p>

          <ImagePuzzle
            key={questionIndex < 7 ? "puzzle-one" : "puzzle-two"}
            puzzleIndex={questionIndex < 7 ? 0 : 1}
            onSolved={() => {
              setPuzzleSolved(true);
              setPasswordError("");
            }}
          />

          <form className="entry-card gate-entry" onSubmit={unlockRound}>
            <label htmlFor="password">TYPE THE DISCOVERED ACCESS CODE</label>
            <input
              id="password"
              value={passwordInput}
              onChange={e => setPasswordInput(e.target.value)}
              placeholder={
                puzzleSolved
                  ? "Enter discovered code..."
                  : "Solve the puzzle first..."
              }
              autoComplete="off"
              disabled={!puzzleSolved}
            />
            {passwordError && (
              <p className="error-text">{passwordError}</p>
            )}
            <button
              className="primary-button"
              type="submit"
              disabled={!passwordInput.trim() || !puzzleSolved}
            >
              CRACK THE NEXT LEVEL →
            </button>
          </form>
        </section>
      )}

      {screen === "result" && (
        <section className="screen content-screen result-screen">
          <div className="eyebrow">COMPETITION COMPLETED</div>
          <h1>BATTLE <span>COMPLETE</span></h1>
          <div className="result-card">
            <small>FINAL PARTICIPANT SCORE</small>
            <strong>{score.toFixed(2)} <em>/ 20</em></strong>
            <p>{teamName}</p>
          </div>
          <h2 className="stay-tuned">STAY TUNED</h2>
          <p className="muted">
            Your performance will be reviewed by the event coordinators. Qualification results will be announced separately.
          </p>
          <button className="primary-button" onClick={restart}>
            RETURN TO HOME
          </button>
        </section>
      )}

      <footer className="footer">
        <span>BRAIN BATTLE</span>
        <span>THINK • TACKLE • TRIUMPH</span>
      </footer>
    </main>
  );
}