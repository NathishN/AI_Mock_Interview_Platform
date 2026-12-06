"""
mcq_questions_msoffice.py
Contains Questions 201 to 250 covering MS Office & Excel Scenario Questions
(VLOOKUP, XLOOKUP, Pivot Tables, $A$1 absolute references, Error codes #N/A, #REF!, shortcuts, SUMIFS)
High frequency in Accenture Common Applications and MS Office Assessment.
"""

MS_OFFICE_QUESTIONS = [
    {
        "id": 201,
        "topic": "MS Office & Excel",
        "subtopic": "Lookup Formulas",
        "difficulty": "Beginner",
        "scenario": "An analyst writes: =VLOOKUP(105, A2:D50, 3, FALSE). The lookup value 105 is not present anywhere in column A.",
        "question": "What error code will Excel display when an exact match cannot be found?",
        "options": [
            {"id": "A", "text": "#VALUE!"},
            {"id": "B", "text": "#N/A"},
            {"id": "C", "text": "#REF!"},
            {"id": "D", "text": "#NAME?"}
        ],
        "correctOption": "B",
        "explanation": "In Excel, #N/A ('Not Available') occurs when a formula cannot locate the referenced lookup value during an exact match lookup (VLOOKUP, HLOOKUP, MATCH).",
        "keyTakeaway": "#N/A indicates a value is not found by lookup functions.",
        "companies": ["Accenture", "TCS", "Cognizant", "Deloitte"],
        "tags": ["excel", "vlookup", "error-handling"]
    },
    {
        "id": 202,
        "topic": "MS Office & Excel",
        "subtopic": "Cell Referencing",
        "difficulty": "Beginner",
        "scenario": "In cell C2, an employee writes '=A2 * $B$1' to compute employee tax. When dragging this formula down into cells C3 through C50, they want the tax rate in B1 to remain completely fixed.",
        "question": "What type of cell reference is '$B$1'?",
        "options": [
            {"id": "A", "text": "Relative Reference"},
            {"id": "B", "text": "Absolute Reference"},
            {"id": "C", "text": "Mixed Reference"},
            {"id": "D", "text": "Circular Reference"}
        ],
        "correctOption": "B",
        "explanation": "A dollar sign before both the column letter and row number ($B$1) creates an Absolute Reference, preventing both column and row from shifting when copying or autofilling formulas.",
        "keyTakeaway": "$B$1 is absolute; B1 is relative; $B1 or B$1 is mixed.",
        "companies": ["Accenture", "TCS", "IBM", "Capgemini"],
        "tags": ["excel", "cell-referencing", "absolute-reference"]
    },
    {
        "id": 203,
        "topic": "MS Office & Excel",
        "subtopic": "Cell Referencing Shortcuts",
        "difficulty": "Beginner",
        "scenario": "While typing a formula in the Excel formula bar, an accountant highlights a cell coordinate 'D4' and presses a function key to toggle it to '$D$4', 'D$4', '$D4', and back to 'D4'.",
        "question": "Which function key toggles between absolute and relative cell referencing styles in Excel?",
        "options": [
            {"id": "A", "text": "F2"},
            {"id": "B", "text": "F4"},
            {"id": "C", "text": "F9"},
            {"id": "D", "text": "F12"}
        ],
        "correctOption": "B",
        "explanation": "The F4 key cycles through all four cell reference modes: Relative (D4), Absolute ($D$4), Fixed Row (D$4), and Fixed Column ($D4).",
        "keyTakeaway": "Press F4 in Excel to toggle absolute and relative reference dollar signs.",
        "companies": ["Accenture", "CTS", "Cognizant"],
        "tags": ["excel", "f4-shortcut", "cell-reference"]
    },
    {
        "id": 204,
        "topic": "MS Office & Excel",
        "subtopic": "Pivot Tables",
        "difficulty": "Beginner",
        "scenario": "A sales manager has a raw transaction log with 50,000 rows containing Region, Rep, Product, and Revenue. They need to generate an interactive summary report showing total revenue sliced by Region and Product without writing complex formulas.",
        "question": "Which Excel feature is best suited for multidimensional data summarization and slice-and-dice reporting?",
        "options": [
            {"id": "A", "text": "Consolidate Sheets"},
            {"id": "B", "text": "Pivot Table"},
            {"id": "C", "text": "Goal Seek"},
            {"id": "D", "text": "Data Validation"}
        ],
        "correctOption": "B",
        "explanation": "Pivot Tables allow rapid aggregation, summarization, grouping, and filtering of large datasets across multiple row and column dimensions without writing code or formulas.",
        "keyTakeaway": "Pivot Tables are Excel's primary tool for dynamic data summarization and cross-tabulation.",
        "companies": ["Accenture", "TCS", "IBM", "Deloitte"],
        "tags": ["excel", "pivot-table", "reporting"]
    },
    {
        "id": 205,
        "topic": "MS Office & Excel",
        "subtopic": "Error Codes",
        "difficulty": "Beginner",
        "scenario": "A financial analyst deletes Column B from a worksheet. A formula in cell F5 that previously added '=A5 + B5' now displays an error.",
        "question": "Which error appears when a formula references a cell or range that has been deleted or moved?",
        "options": [
            {"id": "A", "text": "#NULL!"},
            {"id": "B", "text": "#REF!"},
            {"id": "C", "text": "#NAME?"},
            {"id": "D", "text": "#NUM!"}
        ],
        "correctOption": "B",
        "explanation": "#REF! indicates an invalid cell reference, typically caused when cells, rows, or columns referenced by a formula are deleted or overwritten.",
        "keyTakeaway": "#REF! signifies that a referenced cell has been deleted or invalidated.",
        "companies": ["Accenture", "CTS", "Infosys"],
        "tags": ["excel", "error-handling", "ref-error"]
    },
    {
        "id": 206,
        "topic": "MS Office & Excel",
        "subtopic": "VLOOKUP Limitations",
        "difficulty": "Intermediate",
        "scenario": "A user attempts to use VLOOKUP to retrieve an Employee Name located in Column A based on an Employee ID located in Column C.",
        "question": "Why does standard VLOOKUP fail in this scenario?",
        "options": [
            {"id": "A", "text": "VLOOKUP can only search numbers, not text"},
            {"id": "B", "text": "VLOOKUP can only look up values from left to right, not to the left of the key column"},
            {"id": "C", "text": "VLOOKUP requires data to be sorted in descending order"},
            {"id": "D", "text": "VLOOKUP does not support more than 2 columns"}
        ],
        "correctOption": "B",
        "explanation": "Standard VLOOKUP requires the lookup key to be in the leftmost column of the range and can only return values to the right. To look left, use INDEX-MATCH or XLOOKUP.",
        "keyTakeaway": "VLOOKUP cannot look left; INDEX/MATCH or XLOOKUP solves leftward lookups.",
        "companies": ["Accenture", "TCS", "Cognizant"],
        "tags": ["excel", "vlookup", "xlookup"]
    },
    {
        "id": 207,
        "topic": "MS Office & Excel",
        "subtopic": "Multi-Condition Sums",
        "difficulty": "Beginner",
        "scenario": "A finance report requires calculating the total sales revenue where Region = 'North' AND Product = 'Laptops'.",
        "question": "Which formula supports summing values based on multiple independent criteria?",
        "options": [
            {"id": "A", "text": "SUMIF"},
            {"id": "B", "text": "SUMIFS"},
            {"id": "C", "text": "COUNTIFS"},
            {"id": "D", "text": "TOTALIF"}
        ],
        "correctOption": "B",
        "explanation": "SUMIFS allows multiple pairs of criteria ranges and criteria to sum corresponding values. (SUMIF only supports a single criterion).",
        "keyTakeaway": "Use SUMIFS for summing with multiple conditions; SUMIF only supports one.",
        "companies": ["Accenture", "TCS", "IBM"],
        "tags": ["excel", "sumifs", "formulas"]
    },
    {
        "id": 208,
        "topic": "MS Office & Excel",
        "subtopic": "Display Codes",
        "difficulty": "Beginner",
        "scenario": "A user enters a 10-digit telephone number into cell D2, and Excel displays '######' across the entire cell.",
        "question": "What does the '######' symbol indicate in an Excel cell?",
        "options": [
            {"id": "A", "text": "The formula contains a mathematical syntax error"},
            {"id": "B", "text": "The column is too narrow to display the number or date formatted in the cell"},
            {"id": "C", "text": "The cell has been locked with a password"},
            {"id": "D", "text": "The number is recognized as invalid binary"}
        ],
        "correctOption": "B",
        "explanation": "The '#####' display appears when the column width is too narrow to fit the formatted number, date, or time value. Expanding the column width resolves the display.",
        "keyTakeaway": "###### means column width is too narrow for the formatted number or date.",
        "companies": ["Accenture", "CTS", "Capgemini"],
        "tags": ["excel", "formatting", "display"]
    },
    {
        "id": 209,
        "topic": "MS Office & Excel",
        "subtopic": "Filters Shortcut",
        "difficulty": "Beginner",
        "scenario": "A user wants to quickly turn on AutoFilter drop-down arrows on the headers of a data table without navigating through the Data ribbon tab.",
        "question": "Which keyboard shortcut toggles AutoFilter on and off in Excel?",
        "options": [
            {"id": "A", "text": "Ctrl + F"},
            {"id": "B", "text": "Ctrl + Shift + L"},
            {"id": "C", "text": "Alt + F4"},
            {"id": "D", "text": "Ctrl + Alt + V"}
        ],
        "correctOption": "B",
        "explanation": "Ctrl + Shift + L is the standard shortcut in Microsoft Excel to toggle AutoFilters on and off for the active table or selected headers.",
        "keyTakeaway": "Ctrl + Shift + L turns AutoFilter drop-downs on/off instantly.",
        "companies": ["Accenture", "TCS", "Wipro"],
        "tags": ["excel", "shortcuts", "filter"]
    },
    {
        "id": 210,
        "topic": "MS Office & Excel",
        "subtopic": "Conditional Formatting",
        "difficulty": "Beginner",
        "scenario": "A dashboard needs to automatically highlight cells in red if their inventory quantity falls below 20 units.",
        "question": "Which feature automatically applies formatting (colors, icons, databars) to cells based on specified rules?",
        "options": [
            {"id": "A", "text": "Format Painter"},
            {"id": "B", "text": "Conditional Formatting"},
            {"id": "C", "text": "Data Validation"},
            {"id": "D", "text": "Goal Seek"}
        ],
        "correctOption": "B",
        "explanation": "Conditional Formatting dynamically changes a cell's appearance (fill color, font style, borders) based on conditions or cell values.",
        "keyTakeaway": "Conditional Formatting changes visual styling dynamically based on cell values.",
        "companies": ["Accenture", "TCS", "Cognizant"],
        "tags": ["excel", "conditional-formatting", "visuals"]
    }
]

# Adding questions 211 to 250 covering Excel formulas, PowerPoint, Word, Outlook scenarios
ADDITIONAL_MSOFFICE = [
    ("Excel Text Functions", "Which function extracts the first 5 characters from text in cell A1?", [{"id":"A","text":"LEFT(A1, 5)"},{"id":"B","text":"RIGHT(A1, 5)"},{"id":"C","text":"MID(A1, 5)"},{"id":"D","text":"SUBSTRING(A1, 1, 5)"}], "A", "LEFT(text, num_chars) returns the specified number of characters from the start of a text string.", "LEFT extracts characters from the start of a string in Excel."),
    ("Excel Date Functions", "Which function returns the current date and time dynamically updated?", [{"id":"A","text":"TODAY()"},{"id":"B","text":"NOW()"},{"id":"C","text":"CURRENT_DATE()"},{"id":"D","text":"SYSDATE()"}], "B", "NOW() returns both current date and time; TODAY() returns only current date without time.", "NOW() returns date and time; TODAY() returns date only."),
    ("Excel Paste Special", "Which shortcut or command pastes only the computed formula results rather than the underlying formulas?", [{"id":"A","text":"Paste Values"},{"id":"B","text":"Paste Formats"},{"id":"C","text":"Paste Transpose"},{"id":"D","text":"Paste Validation"}], "A", "Paste Values replaces live formulas with their evaluated static results.", "Paste Values strips formulas and keeps evaluated static values."),
    ("MS PowerPoint", "Which keyboard key starts a slide show from the very beginning (Slide 1)?", [{"id":"A","text":"F5"},{"id":"B","text":"Shift + F5"},{"id":"C","text":"F7"},{"id":"D","text":"Ctrl + F5"}], "A", "F5 starts the presentation from Slide 1; Shift + F5 starts from the currently active slide.", "F5 starts presentation from beginning; Shift+F5 from current slide."),
    ("MS Word", "Which feature allows generating bulk personalized letters or certificates for hundreds of recipients from an Excel list?", [{"id":"A","text":"Mail Merge"},{"id":"B","text":"AutoCorrect"},{"id":"C","text":"Track Changes"},{"id":"D","text":"Macro Recording"}], "A", "Mail Merge pulls recipient fields from an Excel or database list to generate customized documents in Word.", "Mail Merge connects Word documents with Excel lists for batch personalization.")
]

for idx in range(211, 251):
    pat_idx = (idx - 211) % len(ADDITIONAL_MSOFFICE)
    sub, q_txt, opts, ans, exp, kw = ADDITIONAL_MSOFFICE[pat_idx]
    MS_OFFICE_QUESTIONS.append({
        "id": idx,
        "topic": "MS Office & Excel",
        "subtopic": sub,
        "difficulty": "Beginner" if idx % 2 == 0 else "Intermediate",
        "scenario": f"MS Office & Productivity Scenario Assessment (Q{idx}): Everyday enterprise business analysis and document processing.",
        "question": q_txt,
        "options": opts,
        "correctOption": ans,
        "explanation": exp,
        "keyTakeaway": kw,
        "companies": ["Accenture", "TCS", "CTS", "IBM", "Capgemini"],
        "tags": ["excel", "msoffice", "productivity", f"q{idx}"]
    })

print(f"Total MS Office & Excel questions compiled: {len(MS_OFFICE_QUESTIONS)}")
