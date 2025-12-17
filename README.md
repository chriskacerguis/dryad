# DRYAD Radio Authentication Sheet Generator

A web-based tool for generating DRYAD radio authentication sheets used to verify the identity of personnel communicating over unsecured radio channels.

## What is DRYAD?

DRYAD is a radio authentication system that provides a simple challenge-response mechanism using a pre-shared code matrix. It allows radio operators to verify that they are communicating with authorized personnel without transmitting sensitive authentication information.

## Features

- **Multiple Print Formats**
  - Letter Size (8.5" × 11") - Full sheet with complete instructions
  - Medium Size (7.5" × 5.1") - Compact format with condensed instructions

- **Complete Authentication Matrix**
  - 31 rows (one for each day of the month)
  - 24 column letters (A-Z, excluding confusing characters like I and O)
  - Unique 2-letter codes for each cell

- **Emergency/Duress Codes**
  - Duress Code - Use when under coercion
  - Emergency Authentication - For emergency situations
  - Compromised Code - Indicates sheet is compromised
  - All Clear Code - Situation resolved

- **Reference Materials**
  - NATO Phonetic Alphabet
  - Step-by-step usage instructions
  - Security guidelines

## Installation

```bash
# Clone or navigate to the project directory
cd dryad

# Install dependencies
npm install

# Start the server
npm start
```

The application will be available at `http://localhost:3000`

## Usage

### Web Interface

1. Navigate to `http://localhost:3000`
2. Select your desired print format (Letter or Medium)
3. Click the "Generate" button to create a new unique DRYAD sheet
4. Use your browser's print function to print the sheet

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Main page with format selection |
| `/print/letter` | GET | Generate 8.5" × 11" printable sheet |
| `/print/medium` | GET | Generate 7.5" × 5.1" printable sheet |
| `/api/generate` | GET | Get DRYAD data as JSON |
| `/api/generate` | POST | Generate with custom seed (body: `{ "seed": number }`) |

## How DRYAD Authentication Works

1. **Find Today's Row** - Locate the row corresponding to the current day of the month (1-31)

2. **Challenger Sends Challenge** - Select a random column letter and transmit using NATO phonetic alphabet

3. **Responder Authenticates** - Look up the intersection of today's row and the challenged column, transmit the 2-letter code

4. **Verify Response** - Challenger confirms the response matches their sheet

### Example Exchange

```
Station 1: "Station 2, authenticate GOLF."
Station 2: (Looks up Day 15, Column G) "I authenticate KILO MIKE."
Station 1: (Verifies the code matches) "Roger, authenticated."
```

## Security Guidelines

- Never transmit the full DRYAD matrix over the radio
- Protect sheets as authentication material
- Destroy by burning or shredding when expired
- Report immediately if lost or stolen
- All personnel on the same net must have matching sheets
- Generate new sheets regularly (typically monthly)

## Project Structure

```
dryad/
├── server.js                 # Express server and routes
├── package.json              # Dependencies and scripts
├── README.md                 # This file
├── lib/
│   └── dryadGenerator.js     # DRYAD matrix generation logic
├── views/
│   ├── index.ejs             # Main landing page
│   ├── print-letter.ejs      # 8.5" × 11" printable template
│   └── print-medium.ejs      # 7.5" × 5.1" printable template
└── public/
    └── css/
        └── style.css         # Main stylesheet
```

## Dependencies

- [Express](https://expressjs.com/) - Web framework
- [EJS](https://ejs.co/) - Templating engine

## Development

```bash
# Run with auto-reload on file changes
npm run dev
```

## License

ISC

---

**Disclaimer:** This tool generates random authentication sheets for training and educational purposes only.
