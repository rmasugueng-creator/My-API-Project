# Currency Converter & Explorer
## Description & Purpose
this web application allows users (including travelers and merchants) to view, search, filter and compare global exchange rates in real-time, relative to the US Dollar (USD). It provides a fast, simple interface for tracking the value of various currencies (such as the XAF, USD, EUR, GBP, etc.).
## Key Features
-**Real-time Data:** Dynamic retrieval of exchange rates via an external REST API.
-**Instant Search:** Live filtering by currency code.
-**Dynamic Sorting:** View all currencies, "strong" currencies with high values (rates>100).
-**Dynamic Sorting:** Sort alphabetically (a-z), or dy exchange rate (axcending or descending).
-**Error Handling:** Catches network errors or invalid API Key issues, displaying a clear message to the user.
## Local Installation and Excecution
1. Clone the GitHub repository: 
```bash
https://github.com/rmasugueng-creator/My-API-Project.git
cd My-API-Project
```
2. Configure the API key:
- Copy the `config.example.js` file and rename it to `config.js`.
- Open `config.js` and insert your personal API Key:
```javascript
const API_KEY = 4b9428465f540019814ba4b3
```
- `config.js` is included in .gitignore to ensure the key is never exposed publicly.
3.  Launch the application:
- Open the `index.html`  file in a modern web browser. 
## Deployment Architecture (Multi-server)
The system is designed to be deployed behind a load balancer (`7366-lb-01` / `35.178.86.98`) that distributes traffic using a *Round-Robin* strategy (via HAProxy/Nginx) to two web servers (`7366-web-01` / `18.169.158.255` and `7366-web-02` / `18.130.241.217`), which host static files in the `/var/www/html/` directory.
## Challenges Encountered and Solutions
- **Securing the API Key:** A separate `config.js` file is used, which is excluded from Git tracking via `.gitignore`; a `config.example.js` template is provided instead.
- **Handling API Responses:** `try/catch` blocks have been implemented, along with checks for `response.ok`, to prevent the interface from freezing in the event of an exceeded quota or a network outage.
## Credits & Resources
- **API Used:** [ExchangeRate-API](https://exchangerate-api.com) — Official documentation: [https://exchangerate-api.com/docs/overview](https://exchangerate-api.com/docs/overview)
- **Technologies:** HTML5, CSS3, JavaScript (ES6+ Fetch API).
## Demonstration Video
- **Link to the demo video:** https://drive.google.com/file/d/12N-Ljvy7YmPTgQfMCZp6sCZjyCd4chVA/view?usp=sharing
