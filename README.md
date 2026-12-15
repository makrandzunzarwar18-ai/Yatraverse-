
# Yatraverse

**AI-Powered Travel Planning & Destination Discovery Platform**

## Overview

Yatraverse is an AI-powered integrated tourism platform designed to simplify and personalize the travel planning experience.

The platform combines generative AI, destination discovery, intelligent itinerary generation, budget estimation, accommodation recommendations, regional food exploration, and location-based services into a unified travel solution.

Yatraverse enables travelers to create personalized day-wise itineraries based on their destination, budget, duration, traveler preferences, and travel style.

## Key Features

- **AI-Powered Trip Planning:** Generate personalized travel itineraries using Google Gemini.
- **Destination Discovery:** Explore popular destinations, tourist attractions, and hidden gems across India.
- **Personalized Itineraries:** Generate day-wise travel plans based on individual preferences.
- **Budget Planning:** Estimate travel expenses based on the total group budget.
- **Traveler Dynamics:** Support solo travelers, friends, groups, and families.
- **Accommodation Recommendations:** Discover suitable accommodation options.
- **Regional Food Trail:** Explore authentic regional cuisines with estimated pricing.
- **Local Experiences:** Discover cultural, adventure, historical, and recreational activities.
- **Route Planning:** Support location-based services and route planning through Google Maps.
- **User Authentication:** Public exploration with authentication required for itinerary generation.
- **Admin Dashboard:** Manage destinations, attractions, and destination information.
- **Responsive Interface:** Modern user interface designed for a seamless browsing experience.

## Technology Stack

| Category | Technology |
| --- | --- |
| Frontend | React |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| Database | MongoDB |
| Generative AI | Google Gemini API |
| Location Services | Google Maps API |
| API Architecture | REST API |
| Version Control | Git & GitHub |

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    C[Administrator] --> B
    B --> D[FastAPI Backend]
    D --> E[(MongoDB Database)]
    D --> F[Google Gemini API]
    B -.-> G[Google Maps API]
    D --> H[AI Generated Itinerary]
    H --> B
```

The platform follows a modular client-server architecture that separates the presentation layer, application logic, database, and external services.

## Application Workflow

1. Users explore destinations and available travel experiences.
2. Users sign in when initiating trip planning.
3. Users provide their travel requirements:
   - Destination
   - Budget
   - Trip duration
   - Number of adults and children
   - Interests
   - Travel style
4. The backend processes the travel requirements.
5. Destination information is retrieved from MongoDB.
6. Google Gemini generates a personalized travel itinerary.
7. The generated travel plan is presented through the frontend.
8. Users explore day-wise attractions, accommodation suggestions, food recommendations, routes, and estimated expenses.

## API Reference

The backend provides RESTful APIs for communication between the frontend and database.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/destinations` | Retrieve available destinations |
| GET | `/api/destinations/{slug}` | Retrieve specific destination details |
| GET | `/api/experiences` | Retrieve available travel experiences |

### Supported Destination Filters

- `region`
- `state`
- `category`
- `is_hidden_gem`
- `search`

### Interactive API Documentation

FastAPI provides interactive API documentation through Swagger UI.

```text
http://localhost:8000/docs
```

Refer to Swagger UI for the complete list of available API endpoints.

## Database

Yatraverse uses MongoDB for flexible document-based data storage.

**Database:** `yatraverse`

| Collection | Description |
| --- | --- |
| destinations | Destination information and tourist attractions |
| experiences | Local experiences and travel activities |
| users | User account information and authentication data; integration under verification |

## Getting Started

### Prerequisites

Ensure the following dependencies are installed:

- Node.js
- npm
- Python 3
- MongoDB
- Git
- Google Gemini API Key
- Google Maps API Key

### 1. Clone the Repository

```bash
git clone https://github.com/makrandzunzarwar18-ai/Yatraverse-.git
cd Yatraverse-
```

### 2. Backend Setup

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

For Linux or macOS:

```bash
source .venv/bin/activate
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI development server:

```bash
python -m uvicorn main:app --reload --port 8000
```

Backend URL:

```text
http://localhost:8000
```

### 3. Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL displayed in the terminal.

> Setup commands assume a conventional frontend and backend directory structure. Adjust paths and entry points according to the repository configuration.

## Environment Variables

Create a local `.env` file and configure the required environment variables.

Example configuration:

```env
MONGODB_URI=your_mongodb_connection_string
DATABASE_NAME=yatraverse
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
SECRET_KEY=your_secure_secret_key
```

Use the environment variable names defined in the actual application configuration.

**Never commit sensitive environment variables or API credentials to the repository.**

## Security Guidelines

- Store sensitive credentials in environment variables.
- Exclude `.env` files using `.gitignore`.
- Use secure password hashing for user authentication.
- Never store plaintext passwords.
- Restrict access to administrative functionality.
- Validate incoming API requests.
- Restrict external API keys appropriately.
- Use secure database connections.
- Never expose backend secrets through frontend code.

## Development Status

Yatraverse is currently under active development.

The core destination catalog, frontend interface, AI itinerary generation, and administrative interface have been developed.

Ongoing improvements include authentication persistence, itinerary optimization, budget validation, backend connectivity, and end-to-end testing.

AI-generated travel recommendations and estimated expenses should be independently verified before making travel or booking decisions.

## Roadmap

- [ ] Expand destination coverage across India.
- [ ] Improve AI itinerary optimization.
- [ ] Integrate real-time accommodation availability.
- [ ] Integrate transportation services.
- [ ] Improve budget estimation accuracy.
- [ ] Add multilingual support.
- [ ] Add itinerary export and sharing.
- [ ] Introduce personalized recommendation systems.
- [ ] Implement automated testing and CI/CD pipelines.
- [ ] Production deployment.

## Contributing

Contributions, feature suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Implement and test your changes.
4. Commit your changes.

```bash
git commit -m "feat: add new feature"
```

5. Push the feature branch.

```bash
git push origin feature/your-feature-name
```

6. Open a pull request.

## Issue Reporting

Report bugs, feature requests, and improvements through the repository's GitHub Issues section.

[Report an Issue](https://github.com/makrandzunzarwar18-ai/Yatraverse-/issues)

## License

Refer to the LICENSE file if provided in this repository.

---

<p align="center">
  <strong>Yatraverse</strong><br>
  Discover More. Plan Smarter. Travel Better.
</p>
