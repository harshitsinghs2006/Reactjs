TOPIC -> useState and useRef Hook and useCallback

Note -: 🧩 What is an SPA (Single Page Application)?

An SPA is a web app that:

Loads only one HTML page (usually index.html) at the start.

Then dynamically updates the content inside it using JavaScript — without doing a full page reload.

So when you navigate (say, from /home → /about), React:

Changes what’s displayed on the screen,

But does not reload the entire page from the server.

This makes navigation fast and smooth.

⚛️ How React fits in

React itself is a UI library that manages the DOM efficiently using a Virtual DOM.
When your app state changes (like a color, route, or data), React:

Calculates what part of the page needs to update,

Updates only that part, instead of reloading the full page.

That’s the foundation of the SPA experience.

i) USestate-:


ii) useCallback -: Is a React Hook that lets you cache a function defination between re-renders.(cache -> To store it inside memory).

    -> useCallback(fn, dependencies) 
       -: fn 
       dependencies -> Where change is happening . Where dependencies is an array that contain state variable where changes are happening.