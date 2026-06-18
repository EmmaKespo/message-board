# message-board

A lightweight, server-side rendered web application built with Node.js, Express, and EJS. This project demonstrates the fundamentals of the Model-View-Controller (MVC) architectural pattern, handling HTTP requests, parsing form payloads, and implementing dynamic routing

Key Features
Dynamic Message Feed: Iterates through an active data store array to render global user posts in real-time.
Form Submission Pipeline: Utilizes Express middleware to parse incoming URL-encoded form data safely.PRG Pattern: Employs the Post/Redirect/Get pattern during form submission to prevent duplicate entry submissions on browser reloads.
Dynamic Route Parameters: Extracts index variables from request parameters (req.params.id) to isolate and render specific message data objects on dedicated detail pages.

this is the preview 
https://message-board-jz70.onrender.com