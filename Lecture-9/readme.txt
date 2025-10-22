1. className → for CSS classes

When you write something like:

className="w-full h-screen duration-200"


You’re telling React to apply predefined CSS classes — usually from a framework like Tailwind CSS or your own stylesheet.

These classes refer to CSS rules that exist somewhere else (for example, in Tailwind’s stylesheet).

🎨 2. style={{ ... }} → for inline styles

When you use the style prop, you’re directly writing inline CSS styles in JavaScript object syntax.

style={{ backgroundColor: color }}


This means:

React will apply background-color: <value> directly to the element.

The color here can be a JS variable, which makes it dynamic.

🚫 Why not include it inside className?

Because:

className only accepts strings of CSS class names (like "bg-red-500"), not variables or inline CSS.

The value of color in your code is not a Tailwind class (like bg-red-500), but rather a dynamic value (like "lightblue" or "#ff0000").

So React doesn’t know how to interpret this if you write:

className={`bg-${color}`} // ❌ Won’t work correctly unless color matches a known Tailwind class


Tailwind generates only the classes it sees at build time, so dynamic class names like bg-${color} usually won’t exist.

✅ Therefore

You use:

className → for predefined, static styles (from Tailwind).

style → for dynamic, runtime styles (from JS variables).