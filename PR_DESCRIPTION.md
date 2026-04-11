## Summary

- Create React frontend to consume Spring Boot REST API
- Implement API service with fetch to `/` endpoint
- Add button to trigger API call and display response
- 12 tests passing (3 integration, 9 unit, 0 frontend)
- CORS configured for cross-origin requests
- Headless browser screenshots included

## Changes

### Frontend (React)
- `frontend/src/App.jsx` - Main component with button and response display
- `frontend/src/services/api.js` - API service to call backend
- `frontend/src/App.css` - Responsive styling
- `frontend/src/__tests__/App.test.jsx` - Component tests
- `frontend/src/__tests__/api.test.js` - API service tests

### Backend (Spring Boot)
- `src/main/java/com/example/test1/HelloController.java` - REST endpoint
- `src/main/java/com/example/test1/Test1Application.java` - CORS configuration

### Integration Tests
- `src/test/java/com/example/test1/HelloControllerIntegrationTest.java` - 3 integration tests
- `src/test/resources/application.properties` - Test configuration

## Screenshots

### Screenshot 1: Initial State
![Initial State](screenshots/screenshot_initial.png)

### Screenshot 2: After Button Click
![Final State](screenshots/screenshot_debug.png)

## Test Results

### Unit Tests (Frontend)
```
Test Suites: 2 passed, 2 total
Tests:       12 passed, 12 total
```

### Integration Tests (Backend)
```
Tests run: 3, Failures: 0, Errors: 0, Skipped: 0
```

### Total Tests
```
Tests run: 15, Failures: 0, Errors: 0, Skipped: 0
```

## How to Run

### Backend
```bash
cd /Users/franciscoojeda/test1
mvn spring-boot:run
```

### Frontend
```bash
cd /Users/franciscoojeda/test1/frontend
npm start
```

### Run Tests
```bash
# Backend integration tests
cd /Users/franciscoojeda/test1
mvn test

# Frontend unit tests
cd /Users/franciscoojeda/test1/frontend
npm test
```

## API Endpoint

- **GET** `/` - Returns "Hola mundo"
- **Response**: `text/plain;charset=UTF-8`
- **CORS**: Enabled for `http://localhost:3000`
