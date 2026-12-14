# Enhancement One: Software Design and Engineering

Marwan Alrifaie  
Southern New Hampshire University  
CS-499 Computer Science  
Professor Neil Kalinowski  
Nov 15, 2026

## Artifact Description

The artifact I selected is my Travlr Getaways application from CS 456. It is a full-stack travel application built with MongoDB, Express, Angular, and Node.js. It includes a customer website, an Angular administration page, an Express API, and a MongoDB database. I selected Travlr because it shows how the different parts of an application connect.

Looking at the original Angular code, the trip-listing component displayed the cards and retrieved the data. A TripDataService file existed, but it was not being used. The component also stored the collection as any[], so the structure of each trip was not very clear. Basically, the page worked, but the component was handling more than it needed to handle.

## What I Improved

The main enhancement was moving trip retrieval into TripDataService. TripListingComponent now asks the service for the collection instead of making the HTTP request itself. I also changed any[] to Trip[] by using the existing Trip interface. This gives TypeScript better information and makes incorrect fields or values easier to catch.

For the final version, I took the same idea one step further. The service originally loaded another copy of trips.json from the Angular assets folder. It now calls the Express /api/trips endpoint, which lets the Angular page and Express website use the same database-backed source. I also added a development proxy so Angular can call the API while the applications run on separate local ports.

I added loading, empty-result, and request-error messages so the user can see what is happening. I expanded the service test to verify the API request and returned collection. I also corrected starter tests that expected the wrong title and rendered a trip card without trip data. This gave the enhancement better coverage of both the service and the existing interface.

## Course Outcome Coverage

This enhancement supports the outcome about using appropriate tools and techniques to create a useful solution. I used Angular services, dependency injection, RxJS Observables, TypeScript interfaces, HTTP communication, and component testing. The service handles the request, the listing manages the collection and page state, and each card displays one trip.

It also supports the design and communication outcomes. The interface gives the user clear feedback, and the structure makes the request flow easier for another developer to follow. Leaving the request inside the component would use fewer files, but the service gives it one clear location. If the API changes, the service can be updated without mixing that work into the display component.

My Module One plan included server-side authorization for changing trips. After reviewing Travlr, I realized it did not have a complete identity or role system to build on. I reduced that part of the plan instead of adding a simple token check and calling it full security. This category stays focused on service architecture, API integration, type safety, interface feedback, and testing. Complete authentication and role-based authorization remain future work.

## Reflection

The main thing I learned is that having a service file does not mean the application is using a service-based design. I followed the request and saw that the component was still retrieving the data itself. After moving that responsibility, each part had a clearer purpose: the service communicates with the API, the listing manages the collection, and the card displays the information.

The biggest challenge was improving the category without turning it into a different project. The instructor explained that the final work should show a more substantial improvement, so I connected the service to the real API, added clearer page states, corrected the older tests, and expanded the coverage. I kept sorting and database work in their own narratives. The enhancement is still based on the same Milestone Two idea, but the final version shows it more completely.

## References

Angular. (n.d.-a). Modular design with dependency injection. https://angular.dev/essentials/dependency-injection

Angular. (n.d.-b). Testing HTTP requests. https://angular.dev/guide/http/testing
