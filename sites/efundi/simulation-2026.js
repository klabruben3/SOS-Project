(() => {
  "use strict";

  // Fixed snapshot of the fictional student's record on 30 November 2026 (SAST).
  const modules = [
    {
      code: "CMPG211", name: "Object Oriented Programming", participation: "77%",
      first: "9 Jun · 75%", second: "2 Jul · not taken", result: 76,
      assessments: [
        ["Class tests", "10 Feb: 72%, 18 Feb: 76%, 4 Mar: 73%, 11 Mar: 78%, 18 Mar: 68%, 25 Mar: 74%, 6 May: 79%, 13 May: 72%"],
        ["Tutorial tests", "11 Feb: 80%, 24 Feb: 84%, 27 Feb: 78%, 3 Mar: 87%, 25 Mar: 79%, 27 Mar: 83%, 12 May: 81%"],
        ["3 Mar · Inheritance practical", "86%"],
        ["7 Apr · Semester test", "70%"],
        ["21 Apr · Serialization assignment", "84%"],
      ],
    },
    {
      code: "MTHS211", name: "Multivariable Calculus I / Engineering Analysis", participation: "68%",
      first: "4 Jun · 48%", second: "2 Jul · 70%", result: 69,
      assessments: [
        ["February–May · Eight Friday tutorial tests", "80% average"],
        ["19 Mar · Big Test 1", "65%"],
        ["2 Apr · Semester test", "66%"],
        ["7 May · Big Test 2", "70%"],
      ],
    },
    {
      code: "STTN215", name: "Probability and Sampling Theory", participation: "69%",
      first: "18 Jun · 50%", second: "13 Jul · 66%", result: 68,
      assessments: [
        ["5 Mar · Class Test 1", "64%"],
        ["19 Mar · Class Test 2", "70%"],
        ["7 Apr · Semester assessment", "61%"],
        ["12 May · Test 4", "71%"],
        ["February–May · Tutorials and eFundi", "75%"],
      ],
    },
    {
      code: "MTHS221", name: "Multivariable Calculus II", participation: "68%",
      first: "28 Oct · 48%", second: "7 Dec · planned", assessmentPending: true,
      projection: { exam: 66, result: 67 },
      assessments: [
        ["12 Aug · Class Test 1", "71%"],
        ["26 Aug · Tutorial test", "78%"],
        ["9 Sep · Class Test 2", "64%"],
        ["16 Sep · Semester test", "65%"],
        ["8 Oct · Class Test 3", "63%"],
        ["15 Oct · Tutorial test", "74%"],
      ],
    },
    {
      code: "CMPG222", name: "Data Analytics", participation: "77.26%",
      first: "11 Nov · 72%", second: "3 Dec · not planned", result: 75,
      assessments: [
        ["31 Jul–16 Oct · Nine quizzes", "69–84%"],
        ["31 Jul–16 Oct · Nine practicals", "70–88%"],
        ["21 Sep · Semester test", "70%"],
      ],
    },
    {
      code: "STTN225", name: "Statistical Inference and Data Analysis", participation: "72%",
      first: "30 Oct · 64%", second: "1 Dec · not planned", result: 68,
      assessments: [
        ["5 Aug · Class Test 1", "68%"],
        ["25 Aug · Class Test 2", "72%"],
        ["11 Sep · R practical", "24/30 (80%)"],
        ["5 Oct · Semester test", "70%"],
        ["20 Oct · Class Test 3", "70%"],
      ],
    },
    {
      code: "WVNS221", name: "Science, Technology and Society", participation: "Continuous assessment",
      first: "No central exam", second: "—", result: 75,
      assessments: [
        ["7 Aug–18 Sep · Seven eFundi tests", "70%, 76%, 72%, 80%, 75%, 71%, 74%"],
        ["9 Oct · Group assignment", "76%"],
      ],
    },
  ];

  const sittings = [
    ["STTN225", "Tue 1 Dec · 14:00 · PC-J6 G01", "Second opportunity listed. This student keeps the 68% first-opportunity result."],
    ["CMPG222", "Thu 3 Dec · 14:00 · PC-G4 201", "Second opportunity listed. This student keeps the 75% first-opportunity result."],
    ["MTHS221", "Mon 7 Dec · 09:00 · PC-E5 B02", "Second opportunity planned. Exam and final marks are pending in this snapshot."],
  ];
  const timetable = "https://studies.nwu.ac.za/sites/studies.nwu.ac.za/files/files/exams/2026.Exam_.Sem2_.Opp2_.PC_.24Nov.pdf";

  const host = document.createElement("div");
  host.id = "sos-efundi-simulation-2026";
  const shadow = host.attachShadow({ mode: "open" });
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`
    :host {
      position: fixed;
      inset: auto 16px 16px auto;
      z-index: 1000;
      color: #19263d;
      color-scheme: light;
      font: 14px/1.5 system-ui, sans-serif;
    }
    * { box-sizing: border-box; }
    .launcher {
      width: min(740px, calc(100vw - 32px));
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      pointer-events: none;
    }
    .launcher > summary, .panel { pointer-events: auto; }
    summary { cursor: pointer; }
    .launcher > summary {
      display: list-item;
      width: max-content;
      max-width: 100%;
      padding: 10px 16px;
      border: 1px solid #183b6c;
      border-radius: 8px;
      background: #183b6c;
      color: #fff;
      font-weight: 650;
    }
    .panel {
      position: absolute;
      right: 0;
      bottom: calc(100% + 8px);
      width: 100%;
      max-height: min(75vh, 660px);
      overflow: auto;
      overscroll-behavior: contain;
      padding: 18px;
      border: 1px solid #bbc8da;
      border-radius: 10px;
      background: #fff;
      box-shadow: 0 12px 35px #19263d30;
    }
    h2, h3, p { margin: 0 0 8px; }
    h2 { font-size: 20px; }
    h3 { margin-top: 16px; font-size: 16px; }
    .label { color: #804309; font-weight: 700; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; min-width: 520px; border-collapse: collapse; }
    caption { text-align: left; font-weight: 650; padding-bottom: 4px; }
    th, td { padding: 7px 8px; text-align: left; border-bottom: 1px solid #dce4ee; }
    th { font-weight: 650; }
    ul { margin: 6px 0 10px; padding-left: 20px; }
    li + li { margin-top: 4px; }
    .course { padding: 6px 0; border-bottom: 1px solid #dce4ee; }
    a { color: #184c88; }
  `);
  shadow.adoptedStyleSheets = [sheet];

  const add = (parent, tag, text, className) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    parent.append(element);
    return element;
  };

  const launcher = add(shadow, "details", undefined, "launcher");
  add(launcher, "summary", "SOS · 2026 student simulation");
  const panel = add(launcher, "section", undefined, "panel");
  const heading = add(panel, "h2", "Second-year student · 2026");
  heading.id = "sos-2026-heading";
  panel.setAttribute("aria-labelledby", heading.id);
  add(panel, "p", "Fictional practice scenario · 30 November 2026 snapshot", "label");
  add(panel, "p", "Potchefstroom · South African time. All student marks are simulated. Assessment dates are scenario details.");
  add(panel, "h3", "December second opportunities");
  const schedule = add(panel, "ul");
  for (const [code, date, note] of sittings) {
    const item = add(schedule, "li");
    add(item, "strong", `${code} · ${date}`);
    add(item, "div", note);
  }
  const source = add(panel, "a", "NWU Potchefstroom exam timetable (PDF)");
  source.href = timetable;
  source.target = "_blank";
  source.rel = "noopener noreferrer";

  add(panel, "h3", "Module results");
  const table = add(add(panel, "div", undefined, "table-wrap"), "table");
  add(table, "caption", "Simulated results as of 30 November");
  const header = add(add(table, "thead"), "tr");
  for (const label of ["Module", "Participation", "First opportunity", "Second opportunity", "Final"]) {
    add(header, "th", label).scope = "col";
  }
  const rows = add(table, "tbody");
  for (const module of modules) {
    const row = add(rows, "tr");
    add(row, "th", module.code).scope = "row";
    for (const value of [module.participation, module.first, module.second, module.assessmentPending ? "Pending" : `${module.result}%`]) {
      add(row, "td", value);
    }
  }

  const projected = modules.find((module) => module.projection);
  const average = modules.reduce((total, module) => total + (module.result ?? module.projection.result), 0) / modules.length;
  add(panel, "p", `Earlier scenario projection · ${projected.code} second exam ${projected.projection.exam}%, final ${projected.projection.result}%. Projected year average ${average.toFixed(1)}%.`);
  add(panel, "h3", "Assessment details");
  for (const module of modules) {
    const course = add(panel, "details", undefined, "course");
    add(course, "summary", `${module.code} · ${module.name}`);
    const assessments = add(course, "ul");
    for (const [label, result] of module.assessments) {
      add(assessments, "li", `${label} · ${result}`);
    }
  }

  launcher.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && launcher.open) {
      launcher.open = false;
      launcher.querySelector("summary").focus();
    }
  });
  document.body.append(host);
})();
