const searchIndex = [
  {
    "title": "תוכנית פעולה",
    "path": "00-plan-start_here.html",
    "tags": [],
    "snippet": "🚀 שלב 0 — מה יש לך כבר ✔ כל קבצי התיעוד ב‑Obsidian ✔ קובץ האקסל בענן (OneDrive) ✔ טבלה בשם ResearchIDContacts ✔ כל שלבי ה‑Flow כתובים ❗ מה שחסר: קבוצה ארגונית (DL) הרשאות Flow אמיתי ב‑Power Automate 🚀..."
  },
  {
    "title": "תעודת זהות מחקרית — אוטומציית סנכרון",
    "path": "01-hub.html",
    "tags": [],
    "snippet": "תעודת זהות מחקרית — אוטומציית ניהול הרשאות זהו דף ה־HUB של הפרויקט. כאן מרוכז כל המידע, הקישורים ורכיבי האוטומציה. מטרת הפרויקט יצירת מנגנון אוטומטי המעדכן קבוצת תפוצה ארגונית בכל שינוי בקובץ Excel שב..."
  },
  {
    "title": "מפרט אוטומציה — ResearchIDContacts",
    "path": "02-flow-specification.html",
    "tags": [],
    "snippet": "מפרט האוטומציה האוטומציה נועדה לסנכרן בין טבלת Excel לבין קבוצת התפוצה \"תעודת זהות מחקרית\". טריגר When a file is modified (properties only) פעולות עיקריות קריאת נתוני האקסל שליפת חברי הקבוצה חישוב מי ..."
  },
  {
    "title": "שלבי בניית Flow — ResearchIDContacts Auto Sync",
    "path": "03-flow-steps.html",
    "tags": [],
    "snippet": "שלבי בניית ה-Flow מסמך זה מפרט את כל שלבי ההקמה של האוטומציה המסנכרנת בין טבלת האקסל לבין קבוצת התפוצה. 1) יצירת Flow חדש פתח Power Automate Create → Automated Cloud Flow שם: ResearchIDContacts – Auto..."
  },
  {
    "title": "מבנה קובץ האקסל — ResearchIDContacts",
    "path": "04-excel-structure.html",
    "tags": [],
    "snippet": "מבנה קובץ האקסל מיקום הקובץ OneDrive / Data &amp; BI / ת.ז מחקרית טבלה מרכזית שם הטבלה: ResearchIDContacts עמודת חובה Email ← חובה דרישות פורמט טבלה מוגדרת (לא טווח) אין מיזוג תאים מיילים תקינים בלבד"
  },
  {
    "title": "הרשאות ודרישות IT — ResearchIDContacts",
    "path": "05-permissions.html",
    "tags": [],
    "snippet": "הרשאות נדרשות Azure AD הרשאה להוספה/הסרת משתמשים לקבוצת תפוצה OneDrive/SharePoint הרשאת קריאה לקובץ הרשאת כתיבה לקובץ הלוגים Owners בקבוצה ברק רייכר ליאת לביא עמית חדד עפרי שטרית מאי רוזנטל"
  },
  {
    "title": "לוגים ובקרה — ResearchIDContacts Automation",
    "path": "06-logs.html",
    "tags": [],
    "snippet": "לוגים לוג אקסל — Audit קובץ: ResearchIDContacts_Log.xlsx עמודות: - Timestamp - Action - Email - Result - Notes לוג פנימי — Summary JSON נשמר בכל ריצה. התראות שליחת מייל רק במקרה של שגיאה."
  }
];