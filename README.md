# Express-session-management
A simple Express.js application that demonstrates session management by tracking user page visits and storing the visit count in a session, allowing users to view their visit history and reset their session.

Key Features
1. Session Management: The application uses Express.js sessions to store user data.
2. Page Visit Tracking: The application tracks the number of times a user visits a page.
3. Session Data Storage: The visit count is stored in the user's session.
4. Session Reset: Users can reset their session, deleting the stored visit count.

Routes
The application has three main routes:
1. */*: A simple route that sends a "Hello Express" message.
2. */visit*: A route that tracks page visits and stores the visit count in the session.
3. */remove-visit*: A route that resets the user's session, deleting the stored visit count.

Technologies Used
1. Express.js: A popular Node.js web framework.
2. express-session: A middleware that manages sessions in Express.js.
3. cookie-parser: A middleware that parses cookies in HTTP requests.
